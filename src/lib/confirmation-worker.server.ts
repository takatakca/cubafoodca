import { randomUUID } from "node:crypto";
import type { Pool } from "pg";

// Candidate only: no scheduler or production entry point until staging approval.
export async function processConfirmation(
  pool: Pool,
  send: (recipient: string, eventId: string) => Promise<unknown>,
) {
  const token = randomUUID();
  await pool.query(`UPDATE cubafood_private.confirmation_outbox
    SET state='dead', recipient=NULL, lease_token=NULL, lease_until=NULL
    WHERE state='leased' AND lease_until <= now() AND attempts >= 5`);
  const claim = await pool.query<{event_id: string; recipient: string}>(`
    WITH candidate AS (
      SELECT event_id FROM cubafood_private.confirmation_outbox
      WHERE attempts < 5 AND ((state='pending' AND available_at <= now())
        OR (state='leased' AND lease_until <= now()))
      ORDER BY available_at, event_id FOR UPDATE SKIP LOCKED LIMIT 1
    )
    UPDATE cubafood_private.confirmation_outbox AS o
    SET state='leased', attempts=o.attempts+1, lease_token=$1,
        lease_until=now()+interval '5 minutes'
    FROM candidate WHERE o.event_id=candidate.event_id
    RETURNING o.event_id, o.recipient`, [token]);
  const row = claim.rows[0];
  if (!row) return "idle" as const;
  try {
    await send(row.recipient, row.event_id);
  } catch {
    const result = await pool.query(`UPDATE cubafood_private.confirmation_outbox
      SET state=CASE WHEN attempts >= 5 THEN 'dead' ELSE 'pending' END,
          recipient=CASE WHEN attempts >= 5 THEN NULL ELSE recipient END,
          available_at=now()+interval '1 minute' * power(2, attempts),
          lease_token=NULL, lease_until=NULL
      WHERE event_id=$1 AND lease_token=$2 AND state='leased'`, [row.event_id, token]);
    return result.rowCount === 1 ? "failed" as const : "lease_lost" as const;
  }
  // A failure here must not be treated as a definite SMTP rejection.
  const result = await pool.query(`UPDATE cubafood_private.confirmation_outbox
    SET state='accepted', accepted_at=now(), recipient=NULL,
        lease_token=NULL, lease_until=NULL
    WHERE event_id=$1 AND lease_token=$2 AND state='leased'`, [row.event_id, token]);
  return result.rowCount === 1 ? "accepted" as const : "lease_lost" as const;
}
