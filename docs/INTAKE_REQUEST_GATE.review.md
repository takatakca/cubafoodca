# Intake request gate — offline evidence only

Companion to PR #17. The existing HTTP envelope remains strict; the handler delegates to a server-only request gate. It rejects missing/nonexact activation, invalid intake type, incorrect consent purpose, absent/invalid trusted-edge proof and invalid row fields before invoking the lazy database service factory. The storage layer still validates independently. Factory/write failures expose a generic error and cleanup cannot override the original result.

The existing CI step runs tests/intake-abuse.test.ts, now including six composition tests with injected fake services and synthetic inputs only. Five category paths are exercised. This tests the application's control flow, not production edge configuration, RLS, legal consent, actual rate-limiting, database connectivity or email receipt. No production endpoint is contacted by these tests. The edge must strip incoming proof headers, enforce policy and be the only authorized ingress. Keep INTAKE_SERVER_ENABLED disabled until the separate staging and legal gates are proven and approved. No migration, activation, mail, merge or deployment is authorized by this work.


## Additional offline boundary cases

The strict HTTP envelope now lives in a separately testable server schema and rejects body-supplied proof fields, raw header maps and alternate proof properties. Composition tests also verify that a direct-origin call with a body proof but no edge-injected request header fails before service creation, and that a proof value on an unrelated client header name is ignored.

These tests establish application behavior under synthetic request contexts only. They do not prove that the real proxy strips client-supplied proof headers, that the origin cannot be reached directly, or that a rate/bot policy is enforced. The selected edge must strip the configured header from inbound client requests, inject its own high-entropy value, and be the only permitted ingress. Keep INTAKE_SERVER_ENABLED disabled until that configuration, actual staging RLS/grants, legal approval and the production cutover are independently verified.
