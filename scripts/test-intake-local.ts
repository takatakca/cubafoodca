// Only a fresh, private Unix socket. No connection strings, real users or SMTP.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { Pool } from "pg";
import { storeIntake } from "../src/lib/services.server";
import { confirmationSender, processConfirmation } from "../src/lib/confirmation-worker.server";
import type { IntakeTable } from "../src/lib/intake-schema.server";

const dir = mkdtempSync("/tmp/cubafood-intake-");
const data = join(dir, "db");
const cmd = (program: string, ...args: string[]) =>
  execFileSync(program, args, { env: { PATH: process.env.PATH, LC_ALL: "C" }, stdio: "inherit" });
function connect(user: string) {
  return new Pool({ host: dir, port: 5432, database: "postgres", user, ssl: false, max: 2,
    statement_timeout: 5000, connectionTimeoutMillis: 5000 });
}
const admin = connect("fixture");
const app = connect("cubafood_app");
const worker = connect("cubafood_worker");
const sql = (path: string) => admin.query(readFileSync(path, "utf8"));
const request = { requestContact: true, projectUpdates: false, language: "fr" } as const;
const subscribe = { requestContact: false, projectUpdates: true, language: "es" } as const;
const fixtures: Record<IntakeTable, Record<string,string>> = {
  participants: { first_name: "Test", source_page: "/cuba" },
  partner_inquiries: { company: "Test", contact_name: "Test", source_page: "/partners" },
  farmer_registrations: { name: "Test" },
  volunteer_interest: { first_name: "Test" },
  newsletter_subscribers: { source_page: "/journal" },
};

async function readCounts() {
  const { rows } = await admin.query(`SELECT
    (SELECT count(*)::int FROM public.participants) AS registrations,
    (SELECT count(*)::int FROM cubafood_private.intake_consent_events) AS decisions,
    (SELECT count(*)::int FROM cubafood_private.confirmation_outbox) AS queued`);
  return rows[0];
}

async function counts(expected: number[]) {
  const row = await readCounts();
  assert.deepEqual([row.registrations, row.decisions, row.queued], expected);
}

let running = false;
try {
  cmd("initdb", "-D", data, "-U", "fixture", "--auth-local=trust", "--auth-host=reject",
    "--no-sync", "--no-locale", "--encoding=UTF8");
  cmd("pg_ctl", "-D", data, "-l", join(dir, "pg.log"), "-o",
    "-c listen_addresses='' -c shared_buffers=16MB -k " + dir + " -p 5432", "-w", "start");
  running = true;
  assert.equal((await admin.query("SHOW data_directory")).rows[0].data_directory, data);
  await admin.query("CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role");
  for (const path of readdirSync("supabase/migrations").filter(p => p.endsWith(".sql")).sort()) {
    await sql("supabase/migrations/" + path);
  }
  for (const path of ["confirmation-outbox", "intake-consent-evidence", "app-role-grants"]) {
    await sql("docs/staging/" + path + ".review.sql");
  }
  // Only in this disposable cluster: demonstrate the legacy direct-write
  // path before the proposed cutover, then check both browser roles.
  const roles = ["anon", "authenticated"];
  const registrationTables = Object.keys(fixtures);
  for (const role of roles) {
    for (const table of registrationTables) {
      const result = await admin.query(
        "SELECT has_table_privilege($1::name, $2::text, 'INSERT') AS allowed", [role, "public." + table]);
      assert.equal(result.rows[0].allowed, true);
    }
  }
  // A separately inherited grant must roll back the entire cutover.
  const cutover = "docs/staging/restrict-direct-intake.review.sql";
  const audit = await admin.connect();
  try {
    await audit.query("CREATE ROLE legacy_client; GRANT legacy_client TO anon; GRANT INSERT ON public.participants TO legacy_client");
    await assert.rejects(audit.query(readFileSync(cutover, "utf8")), /Review client privileges/);
    await audit.query("ROLLBACK");
    assert.equal((await audit.query(
      "SELECT has_table_privilege('authenticated','public.participants','INSERT') AS allowed")).rows[0].allowed, true);
    await audit.query("REVOKE legacy_client FROM anon; REVOKE INSERT ON public.participants FROM legacy_client; DROP ROLE legacy_client");
    await audit.query(readFileSync(cutover, "utf8"));
    for (const role of roles) {
      await audit.query("SET ROLE " + role);
      for (const table of registrationTables) {
        await assert.rejects(audit.query("INSERT INTO public." + table + " DEFAULT VALUES"), { code: "42501" });
        await assert.rejects(audit.query("SELECT id FROM public." + table), { code: "42501" });
      }
      // Public editorial data must remain readable.
      await audit.query("SELECT 1 FROM public.project_geo_points LIMIT 1");
      await audit.query("RESET ROLE");
    }
  } finally {
    audit.release(true);
  }
  console.log("PASS legacy INSERT grants detected, unsafe change rolled back, both browser roles denied reads and writes on five intake tables");
  // LOGIN is confined to this disposable cluster and the private socket.
  await admin.query("ALTER ROLE cubafood_app LOGIN; ALTER ROLE cubafood_worker LOGIN");
  for (const table of Object.keys(fixtures) as IntakeTable[]) {
    const newsletter = table === "newsletter_subscribers";
    const row = { ...fixtures[table], email: table + "@example.invalid" };
    await assert.rejects(storeIntake(app, table, row, newsletter ? request : subscribe), /purpose/);
    // Competing requests and a lost HTTP response must commit exactly once.
    const attempt = crypto.randomUUID();
    const retry = () => storeIntake(app, table, row, newsletter ? subscribe : request, attempt);
    await Promise.all([retry(), retry()]);
    await retry();
    assert.equal((await admin.query("SELECT count(*)::int AS n FROM public." + table)).rows[0].n, 1);
    await assert.rejects(app.query("SELECT email FROM public." + table), { code: "42501" });
    await assert.rejects(worker.query("SELECT id FROM public." + table), { code: "42501" });
  }
  await storeIntake(app, "newsletter_subscribers",
    { source_page: "/journal", email: "NEWSLETTER_SUBSCRIBERS@example.invalid" }, subscribe);
  await counts([1, 10, 5]);
  const decisions = (await admin.query(`SELECT intake_table, registration_key FROM
    cubafood_private.intake_consent_events GROUP BY intake_table,registration_key
    HAVING count(*)=2 AND count(*) FILTER (WHERE granted)=1 AND
      bool_and(granted = ((purpose='project_updates') = (intake_table='newsletter_subscribers')))`)).rows;
  assert.equal(decisions.length, 5);
  for (const name of ["intake_consent_events", "confirmation_outbox"]) {
    await assert.rejects(app.query("SELECT * FROM cubafood_private." + name), { code: "42501" });
  }
  await assert.rejects(worker.query("SELECT * FROM cubafood_private.intake_consent_events"), { code: "42501" });
  await storeIntake(app, "participants", fixtures.participants, request);
  await counts([2, 12, 5]);
  console.log("PASS five intake types, consent purposes, duplicate, no email and role separation");

  console.log("PASS concurrent retries and lost response on all five forms, 10 decisions and 5 receipts");
  const retryAfterFailure = crypto.randomUUID();
  for (const [table, grant] of [["intake_consent_events", "INSERT"],
    ["confirmation_outbox", "INSERT (event_id,intake_table,registration_key,recipient)"]]) {
    const target = " ON cubafood_private." + table;
    await admin.query("REVOKE " + grant + target + " FROM cubafood_app");
    await assert.rejects(storeIntake(app, "participants",
      { ...fixtures.participants, email: "rollback@example.invalid" }, request, retryAfterFailure), { code: "42501" });
    await counts([2, 12, 5]);
    await admin.query("GRANT " + grant + target + " TO cubafood_app");
  }
  console.log("PASS both private-write failures roll back the entire registration");

  const ids = new Set<string>();
  const accept = async (_recipient: string, id: string) => { ids.add(id); return "accepted" as const; };
  const pair = await Promise.all([processConfirmation(worker, accept), processConfirmation(worker, accept)]);
  assert.deepEqual(pair, ["accepted", "accepted"]);
  assert.equal(ids.size, 2);
  for (let i = 0; i < 2; i++) assert.equal(await processConfirmation(worker, accept), "accepted");
  const attempts: string[] = [];
  const from = "test@example.invalid";
  const temporary = confirmationSender(from, async (mail) => {
    attempts.push(mail.messageId);
    throw Object.assign(new Error("Simulated deferral"), {
      responseCode: 451, response: "451 Try again", command: "DATA",
    });
  });
  for (let i = 0; i < 5; i++) {
    await admin.query("UPDATE cubafood_private.confirmation_outbox SET available_at=now() WHERE state='pending'");
    const result = await processConfirmation(worker, temporary);
    assert.equal(result, "failed");
    assert.equal(await processConfirmation(worker, accept), "idle");
  }
  assert.equal(attempts.length, 5);
  assert.equal(new Set(attempts).size, 1);
  const final = (await admin.query(`SELECT state, attempts, recipient FROM
    cubafood_private.confirmation_outbox`)).rows;
  assert.equal(final.filter(r => r.state === "accepted").length, 4);
  assert.equal(final.filter(r => r.state === "dead" && r.attempts === 5).length, 1);
  assert.ok(final.every(r => r.recipient === null));
  console.log("PASS independent leases, bounded retry, stable receipt id and recipient removal. No mail sent.");

  const enqueue = async () => {
    await storeIntake(app, "participants", { ...fixtures.participants, email: "queue@example.invalid" }, request);
    const { rows } = await admin.query("SELECT event_id FROM cubafood_private.confirmation_outbox WHERE state='pending'");
    assert.equal(rows.length, 1);
    return rows[0].event_id as string;
  };
  const verifyHold = async (id: string) => {
    const { rows } = await admin.query(`SELECT state, recipient, attempts, lease_token, lease_until, accepted_at
      FROM cubafood_private.confirmation_outbox WHERE event_id=$1`, [id]);
    assert.deepEqual(rows[0], { state: "uncertain", recipient: null, attempts: 1,
      lease_token: null, lease_until: null, accepted_at: null });
    assert.equal(await processConfirmation(worker, accept), "idle");
  };

  const permanent = await enqueue();
  const reject = confirmationSender(from, async (mail) => {
    throw Object.assign(new Error("Simulated refusal"), {
      responseCode: 550, response: "550 No such address", command: "RCPT TO", rejected: [mail.to],
    });
  });
  assert.equal(await processConfirmation(worker, reject), "failed");
  const refused = await admin.query(`SELECT state, recipient, attempts FROM cubafood_private.confirmation_outbox
    WHERE event_id=$1`, [permanent]);
  assert.deepEqual(refused.rows[0], { state: "dead", recipient: null, attempts: 1 });
  assert.equal(await processConfirmation(worker, accept), "idle");
  const ambiguous = await enqueue();
  const incomplete = confirmationSender(from, async (mail) => ({ accepted: [], rejected: [mail.to] }));
  assert.equal(await processConfirmation(worker, incomplete), "uncertain");
  await verifyHold(ambiguous);
  console.log("PASS five attempts on 451, one on 550, ambiguous rejection held. No mail sent.");

  // No callback was invoked while this expired lease was held.
  const expired = await enqueue();
  await admin.query(`UPDATE cubafood_private.confirmation_outbox SET state='leased', attempts=1,
    lease_token=gen_random_uuid(), lease_until=now()-interval '1 minute' WHERE event_id=$1`, [expired]);
  assert.equal(await processConfirmation(worker, accept), "accepted");
  assert.ok(ids.has(expired));

  const lostReply = await enqueue();
  let calls = 0;
  const timedOut = await processConfirmation(worker, async () => {
    calls++;
    throw new Error("Simulated lost SMTP reply");
  });
  assert.equal(timedOut, "uncertain");
  await verifyHold(lostReply);

  const accepted = await enqueue();
  // Allow dispatch but reject the UPDATE after the transport accepted the message.
  await admin.query(`CREATE FUNCTION fail_ack() RETURNS trigger LANGUAGE plpgsql AS $ack$
    BEGIN RAISE EXCEPTION 'Simulated acknowledgement loss'; END $ack$;
    CREATE TRIGGER fail_ack BEFORE UPDATE ON cubafood_private.confirmation_outbox
    FOR EACH ROW WHEN (NEW.state='accepted') EXECUTE FUNCTION fail_ack()`);
  let competing: string | undefined;
  let dispatched: string | undefined;
  await assert.rejects(processConfirmation(worker, async (_to, id) => {
    calls++;
    dispatched = id;
    competing = await processConfirmation(worker, accept);
    return "accepted" as const;
  }), /Simulated acknowledgement loss/);
  await admin.query("DROP TRIGGER fail_ack ON cubafood_private.confirmation_outbox; DROP FUNCTION fail_ack()");
  assert.equal(dispatched, accepted);
  assert.equal(competing, "idle");
  await verifyHold(accepted);
  assert.equal(calls, 2);
  assert.ok(!ids.has(accepted) && !ids.has(lostReply));
  console.log("PASS expired pre-send lease, timeout, competing worker and SQL failure after SMTP acceptance. No resend.");

  // An expired lease after the last claim must not dispatch or retain the address.
  const last = await enqueue();
  await admin.query(`UPDATE cubafood_private.confirmation_outbox SET state='leased', attempts=5,
    lease_token=gen_random_uuid(), lease_until=now()-interval '1 minute' WHERE event_id=$1`, [last]);
  assert.equal(await processConfirmation(worker, accept), "idle");
  const exhausted = await admin.query(`SELECT state, recipient FROM cubafood_private.confirmation_outbox
    WHERE event_id=$1`, [last]);
  assert.deepEqual(exhausted.rows[0], { state: "dead", recipient: null });
  console.log("PASS exhausted lease discarded and address removed. No mail sent.");
  const baseline = await readCounts();
  const again = (name: string) => storeIntake(app, "participants",
    { email: "rollback@example.invalid", first_name: name, source_page: "/cuba" }, request, retryAfterFailure);
  await again("Test");
  await again(" Test ");
  await counts([baseline.registrations + 1, baseline.decisions + 2, baseline.queued + 1]);
  await again("Edited");
  await counts([baseline.registrations + 2, baseline.decisions + 4, baseline.queued + 2]);
  console.log("PASS same nonce after rollback, normalized retry and edited answers");
} finally {
  await Promise.all([app.end(), worker.end(), admin.end()]);
  if (!running && existsSync(join(dir, "pg.log"))) console.error(readFileSync(join(dir,"pg.log"), "utf8"));
  if (running) cmd("pg_ctl", "-D", data, "-m", "immediate", "-w", "stop");
  rmSync(dir, { recursive: true, force: true });
}
