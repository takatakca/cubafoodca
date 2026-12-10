import { randomUUID } from "node:crypto";
import type { Pool } from "pg";

type Outcome = "accepted" | "refused" | "uncertain";

// A timeout, lost socket or malformed response may follow a successful handoff.
// Only a negative SMTP reply on this one-recipient transaction establishes refusal.
export function smtpFailure(error: unknown): "refused" | "uncertain" {
  if (!error || typeof error !== "object") return "uncertain";
  const { command, responseCode, accepted } = error as Record<string, unknown>;
  if (accepted !== undefined && (!Array.isArray(accepted) || accepted.length)) return "uncertain";
  if (typeof command !== "string" || !["MAIL FROM", "RCPT TO", "DATA"].includes(command)) return "uncertain";
  return typeof responseCode === "number" && Number.isInteger(responseCode) &&
    responseCode >= 400 && responseCode < 600 ? "refused" : "uncertain";
}

// Candidate only: no scheduler or production entry point until staging approval.
export async function processConfirmation(
  pool: Pool,
  send: (recipient: string, eventId: string) => Promise<Outcome>,
) {
  const token = randomUUID();
  await pool.query(`UPDATE cubafood_private.confirmation_outbox
    SET state='dead', recipient=NULL, lease_token=NULL, lease_until=NULL
    WHERE state='leased' AND lease_until <= now() AND attempts >= 5`);
  const claim = await pool.query<{event_id: string; recipient: string; attempts: number}>(`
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
    RETURNING o.event_id, o.recipient, o.attempts`, [token]);
  const row = claim.rows[0];
  if (!row) return "idle" as const;

  // Commit before invoking the transport. A crash on either side of send must
  // leave a non-reclaimable record. Only pre-dispatch leases can expire safely.
  const fenced = await pool.query(`UPDATE cubafood_private.confirmation_outbox
    SET state='uncertain', recipient=NULL, lease_token=NULL, lease_until=NULL
    WHERE event_id=$1 AND lease_token=$2 AND state='leased' AND lease_until>clock_timestamp()`,
    [row.event_id, token]);
  if (fenced.rowCount !== 1) return "lease_lost" as const;

  let outcome: Outcome;
  try {
    outcome = await send(row.recipient, row.event_id);
  } catch {
    return "uncertain" as const;
  }
  if (outcome === "refused") {
    const result = await pool.query(`UPDATE cubafood_private.confirmation_outbox
      SET state=CASE WHEN attempts >= 5 THEN 'dead' ELSE 'pending' END,
          recipient=CASE WHEN attempts >= 5 THEN NULL ELSE $3::text END,
          available_at=now()+interval '1 minute' * power(2, attempts)
      WHERE event_id=$1 AND attempts=$2 AND state='uncertain'`, [row.event_id, row.attempts, row.recipient]);
    return result.rowCount === 1 ? "failed" as const : "lease_lost" as const;
  }
  if (outcome !== "accepted") return "uncertain" as const;

  // If this write fails the row remains uncertain (or already accepted).
  // Neither state can trigger a second automatic delivery.
  const result = await pool.query(`UPDATE cubafood_private.confirmation_outbox
    SET state='accepted', accepted_at=now()
    WHERE event_id=$1 AND attempts=$2 AND state='uncertain'`, [row.event_id, row.attempts]);
  return result.rowCount === 1 ? "accepted" as const : "lease_lost" as const;
}
