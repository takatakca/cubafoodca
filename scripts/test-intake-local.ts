// Only a fresh, private Unix socket. No connection strings, real users or SMTP.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { Pool } from "pg";
import { storeIntake } from "../src/lib/services.server";
import { processConfirmation } from "../src/lib/confirmation-worker.server";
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

async function counts(expected: number[]) {
  const { rows } = await admin.query(`SELECT
    (SELECT count(*)::int FROM public.participants) AS registrations,
    (SELECT count(*)::int FROM cubafood_private.intake_consent_events) AS decisions,
    (SELECT count(*)::int FROM cubafood_private.confirmation_outbox) AS queued`);
  assert.deepEqual([rows[0].registrations, rows[0].decisions, rows[0].queued], expected);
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
  // LOGIN is confined to this disposable cluster and the private socket.
  await admin.query("ALTER ROLE cubafood_app LOGIN; ALTER ROLE cubafood_worker LOGIN");
  for (const table of Object.keys(fixtures) as IntakeTable[]) {
    const newsletter = table === "newsletter_subscribers";
    const row = { ...fixtures[table], email: table + "@example.invalid" };
    await assert.rejects(storeIntake(app, table, row, newsletter ? request : subscribe), /purpose/);
    await storeIntake(app, table, row, newsletter ? subscribe : request);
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

  for (const [table, grant] of [["intake_consent_events", "INSERT"],
    ["confirmation_outbox", "INSERT (event_id,intake_table,registration_key,recipient)"]]) {
    const target = " ON cubafood_private." + table;
    await admin.query("REVOKE " + grant + target + " FROM cubafood_app");
    await assert.rejects(storeIntake(app, "participants",
      { ...fixtures.participants, email: "rollback@example.invalid" }, request), { code: "42501" });
    await counts([2, 12, 5]);
    await admin.query("GRANT " + grant + target + " TO cubafood_app");
  }
  console.log("PASS both private-write failures roll back the entire registration");

  const ids = new Set<string>();
  const accept = async (_recipient: string, id: string) => { ids.add(id); };
  const pair = await Promise.all([processConfirmation(worker, accept), processConfirmation(worker, accept)]);
  assert.deepEqual(pair, ["accepted", "accepted"]);
  assert.equal(ids.size, 2);
  for (let i = 0; i < 2; i++) assert.equal(await processConfirmation(worker, accept), "accepted");
  const attempts: string[] = [];
  for (let i = 0; i < 5; i++) {
    await admin.query("UPDATE cubafood_private.confirmation_outbox SET available_at=now() WHERE state='pending'");
    const result = await processConfirmation(worker, async (_to, id) => {
      attempts.push(id);
      throw new Error("Simulated refusal");
    });
    assert.equal(result, "failed");
    assert.equal(await processConfirmation(worker, accept), "idle");
  }
  assert.equal(new Set(attempts).size, 1);
  const final = (await admin.query(`SELECT state, attempts, recipient FROM
    cubafood_private.confirmation_outbox`)).rows;
  assert.equal(final.filter(r => r.state === "accepted").length, 4);
  assert.equal(final.filter(r => r.state === "dead" && r.attempts === 5).length, 1);
  assert.ok(final.every(r => r.recipient === null));
  console.log("PASS independent leases, bounded retry, stable receipt id and recipient removal. No mail sent.");
} finally {
  await Promise.all([app.end(), worker.end(), admin.end()]);
  if (!running && existsSync(join(dir, "pg.log"))) console.error(readFileSync(join(dir,"pg.log"), "utf8"));
  if (running) cmd("pg_ctl", "-D", data, "-m", "immediate", "-w", "stop");
  rmSync(dir, { recursive: true, force: true });
}
