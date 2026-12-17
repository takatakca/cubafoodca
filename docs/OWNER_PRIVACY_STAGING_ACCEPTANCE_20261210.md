# CUBAFOOD — owner/legal review pack and staging acceptance plan

## 2026-12-14 — current acceptance addendum (supersedes earlier candidate descriptions, not legal approval)

**NO-GO / NOT LIVE-certified.** Documentation-only delta on existing PR #16; no new branch or PR. Main remains `028cdce1a4874e24e93baca764ba188f346e3435`. #16 pre-update HEAD `8c201ba94cccf53e727729034df0d9170be8f8a8`, CI 49244328189 and sitemap 49244328178 SUCCESS. Drive is readable in this session; the earlier disabled-connector reports below are historical, not today's access state.

- Correct the stale synchronous-SMTP description in section 1: PR #17 exact head `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e` (CI 48720287324, sitemap 48720287438, service-lock 48720287449 all SUCCESS) now transactionally inserts registration, two purpose-consent events, and an outbox receipt when email is present. PR #21 exact head `c07a17f765fb947551af99ebf67c6c133af73334` (CI 49204701470, sitemap 49204701352 SUCCESS) delegates to a fail-closed request gate BEFORE lazy DB creation. Handler returns only ok; SMTP belongs to a separate worker role. The old immediate-send/confirmationSent wording and the instruction to wire the outbox are superseded at candidate-code level only.
- PostgreSQL/RLS staging acceptance (not executed): verify TLS verify-full and certificate hostname, isolated database, exact schema/migration/rollback evidence; test intake and queue roles separately, no superuser/BYPASSRLS or cross-tenant reads, anon/authenticated direct INSERT denied, no unauthorized SELECT/UPDATE/DELETE, intended RETURNING columns only; verify transaction rollback for consent/outbox failure and idempotent retry. Review-only SQL is not approval to run it.
- SMTP acceptance (not executed): separate worker credential and role, controlled staging sink only after authorization; verify TLS/SMTP connectivity, positive one-recipient acceptance, explicit 4xx/5xx, uncertain response after handoff, lease fencing and concurrency, retry cap, recipient redaction, and no duplicate dispatch after ambiguous acceptance. No real mail sent. Verify worker scheduling and monitoring independently; keep intake disabled until approval.
- Real edge acceptance: strip inbound client proof headers, inject server proof, block direct-origin bypass, validate rate/bot controls, payload limits, no raw PII in logs, legal FR/EN/ES purpose/retention approval and TAKATAK #161 contract. Synthetic #21 checks are not these proofs.
- Media provenance: historical MochaHost inventory run 48657318062 job 149548557144 and hash-copy run 48657703659 job 149549905598 SUCCESS; the latter uploaded a manifest only, and current artifact inventory returns 0. This is historical byte/inventory evidence, not accessible originals or rights/consent. PR #20 exact head `b14c87988671620ce0a30b8b3980b63df2512ce6`, CI 49201585729 / sitemap 49201585718 SUCCESS, verifier synthetic only. Require each of 10 original files to have source/custodian, capture context, authorization/license and depicted-person consent where applicable, matching pinned SHA-256, then public MIME/SHA-256. No substitute assets.
- Public run 49018774221 latest jobs: health 151750374837 FAILURE, pages 151750374235 FAILURE, media 151750375147 FAILURE, source 151750377360 SUCCESS client-only. Latest recorded logs: SHA null on both hosts, 56 findings/29 pages, 0/10 media. Fresh direct web GET /healthz on both hosts inaccessible from this tool; not proof of outage. No rerun without production delta.
- #22 remains OPEN, no A/B choice; no commerce scope selected. Coolify/Contabo origin, rollback, volume, trigger and actual SHA remain unverified; merge and deployment authorizations remain separate. No code, DNS, DB, SMTP, secrets, production, payment or email action.

**Prepared:** 2026-12-10  
**Status:** DRAFT FOR OWNER + QUALIFIED PRIVACY/LEGAL REVIEW — NOT APPROVED, NOT PUBLISHED, NOT A LEGAL OPINION.  
**Target:** documentation-only branch `taktak/audit-consent-abuse-handoff-2026-12-05`. No production config, data, DNS, hosting, database, SMTP or intake setting changed.

## 1. What is already implemented in the PR #17 candidate (not deployed)

Candidate head: `b84b8f49243044ffdb23b61fa42ff0056064ca84`.

- `src/lib/privacy-consent.ts` separates `requestContact` from `projectUpdates`; request consent cannot imply newsletter consent, and newsletter consent cannot imply request-contact consent.
- FR/EN/ES purpose-specific UI copy exists. Current request wording: FR “Utiliser les renseignements de ce formulaire pour traiter cette demande et communiquer à son sujet.” EN “Use the information in this form to process this request and communicate about it.” ES “Usar la información de este formulario para tramitar esta solicitud y comunicarnos al respecto.”
- `tests/privacy-consent.test.ts` covers purpose separation, denied/mixed choices, and non-empty FR/EN/ES copy.
- `src/lib/intake-abuse.server.ts` fails closed if trusted-edge proof configuration is absent and compares the opaque proof in constant time. `tests/intake-abuse.test.ts` covers missing, incorrect and correct proof.
- `src/lib/intake.functions.ts` keeps server intake disabled unless `INTAKE_SERVER_ENABLED=true`; it checks purpose consent and trusted-edge proof before database access.
- `src/lib/services.server.ts` uses PostgreSQL `sslmode=verify-full`, parameterized insert statements, transactionally writes consent events, and includes a confirmation outbox worker. However the current handler still sends confirmation immediately; durable outbox processing is not yet integrated into the handler. SMTP failure after an accepted insert returns success with `confirmationSent:false`.
- Review-only SQL exists under `docs/staging/`: `app-role-grants.review.sql`, `confirmation-outbox.review.sql`, `intake-consent-evidence.review.sql`, `inspect-intake-keys.review.sql`. None is approved or applied.

**Candidate CI on this documentation branch:** latest HEAD `92e5716545eada5f9ba57ea38c340eb8756b1b55`; CI [48663023374](https://github.com/takatakca/cubafoodca/actions/runs/48663023374) SUCCESS (job 149568700532; frozen install, build, offline release/smoke contracts, blocked-storage i18n, browser script syntax, TypeScript, lint, manual recovery all succeeded); sitemap [48663024567](https://github.com/takatakca/cubafoodca/actions/runs/48663024567) SUCCESS (job 149568705841). Earlier intermediate documentation commits were cancelled by superseding pushes; latest head has green exact-SHA checks. This is documentation-branch CI only, not production deploy or application candidate acceptance.

## 2. Privacy / consent notice — draft for review

Do not publish this draft until every bracketed item is completed and approved by the responsible organization and qualified counsel. Do not infer that Pierre Lévesque or any existing contact is the legal controller without written confirmation.

### Required owner/legal decisions (all mandatory)
1. Legal entity / person acting as data controller: **[full legal name and jurisdiction — owner to confirm]**.
2. Mailing address and privacy contact: **[approved postal address and monitored email]**.
3. Applicable legal regime(s), including whether Québec Law 25 / PIPEDA / Cuban requirements apply to each operation: **[counsel to determine]**.
4. Exact purpose and fields for each of the five intake types: participants, partner inquiries, farmer registrations, volunteer interest, newsletter subscribers.
5. Mandatory vs optional fields; no sensitive or unnecessary information; special handling for minors or sensitive personal information: **[owner/counsel decision]**.
6. Recipients, processors, hosting locations and cross-border transfers (hosting, database, email, analytics, backups): **[complete vendor + country inventory]**.
7. Retention schedule by record class, deletion/anonymization rules, legal holds and backup expiry: **[specific periods and trigger events approved; none invented here]**.
8. Access, correction, deletion, withdrawal, complaint and response process; identity verification and response deadlines: **[approved process and responsible role]**.
9. Cookies, analytics, embedded media, fonts, logs and other technologies; consent/cookie behavior and opt-out: **[complete technical inventory and decision]**.
10. Security contact, incident escalation and breach assessment/notification owner: **[approved process]**.
11. Consent notice version, effective date, language, evidence fields and change history: **[versioned release decision]**.

### Proposed short notice copy — translation/legal review required

**FR (proposition):**  
« Les renseignements fournis dans ce formulaire sont utilisés par **[responsable du traitement confirmé]** afin de **[finalité précise propre à ce formulaire]**. Les champs obligatoires sont identifiés; les autres renseignements sont facultatifs. Les renseignements sont accessibles uniquement aux personnes et prestataires autorisés qui en ont besoin pour cette finalité. **[Décrire les destinataires, lieux de traitement et transferts internationaux.]** Ils sont conservés pendant **[durée approuvée]**, puis supprimés ou anonymisés selon **[règle approuvée]**. Pour demander l’accès, la rectification ou la suppression, ou retirer un consentement facultatif, contactez **[coordonnées vérifiées]**. Consultez **[lien vers la politique complète approuvée]** pour les détails, les recours et les coordonnées de plainte. »

**EN (proposal):**  
“Information submitted through this form is used by **[confirmed data controller]** to **[specific purpose for this form]**. Required fields are identified; other information is optional. Information is accessible only to authorized people and service providers who need it for that purpose. **[Describe recipients, processing locations and international transfers.]** It is retained for **[approved period]**, then deleted or anonymized under **[approved rule]**. To request access, correction or deletion, or to withdraw optional consent, contact **[verified contact details]**. See **[link to approved full privacy policy]** for details, complaint options and contact information.”

**ES (propuesta):**  
“La información enviada mediante este formulario será utilizada por **[responsable del tratamiento confirmado]** para **[finalidad específica de este formulario]**. Los campos obligatorios estarán identificados; los demás datos serán opcionales. Solo tendrán acceso las personas y los proveedores autorizados que necesiten la información para esa finalidad. **[Describir destinatarios, lugares de tratamiento y transferencias internacionales.]** Se conservará durante **[plazo aprobado]** y después se eliminará o anonimizará conforme a **[regla aprobada]**. Para solicitar acceso, rectificación o eliminación, o retirar un consentimiento opcional, contacte con **[datos de contacto verificados]**. Consulte **[enlace a la política de privacidad completa aprobada]** para más detalles y vías de reclamación.”

### Consent interaction acceptance
- A request/participation form has one affirmative choice only for processing/responding to that specific request; it does not enroll the person in project updates.
- Newsletter/project updates require a separate, optional, unchecked-by-default affirmative choice; declining must not block a non-newsletter request.
- No prechecked controls, bundled purposes, dark patterns or “consent” inferred from a submit click.
- Record notice version, language, purpose, granted/withdrawn event, UTC timestamp, intake type and source page. Store only evidence necessary for accountability; no raw IP/device fingerprint unless separately justified and approved.
- Provide a clear withdrawal path and ensure withdrawal stops future optional marketing while preserving only records that must lawfully be retained.
- Validate keyboard/screen-reader labels, FR/EN/ES copy parity, mobile layout and error recovery.
- Audit every script, cookie, embed and outbound request before claiming tracking consent is effective. Current code tests validate purpose separation, not the complete legal/technical consent lifecycle.

## 3. Staging PostgreSQL / RLS acceptance plan (synthetic data only)

**Prerequisites (owner/DBA):** isolated non-production project/cluster; written authorization; disposable synthetic records; verified TLS CA and hostname; dedicated least-privilege app role; backup/snapshot and tested rollback; approved schema migration window. Never use production participant records or production credentials.

### Before migration
- Capture database engine/version, extensions, schemas, five actual intake table definitions, column types, nullability, defaults, primary/unique constraints, generated IDs and indexes.
- Verify actual RLS state and all policies, grants, role inheritance, sequence access, views/functions and default privileges.
- Confirm the candidate's assumption `INSERT ... RETURNING id::text` matches all five actual primary-key types and that the application role can return only the needed identifier.
- Confirm newsletter duplicate semantics against the actual unique constraint; `ON CONFLICT DO NOTHING` without a target must not mask unrelated constraint errors.
- Compare each strict Zod schema field against the live staging schema; do not silently drop fields or loosen validation to make the test pass.

### Migration / least-privilege checks
- Review and apply `confirmation-outbox.review.sql`, `intake-consent-evidence.review.sql`, and `app-role-grants.review.sql` only after DBA + owner/legal approval, first on disposable staging.
- Verify the app role is not superuser, has no BYPASSRLS, no LOGIN password in migration files, and no access to unrelated schemas/tables.
- Verify PUBLIC/anon/authenticated cannot read the private consent/outbox schema or select participant fields. Verify app role cannot SELECT PII; only the minimal returned registration key is exposed if the actual design requires it.
- Confirm policy names are idempotent/migration-safe and role/table ownership matches the actual migration order. Do not rerun plain CREATE ROLE/POLICY scripts without reconciliation.
- Confirm consent events and intake row commit/rollback atomically; a consent write failure must roll back the intake row.
- Confirm outbox event uniqueness, lease expiry, bounded attempts, retry backoff, dead-letter handling and no duplicate email on worker retry. Do not call SMTP from a transaction.

### Required tests and evidence to attach
| Test | Procedure | Pass condition / evidence |
|---|---|---|
| TLS | Connect using staging `DATABASE_URL` with `sslmode=verify-full` and trusted CA | Certificate hostname and chain validate; `pg_stat_ssl.ssl=true`; sanitized server/version + timestamp |
| Role boundary | Query `current_user`, `rolsuper`, `rolbypassrls`, schema/table privileges | Dedicated role; no superuser/BYPASSRLS; only intended INSERT and minimal key return |
| Public denial | As anon/authenticated/PUBLIC, attempt private-schema read and each intake-table SELECT | Permission/RLS denial; no PII returned |
| Tenant/purpose | Insert synthetic row per intake type with matched consent, then mismatched/mixed consent | Matched allowed in staging; mismatch rejected before write; no cross-purpose subscription |
| RLS | Positive and negative row access with each role and tenant context (if tenant key is present) | No cross-tenant read/write; policy tests record SQLSTATE and role |
| Schema | Exercise valid and invalid payloads for all five strict schemas | Valid inserts match actual types; unknown keys/oversize/invalid email rejected |
| Duplicate | Submit same synthetic newsletter email twice; also violate unrelated unique constraint | Expected idempotency only for intended duplicate; unrelated DB errors remain visible as safe generic failure |
| Atomicity | Force consent event insert failure after intake insert | Transaction rollback leaves neither intake nor consent row |
| Outbox | Queue event, claim lease, simulate transient failure, expire lease, retry, exhaust attempts | One logical event; bounded retry; no stuck lease; terminal dead state visible |
| Rollback | Restore snapshot or execute reviewed down/compensating plan on disposable DB | Schema and test data return to baseline; attach before/after migration IDs |

**No evidence currently exists for a real staging DB connection.** These are acceptance criteria, not executed test results. No SQL in `docs/staging/` was applied in this task.

## 4. SMTP / confirmation acceptance plan (staging only)

**Prerequisites:** protected staging secrets, TLS-valid SMTP endpoint, explicit owner-approved test mailbox controlled by the project, synthetic test record only, sender/domain authorization and rate-limited test window. Do not send to participants or use production SMTP.

1. Confirm configured port 465 uses implicit TLS; port 587 uses STARTTLS with certificate validation. Reject invalid certificates; no `rejectUnauthorized:false`.
2. Run `smtp.verify()` from staging and record only sanitized host, port, TLS mode, timestamp and success/failure; never log credentials or message body.
3. Send one FR, one EN and one ES confirmation to the approved test mailbox; verify accepted/rejected recipient arrays, message IDs, sender alignment (SPF/DKIM/DMARC) and actual receipt.
4. Verify no email is sent when consent is denied, the row is a duplicate/no-op, or the DB transaction rolls back.
5. Exercise transient SMTP failure after durable outbox commit; verify registration remains accepted, event stays retryable, worker retries with bounded backoff, lease recovers after worker interruption, and no duplicate confirmation is delivered.
6. Exercise permanent recipient rejection and max attempts; verify dead-letter state and operator-visible alert without exposing PII.
7. Verify unsubscribe/withdrawal state prevents subsequent project-update mail. Request-contact confirmation and project-update mailing must remain distinct.
8. Retain sanitized test IDs, timestamps, SMTP acceptance response category, worker attempt counts and mailbox receipt evidence; redact address/message content in general worklog.

**Current implementation caveat:** `insertIntakeWithConfirmation` and `processQueuedConfirmation` exist, but the active `submitIntake` handler currently invokes immediate `sendText` after insertion. Durable outbox is therefore not yet proven as the active request path. This must be reconciled and CI-tested before enabling the handler.

## 5. Trusted-edge anti-abuse acceptance

- Owner/hosting administrator must identify the actual edge/CDN/WAF and document which component injects the opaque proof header; the application must never trust a client-supplied public header unless the edge strips incoming copies and overwrites it.
- Configure edge proof as a protected secret; never commit the value. Verify origin cannot be reached around the edge or apply equivalent origin authentication.
- Configure and document per-IP/network + endpoint rate limits, burst/window, challenge policy, bot filtering, payload size, request timeout and alert thresholds. Values must be chosen from expected traffic and abuse risk by owner/operator, not invented here.
- Test missing, forged, replayed, duplicated and valid proof; direct-origin bypass; rate-limit 429 behavior; oversized body; repeated email; automated bot; edge outage; fail-closed recovery.
- Ensure logs redact email, phone, WhatsApp, names, message body, proof value and raw IP unless separately approved. Define retention and access.
- Existing unit tests validate only opaque proof matching and fail-closed configuration; they do not validate a real edge or rate-limiting policy.

## 6. Release gates and owner decisions

Still owner/host/legal blocked:
- Choose Contabo public origin or MochaHost and authorize maintenance/cutover; do not edit DNS, restart Passenger or deploy without the decision.
- Confirm legal controller, contact, full policy, purposes, retention, processors/transfers, consent version and rights process.
- Authorize isolated staging PostgreSQL, trusted-edge policy and approved test mailbox/SMTP credentials.
- Decide whether/when to approve production merge, deployment and enabling intake.
- Separately approve a CUBAFOOD-specific TAKATAK app identity/API contract; until then signup/sync remains disabled.

After all approvals: run staging acceptance above; reconcile code to actual schema and wire the durable outbox; run exact-head CI; obtain explicit release authorization; deploy to the selected origin; verify public `/healthz.release_sha` equals the deployed 40-character SHA; verify media and all public routes; only then certify LIVE. No completion email before all gates pass.

## 7. Evidence ledger for this preparation
- Documentation branch exact HEAD at time of check: `92e5716545eada5f9ba57ea38c340eb8756b1b55`.
- Exact-head CI: [48663023374](https://github.com/takatakca/cubafoodca/actions/runs/48663023374) SUCCESS, job `149568700532`; all listed steps succeeded.
- Exact-head sitemap: [48663024567](https://github.com/takatakca/cubafoodca/actions/runs/48663024567) SUCCESS, job `149568705841`; route/sitemap check succeeded.
- PR #17 remains draft at `b84b8f49243044ffdb23b61fa42ff0056064ca84`; its tests and implementation are candidate-only.
- Public exact-SHA failure remains [48654513279](https://github.com/takatakca/cubafoodca/actions/runs/48654513279): HTTP 200 with `release_sha:null`.
- No staging PostgreSQL, SMTP, trusted-edge, production health, DNS, host, or real browser crawl was executed during this preparation.
- No SQL migration, DNS/hosting action, merge, deploy, production form submission, payment or email was performed.
- Google Drive connector is not available in this ChatGPT session; no Drive content was read or changed.
