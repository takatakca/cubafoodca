# CUBAFOOD successor audit — 2026-12-14

Status: NOT COMPLETE — production is not certified. Read-only audit plus documentation only; no merge, deploy, DNS, Coolify, database, SMTP, form submission, payment, purchase, email, or external customer contact.

## Authoritative state checked
- Repository: https://github.com/takatakca/cubafoodca
- Published branch main SHA: 028cdce1a4874e24e93baca764ba188f346e3435 (verified via GitHub branches API).
- Latest open work: PR #19 head d8516d7b012d010f2bcb69db6b86969c57186ed7 (OPEN/DRAFT, base main); PR #20 head b14c87988671620ce0a30b8b3980b63df2512ce6 (OPEN/DRAFT); PR #21 head c07a17f765fb947551af99ebf67c6c133af73334 (OPEN/DRAFT, base PR #17); PR #17 head d80c534a30b82d0ad2ad3cf420b0a866db1ba16e (OPEN/DRAFT). PR #18 also remains open/draft.
- PR #21 CI 49204701470 SUCCESS and sitemap 49204701352 SUCCESS. PR #20 CI 49201585729 SUCCESS and sitemap 49201585718 SUCCESS.
- PR #19 exact-head CI 49018780518 SUCCESS and sitemap 49018780525 SUCCESS; public production evidence 49018774221 FAILURE.

## Public LIVE evidence — PR #19 run 49018774221
- public-source: SUCCESS; current-main client assets fingerprint successfully.
- public-media: FAILURE; all 10 authentic assets (five MP4 + five poster JPG) return HTTP 404 or wrong media type/URL; verified 0/10.
- public-pages: FAILURE; public pages show duplicate <main> landmarks and missing/duplicate canonical links.
- public-health: FAILURE; cubafood.ca and www.cubafood.ca each return HTTP 200, ok:true, service cubafood-web, but release_sha is null. Expected main SHA was 028cdce1a4874e24e93baca764ba188f346e3435. HTTP 200 is not same-release proof.
- Thus production is reachable but current release identity, canonical/landmark behavior and all ten media remain uncertified. No new production probe was possible through the web interface in this audit.

## Latest independent work
- PR #20: offline staged-media integrity gate, no release; CI and sitemap green.
- PR #21: fail-closed server intake gate and offline composition tests; CI and sitemap green. Logs/tests do not prove real reverse-proxy header stripping, direct-origin blocking, rate/bot policy, or production Supabase anon/authenticated grant revocation.
- PR #19 contains release-origin/media corrections; current PR head still lacks a successful fresh public production proof.
- PR #17 remains separate and blocked on approved privacy/consent/legal wording, staging, trusted-edge/anti-abuse, RLS/grants, E2E staging evidence, and TAKATAK master contract #161.
- Do not merge PR #17/#19/#20/#21 or deploy without owner authorization and verified source/runtime/media evidence. Do not switch DNS to MochaHost.

## Competitor review — current public market check
Compared the current Cuba-from-abroad food marketplace landscape using public coverage updated Sep–Nov 2026: Katapulk, Supermarket23, Cuballama, Tuambia/Jámazon, Cubamax, and Mandao. Main differentiation requirements: municipality-level coverage and stock truth, clear seller-specific delivery fee and timing, visible order status, explicit refunds/claims and responsive support. Katapulk remains the closest multi-seller marketplace comparator; its official FAQ describes private suppliers, per-store delivery fees and multi-store cart. Do not copy competitor payment promises or assert coverage without direct validation. Existing CCC-specific Katapulk/TropiPay analysis is in its own repository and is not a CubaFood implementation.
Sources: https://cubanews.today/online-stores-to-buy-in-cuba-from-abroad/ ; https://tuambia.org/enviar-comida-a-cuba/ ; https://expresssolutions.com/top-5-las-mejores-tiendas-online-en-cuba-tiendas-100-funcionales/ ; https://ayuda.katapulk.com/modelo-economico

## Next actions / blockers
1. Owner confirms Coolify source commit, trigger, rollback and the intended immutable release SHA.
2. Supply the ten authentic media matching deploy/cubafood-media.sha256 to the actual served artifact/origin.
3. Authorized deployment of PR #19 candidate only after review; no DNS switch.
4. Re-run all four public gates on same release; require 4/4 SUCCESS, exact release SHA on both hosts, 29 canonical checks/one main landmark, and 10/10 media HTTP/MIME/SHA-256.
5. Keep intake disabled until real proxy trust, origin isolation, RLS/grants, legal/consent and authorized staging E2E are independently proven.
6. Keep TAKATAK integration blocked until #161 contract is real and approved.

## Scope and safety
No reset, email, payment, purchase, secret, OTP, signature, external send, production database change, merge, deployment, DNS change or Coolify mutation. CUBAFOOD remains independent of TAKATAK unless an approved API contract exists.

## Delta de relève conjointe — 2026-12-14, passe ouverte 01:10 HNE
NON CERTIFIÉ 100 % LIVE. Vérifications directes GitHub de cette passe :
- main 028cdce1a4874e24e93baca764ba188f346e3435 ; SIX PR ouvertes et DRAFT #16 (7511e02a), #17 (d80c534a), #18 (b80bf7f3), #19 (d8516d7b), #20 (b14c8798), #21 (c07a17f7). Aucune fusion. #16 est une note consentement/anti-abus ; ne pas dupliquer.
- Run historique 49018774221 relu par jobs : public-source SUCCESS, public-media/pages/health FAILURE (1/4). La précédente campagne documente 56 constats sur 29 pages, release_sha=null sur apex/www et 0/10 médias ; ne pas les présenter comme de nouvelles mesures.
- GET public https://cubafood.ca/ et les deux /healthz via web inaccessible ; tentative de canal secondaire impossible (quota épuisé). Aucun HTTP, titre ou SHA LIVE frais n'est établi par cette passe. Coolify 503 déjà connu, non requalifié en nouvel incident.
- Contrôle source exact PR #19 : src/routes/__root.tsx RootComponent utilise div#main autour d'Outlet, et RootShell émet canonical/og:url pour une route réussie. src/routes/food-for-families.tsx conserve le statut futur/non actif et son propre main, en FR/EN/ES. Ceci corrobore le correctif, pas la recette HTML des 29 routes.
- Manifeste deploy/cubafood-media.sha256 sur #19 : 10 noms et empreintes (field-1 à field-5 MP4 + posters JPG). Recherche Drive ciblée par les cinq préfixes, puis médias/ZIP du dossier projet : zéro résultat. Aucun original ou droit attesté ; 0/10 confirmé comme absence de preuve, pas inventaire exhaustif des copies renommées.
- Issue #22 et ses 15 commentaires relus : aucune décision A/B postérieure identifiée. Le dépôt agricole est techniquement cohérent avec A. Ne pas créer de menu/commande, checkout, livraison ou modifier l'identité.

### Priorité comparateur appliquée à la recette (documentation, pas déploiement)
CARE She Produces Too, programme sectoriel directement comparable à Matanzas (pas partenaire ni concurrent marchand établi) : https://www.care.org/our-work/where-we-work/cuba/ et https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001 . Le profil public sépare objectifs, activités et résultats ; CARE publie des résultats attribués. Critères P1 de recette à conserver : chaque résultat chiffré CUBAFOOD doit avoir date, territoire, source et statut vérifié ; distinguer objectifs et résultats, conserver les statuts prospectifs FR/EN/ES, rendre les parcours participation/farmer/partenaire accessibles sans prétendre qu'un formulaire a été envoyé ; publier les photos/vidéos seulement avec origine/droits vérifiés. Le benchmark commercial Katapulk/IRACUBA reste conditionnel à #22 B et n'autorise aucun commerce. Aucune affiliation CARE affirmée.
Ordre : #22 décision explicite ; récupérer dix originaux avec provenance/droits et vérifier #20 10/10 SHA-256 ; vérifier source/origine, rollback, routage/volumes en accès autorisé ; autorisation séparée de merge/deploy ; 4/4 preuves publiques fraîches, SHA attendu sur les deux domaines, 29/29 canonicals et un main, 10/10 HTTP/MIME/hash et 5/5 lecture vidéo. #17/#21 restent séparés jusqu'aux preuves staging PG/SMTP, consentement, trusted-edge/origin isolation, RLS et contrat #161. Aucun code applicatif nouveau ni run déclenché : les lots existants couvrent déjà le correctif et le travail ne doit pas être dupliqué.
Aucun courriel, ordre, achat, paiement, formulaire réel, reset, secret, merge, déploiement, DNS ou modification de production. Notes uniquement sur branche de relève et Drive.


## Independent competitor and source-integrity refresh — 2026-12-14

### Scope gate
Issue #22 remains OPEN (16 comments; latest checkpoint 2026-12-14 01:13 HNE). No explicit owner A/B selection was present in the latest issue state. The repository's current offer remains the Canada–Cuba agricultural initiative in Matanzas; the field-to-family route is future-state. Keep restaurant/menu/checkout/delivery out of scope until an explicit decision and, if B, separate legal identity, canonical domain/repository and approved current menu are supplied.

### Fresh sector/commercial benchmark
- CARE's current Cuba page describes She Produces Too in Matanzas as support for 80 women farmers through solar irrigation, tools, seeds and technical training; CARE says many participants quadrupled production: https://www.care.org/our-work/where-we-work/cuba/
- Global Affairs Canada's official project profile P009805001 describes the broader CARE Canada project as operational from 2022-09-07 to 2027-03-02, with 6,400 direct beneficiaries (4,280 women, 2,120 men), while its public “Results achieved” field is N/A: https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/P009805001 . Keep the 80 women-farmer programme figure separate from the 6,400 project-wide beneficiary target/population; do not aggregate them or present the government page as having published achieved results.
- IRACUBA + Alimentos Cuba is a commercial e-commerce/distribution benchmark, not a direct competitor to the agricultural initiative: its official site advertises 13+ regional delivery points in 9 provinces, selection by province/municipality/store, online purchase/payment, local distribution and producer/vendor onboarding: https://iracuba.ca/
- Mandao is another commerce/fulfilment reference, not a direct agricultural-development competitor: its public site advertises grocery categories, delivery in under 48 hours and pay-on-delivery in Las Tunas: https://mandao.shop/
- Finding: no direct commercial competitor is established for the current agricultural/participation scope. CARE is a peer/sector comparator; IRACUBA and Mandao become relevant only if the owner selects a separate commerce scope. Do not copy their products, prices, delivery claims or operational promises into CUBAFOOD.

### Evidence and production state
- Current main remains 028cdce1a4874e24e93baca764ba188f346e3435. Six PRs #16–#21 remain OPEN/DRAFT/unmerged. Main push CI/sitemap/MochaHost runs 38951431302, 38951431292 and 38951431325 are historical; they do not establish the current public release.
- Public site and both /healthz URLs were inaccessible through the available web check in this pass. No fresh HTTP status, HTML, canonical count or served SHA is claimed. Coolify was not re-probed; the earlier 503 is not a new observation.
- Deployment documentation still describes MochaHost, while PR #19's candidate release notes describe Coolify/Contabo. The intended origin, deployed commit, trigger, immutable image/release, rollback and media volume remain unverified.
- PR #19 remains a draft candidate; PR #20 is offline manifest/integrity validation only; PR #21 is synthetic request-boundary validation only. None is a live release.
- Issues #14 and takatak-v1#161 are CLOSED as NOT_PLANNED; closure is not legal/privacy approval, a production edge/RLS proof, or an implemented CUBAFOOD integration contract. Their requirements remain unresolved gates.
- No fresh authentic media/provenance/rightsholder evidence or 10/10 public SHA-256 proof was obtained in this pass. Keep the ten original media files and rights/provenance gate; no new public claim.

### Next actions
1. Owner records an explicit A/B answer on #22.
2. Obtain the ten authentic originals with source, date, rights/consent and SHA-256 matching the PR #19 manifest; run the existing PR #20 verifier, do not duplicate it.
3. Obtain authorized read-only origin evidence resolving MochaHost vs Coolify/Contabo, repo/ref/full SHA, deployment trigger, active release/image, rollback and mounted media volume.
4. Obtain separate authorization for PR #19 review/merge and production deployment; do not infer either from this request.
5. After an authorized release, require fresh 4/4 public gates, exact release SHA on apex and www, 29/29 canonical/one-main checks, 10/10 media HTTP/MIME/SHA-256 and 5/5 actual video playback checks.
6. Keep PR #17/#21 intake work separate until legal FR/EN/ES consent, trusted-edge/direct-origin isolation, PostgreSQL RLS/grants, real staging E2E and SMTP/outbox evidence exist.

No application code, PR state, production, DNS, database, SMTP, form, order, payment, secret, reset, purchase, email or external message was changed.
