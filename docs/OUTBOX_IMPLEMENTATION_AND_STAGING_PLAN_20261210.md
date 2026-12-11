# Durable intake confirmation outbox — implementation and activation plan

**Updated:** 2026-12-10 (ChatGPT continuation)  
**Record:** `takatakca/cubafoodca`, documentation branch / draft PR #16  
**Application candidate reviewed:** PR #17, `cae83cd700c5d9d654e4745df16d53408f400929`  
**Status:** candidate implementation and disposable-database tests pass; NOT merged, deployed, staging-certified, or enabled in production.

## Evidence reviewed

- PR #17 currently remains a draft. Candidate CI [48669470469](https://github.com/takatakca/cubafoodca/actions/runs/48669470469), sitemap [48669470514](https://github.com/takatakca/cubafoodca/actions/runs/48669470514), and service-lock validation [48669470850](https://github.com/takatakca/cubafoodca/actions/runs/48669470850) completed successfully on the exact candidate head above.
- CI's disposable PostgreSQL test reports: five intake types, consent purposes, duplicate behavior, no-email case and role separation passed; both private-write failure cases rolled the registration transaction back; independent leases, bounded retry, stable receipt ID and recipient removal passed. The transport is simulated; the log explicitly says **no mail sent**.
- This is candidate-branch evidence only. PR #17 is not main and these checks do not establish any live DB, SMTP, worker schedule or deployed release.

## Current candidate implementation (do not duplicate)

1. `src/lib/intake.functions.ts` keeps the web intake endpoint closed unless `INTAKE_SERVER_ENABLED=true`, validates purpose-specific consent, and checks the trusted-edge proof before opening the DB service.
2. `src/lib/services.server.ts` validates one of the five intake schemas and performs the registration insert, both purpose-decision evidence writes, and confirmation-outbox insert in one PostgreSQL transaction. The web process uses a separate DB role and has no SMTP credentials.
3. `src/lib/confirmation-worker.server.ts` claims one eligible row with `FOR UPDATE SKIP LOCKED`, a UUID lease token and a five-minute lease. It increments attempts, applies exponential retry delay, stops after five attempts, clears recipients on acceptance/dead-letter, and fences updates by lease token.
4. `createServerServices()` provides separate worker-side PostgreSQL and Nodemailer services, TLS verification, and a stable RFC Message-ID derived from the outbox event UUID.
5. `docs/staging/confirmation-outbox.review.sql`, `intake-consent-evidence.review.sql`, and `app-role-grants.review.sql` are review-only SQL. They are not authorized migrations and are not applied to any remote database.

## Remaining engineering work before the outbox is production-ready

### A. Reconcile and version the database contract in authorized staging

- Obtain owner authorization for an isolated, nonproduction PostgreSQL/Supabase environment and a schema/role inventory. Run `inspect-intake-keys.review.sql` read-only first; capture table names, key types, constraints, extensions, existing policies and grants.
- Compare actual staging schema with all five Zod/table mappings and the insert/returning contract. Confirm the five registration primary-key types, uniqueness behavior for newsletter addresses, consent-event constraints, outbox indexes, and role ownership.
- Convert the reviewed SQL into ordered, versioned migrations only after reconciliation. Preserve private-schema isolation and least privilege: web role can insert the five intake rows, read only the key needed for `RETURNING`, append consent decisions and enqueue; worker role can claim/update only outbox columns and must not read registration or consent tables. No public SELECT or browser-side DB credentials.
- Check RLS as well as SQL grants. Verify public/anon/authenticated denial, service-role boundaries, app insert and key-return behavior, worker queue access, tenant/purpose isolation, rollback and repeatability. Review the legacy policies and explicitly plan any revocation only after replacement-path tests pass.
- Run positive and negative tests for all five form types, unknown/oversized fields, duplicate submissions, mismatched/denied consent, atomic rollback if either private write fails, transaction retry, concurrent claims, expired leases, capped attempts, dead letters and recipient deletion.

### B. Finish the worker lifecycle without coupling it to the request

- Keep SMTP completely out of the web request path. The request should return only after the registration, consent evidence and outbox intent commit atomically.
- Add a separately deployed/operated worker entry point and a bounded scheduler/poller only after staging approval. Use its own credentials and least-privilege role. Set a maximum batch size, concurrency limit, poll interval, timeouts, graceful shutdown and health/readiness checks. The web service must not start a background loop.
- Decide and document who owns monitoring, alerting, replay, queue retention and dead-letter review. Keep diagnostic metadata free of message body, credentials and unnecessary personal data.
- The current worker is **at-least-once**, not exactly-once: SMTP may accept a message and the DB acknowledgement may fail. A retry can therefore send again even with the same stable Message-ID; SMTP servers are not required to deduplicate on Message-ID. Before production, either use a transport with a documented idempotency key or define the duplicate/unknown-delivery reconciliation procedure and test it. Do not promise exactly-once delivery.
- Review the five-minute lease against actual timeout and worker runtime. Add a safe operational recovery for expired leases, repeated SMTP rejection, unknown provider outcome, and max-attempt dead letter. Ensure no sensitive recipient remains after terminal handling, while retaining only approved audit metadata.

### C. Prove SMTP in staging, with no production contacts

- Obtain protected staging-only SMTP settings and a named, explicitly authorized test mailbox. First run PostgreSQL TLS verification and SMTP connection/TLS/auth verification with sending disabled.
- Then run one controlled staging message for each language, followed by rejection, transient failure, retry, duplicate, worker restart, lease expiry, and “SMTP accepted / DB acknowledgement lost” scenarios. Confirm stable event/Message-ID, retry bounds, recipient removal, queue state, and audit evidence. Do not send during local CI; do not use participant records or production recipients.
- Keep `INTAKE_SERVER_ENABLED` false until legal/privacy approval, staged schema/RLS tests, trusted-edge configuration and SMTP acceptance all have written evidence. Keep the worker unscheduled until the SMTP and operations checks pass.

### D. Separate production authorization

Only after sections A–C pass: obtain explicit owner/legal sign-off for the controller, purposes, retention/deletion, transfers, privacy notice and consent copy; obtain a distinct production migration/merge/deployment/intake-enablement authorization; prepare backup and rollback; then observe real queue health and exact deployed SHA. No DNS/hosting change is implied by this plan.

## Current public-release gate (independent of outbox)

- Published `main` was re-read as `028cdce1a4874e24e93baca764ba188f346e3435`.
- Fresh public proof [48669462024](https://github.com/takatakca/cubafoodca/actions/runs/48669462024), run against PR #17 candidate `cae83cd...` but comparing public health to published main, failed both read-only jobs. Its health log observed HTTP 200, `ok:true`, service `cubafood-web`, but `release_sha:null` instead of main SHA `028cdce1...`. The public-pages log found the 29-page/3-form reads and unpublished-article 404 correct, but canonical URL validation failed on 28 pages. Failed jobs were queued for a fresh rerun; record their final outcome in the handoff before promotion.
- Prior origin inventory remains unresolved: public apex/www resolved to Contabo `209.145.49.63`; configured MochaHost target is `209.42.24.124`; ten authentic field assets are on MochaHost but absent from the public origin. Owner must choose/authorize the public host and asset restoration plan. Do not change DNS, hosting or deploy.

## Non-actions and recordkeeping

No production DB or RLS change, remote SQL, SMTP delivery, real form submission, worker schedule, merge, deploy, DNS/hosting mutation, purchase, payment or completion email was performed. This document is a plan/evidence record, not operational authorization.


## Additional release-source conflict discovered — PR #18 (2026-12-10)

- Draft PR #18 now has candidate head `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`; exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) are SUCCESS. Its build-release tests (8 pass) and local Nitro HTTP probe verify a full build SHA supplied as `SOURCE_COMMIT`; the CI test served fixture SHA `ae9bc9d01a6fcf726e23d52522340df85895ac59`. This is local verification of candidate code, not a production release.
- PR #18's latest handoff cites a central deployment register (dated 2026-11-04) naming Coolify vps2 and branch `main`. Separately, repository `.github/workflows/deploy-mochahost.yml` still triggers on pushes to `main` and targets MochaHost. Previous origin evidence identifies public DNS at Contabo `209.145.49.63`, while configured MochaHost target is `209.42.24.124`. These sources do not establish which single system is authoritative; they indicate at least three deployment references and potentially competing main-branch triggers.
- Before any merge/deploy, owner and hosting administrator must inspect the actual Cuba Food resource and settle repository, branch, build provider, webhook/trigger, destination host, live origin and rollback route. Resolve/serialize duplicate deployment triggers only under explicit owner authorization. No DNS, Coolify, MochaHost, Contabo or GitHub production workflow setting was changed. PR #18 remains draft/unmerged and no owner approval is evidenced in its current review/comments.


## Latest status refresh — public release remains blocked (2026-12-10)

PR #17 has advanced to `c843cc9bb87d60b178b9891cef11582f968b1fe4`; exact-head CI [48686135554](https://github.com/takatakca/cubafoodca/actions/runs/48686135554), sitemap [48686135540](https://github.com/takatakca/cubafoodca/actions/runs/48686135540), and service-lock [48686135531](https://github.com/takatakca/cubafoodca/actions/runs/48686135531) pass. Its public proof [48686129841](https://github.com/takatakca/cubafoodca/actions/runs/48686129841) still fails: source fingerprint 7/7 matches main, but /healthz has release_sha:null on apex and www; 28 pages fail canonical and main-landmark checks; all 10 public field media assets return 404 (0/10).
 
PR #19 remains separate draft `da584fb1e4672b8945255271f022bf5ce3395460`, CI [48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) and sitemap [48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) pass; its public proof [48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793) failed the same public SHA/canonical/media gates. The PR #19 handoff documents the owner-only Coolify app `azuneijc8tgcpodlva3ps0vd` at `209.145.49.63`, rollback check, build-time source SHA and restoration of the ten hash-pinned assets, then explicit PR #19-only merge/deploy approval. No owner completion/approval was found in targeted Gmail searches. Drive remains disabled by admin. No remote changes performed.
 
Outbox/staging gates remain as described above; no production enablement or completion email.


## 2026-12-11 — independent public-release status update

## 2026-12-11 09:28 EST / approximately 14:28 UTC — fresh PR, exact-head CI and public proof recheck

- Re-read the five continuity files at documentation HEAD `e95c5a1a653c62b8ab04b95d6bb53d7cbd57175e` before this update. Published `main` is unchanged at `028cdce1a4874e24e93baca764ba188f346e3435`.
- Documentation PR #16 was still OPEN/DRAFT and unmerged. Exact-head CI [48687163389](https://github.com/takatakca/cubafoodca/actions/runs/48687163389) is now **SUCCESS** on `e95c5a1a653c62b8ab04b95d6bb53d7cbd57175e`; exact-head sitemap [48687163412](https://github.com/takatakca/cubafoodca/actions/runs/48687163412) is **SUCCESS**. This subsequent documentation commit must receive its own exact-head checks.
- PR #17 is OPEN/DRAFT/UNMERGED at current head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e`, base main unchanged. Exact-head CI [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324), sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438), PR service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449), and push service-lock [48720282875](https://github.com/takatakca/cubafoodca/actions/runs/48720282875) are **SUCCESS**. Its freshest public LIVE proof [48720282886](https://github.com/takatakca/cubafoodca/actions/runs/48720282886), measured 2026-12-11 11:00:47–11:00:50 UTC (06:00 EST), is **FAILURE (1/4 jobs)**: public-source succeeds; apex and www `/healthz` are HTTP 200 but `release_sha:null` instead of current main; 29 pages + 3 forms and expected unknown-journal 404 are GET-checked (1,258 internal links), but **28/29** pages fail canonical and main-landmark checks; all ten `field-{1..5}-poster.jpg` / `field-{1..5}.mp4` assets are HTTP 404/incorrect media, **0/10** verified.
- PR #18 remains OPEN/DRAFT/UNMERGED at `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6`. Its exact-head CI [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) and sitemap [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) remain **SUCCESS**; its tested SHA injection is local/candidate evidence only. No push/public-LIVE proof run was returned for this exact head, so no production claim is made for PR #18.
- PR #19 remains OPEN/DRAFT/UNMERGED at `da584fb1e4672b8945255271f022bf5ce3395460`. Exact-head CI [48683374838](https://github.com/takatakca/cubafoodca/actions/runs/48683374838) and sitemap [48683374784](https://github.com/takatakca/cubafoodca/actions/runs/48683374784) remain **SUCCESS**. Its later public proof [48683366793](https://github.com/takatakca/cubafoodca/actions/runs/48683366793), measured 2026-12-11 about 14:09 UTC (09:09 EST), is **FAILURE (1/4 jobs)**: public-source succeeds; `/healthz` returns HTTP 200 with `release_sha:null` rather than current main; public page smoke fails because the canonical link is absent (expected exactly one, found zero); all ten pinned field-media assets fail HTTP/media-type validation, **0/10**.
- No submitted review exists on PRs #17, #18 or #19. Latest targeted Gmail search for CUBAFOOD/cubafood.ca/Coolify/current public-origin evidence returned no threads; no explicit owner approval was found. Google Drive discovery again reports `DISABLED_BY_ADMIN`, `NOT_AVAILABLE`, `installed:false`; no Drive connector action is available, so Drive notes were not read or updated.
- An independent direct `curl` probe from this runtime could not resolve `cubafood.ca` or `www.cubafood.ca` (outbound DNS unavailable). Do not represent this environment's failed DNS lookup as a site failure; the dated GitHub Actions runner evidence above is the current public HTTP evidence.
- Exact owner/hosting action remains: inspect Coolify project `CUBAFOOD`, app `azuneijc8tgcpodlva3ps0vd`, server `209.145.49.63`; confirm repo/branch/active SHA and a tested rollback target; make build-time source SHA available; restore all ten originals matching `deploy/cubafood-media.sha256` into the build/served volume; resolve the conflict with the MochaHost runbook and PR #18's Coolify-vps2 handoff; then explicitly authorize **PR #19 only** for merge/deploy. Do not change DNS or deploy before that authorization. After an authorized release, require all four PR #19 public evidence jobs to pass, including exact `/healthz` SHA, all 29 canonical/main-landmark checks and 10/10 media hashes.
- This does **not** close the separate PR #17 legal/consent/trusted-edge, staging PostgreSQL/RLS/least-privilege roles, versioned migration, SMTP test-mailbox acceptance, worker entrypoint/scheduler, privacy/controller/retention/processor/transfer, or TAKATAK #161 contract gates. Keep `INTAKE_SERVER_ENABLED=false`; no remote SQL, SMTP, intake POST, worker schedule, merge, deployment, DNS/hosting change, purchase/payment or email occurred. Status remains **NOT 100% LIVE-verified**.
