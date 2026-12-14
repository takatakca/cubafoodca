## 14 décembre 2026 — état final exact-head PR #30 après fin des jobs
- HEAD courant PR #30 re-confirmé : `54995e86155ce0d66b5b0cabd012a5eb5d7b656f`, base PR #19 `d8516d7b012d010f2bcb69db6b86969c57186ed7`, OPEN/DRAFT/non fusionnée.
- CI [49303838898](https://github.com/takatakca/cubafoodca/actions/runs/49303838898) SUCCESS, job `151702932771`: 17 étapes de vérification terminées SUCCESS, dont garde déploiement manuel/preflight SHA, build Nitro, santé SHA et canonicals SSR locaux, tests offline public/media, typecheck, lint et tests de récupération cPanel sans accès production. Sitemap [49303838932](https://github.com/takatakca/cubafoodca/actions/runs/49303838932) SUCCESS, job `151702895060`.
- Ces résultats exact-head remplacent l'état « IN_PROGRESS » de la note delta précédente et les runs verts des têtes obsolètes `17f328...` / `563836...`. Ils ne constituent ni une fusion ni un déploiement ni une preuve LIVE.
- Seconde lecture des quatre fichiers de relève après les commits : WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE lisibles et marqueurs présents; branche documentation HEAD `75233e411b3472619d48081f6117c5a20fbb7a54`. Main toujours `028cdce1a4874e24e93baca764ba188f346e3435`; 13 PR OPEN/DRAFT/non fusionnées; issue #22 OPEN.
- Verdict reste **NON FINALIZED** : #22 propriétaire A/B, accès opérateur/origine/rollback, dix originaux et droits, autorisations distinctes PR19 merge/deploy, staging/legal/edge/RLS/PG/SMTP pour #17/#21 non résolus.

## 14 décembre 2026 — delta de seconde re-vérification PR #30
- Après la première mise à jour des notes, la branche documentaire a été relue : `WORKLOG.md`, `AGENT_HANDOFF.md`, `PROJECT_STATUS.md`, `TASK_QUEUE.md` contiennent bien les marqueurs et SHA attendus. HEAD de la branche de notes à ce point : `ca1ee70c31755b89c0c66fcfdabced399a9a1951`. Main n'a pas bougé : `028cdce1a4874e24e93baca764ba188f346e3435`; issue #22 toujours OPEN; 13 PR toujours OPEN/DRAFT/non fusionnées.
- Le contrôle en direct de la PR #30 a détecté des commits concurrents postérieurs à la première lecture. HEAD précédent `17f32878b8654ca63b99a9309cbcd5b0cc5e6d3c` (CI 49300020333 + Sitemap 49300020297 SUCCESS) est obsolète. La tête intermédiaire `563836ec77d73543708985059eb2ab9a77b125b9` a CI 49303792386 CANCELLED et Sitemap 49303792389 SUCCESS. HEAD courant au dernier contrôle : `54995e86155ce0d66b5b0cabd012a5eb5d7b656f`, PR #30 OPEN/DRAFT, base #19 `d8516d7b012d010f2bcb69db6b86969c57186ed7`; CI `49303838898` et Sitemap `49303838932` sont IN_PROGRESS. Aucun succès exact-head actuel n'est encore prouvé. Ne pas attribuer le vert antérieur à ce HEAD, et ne pas fusionner/déployer.
- Statut : cette nouvelle observation corrige l'état PR #30 dans la présente relève. Aucun autre état applicatif, PR ou production modifié par cette reprise.

## 14 décembre 2026 — reprise successeur Chat, vérification indépendante — NON FINALIZED

### Conclusion d'ensemble
- Dépôt : `takatakca/cubafoodca`; branche de publication `main`; SHA lu directement : `028cdce1a4874e24e93baca764ba188f346e3435`. Dernier commit main : 2026-10-16 18:58:27 UTC, message `fix(qa): fail browser checks on stale live release and refresh handoff`. Le commit parent est `e3f766012d1184b7945539001d750acebe741ccb`.
- Inventaire GitHub : 13 PR ouvertes, toutes en brouillon et non fusionnées : #16, #17, #18, #19, #20, #21, #23, #25, #26, #27, #28, #29, #30. #22 est une issue, pas une PR; aucune PR #24 dans l'inventaire. Branches empilées : #20/#23/#30 s'appuient sur #19; #21 sur #17; #25 sur #17; #26 et #27 sur #25; #29 sur #26; #28 sur #27. Ne pas fusionner en aveugle. #28 et #29 ont des fichiers communs autour de l'EditorialHero et des helpers/retests vidéo; réconciliation requise.
- Résultat : candidats CI/Sitemap verts, mais aucune preuve récente de release exacte servie; production non certifiée, décision de périmètre et accès opérateur absents. **NON FINALIZED / NO-GO LIVE.**

### 1) 20+ surfaces de vérification indépendantes, en lecture seule
1. Métadonnées du dépôt, propriétaire, visibilité et branche par défaut.
2. Historique des commits de main et SHA parent du dernier commit.
3. Inventaire des branches, HEADs et relations d'empilement.
4. Relecture des documents de continuité main : AGENTS, PROJECT_STATUS, AGENT_HANDOFF, TASK_QUEUE, WORKLOG, DECISIONS et DEPLOYMENT.
5. Relecture de la branche de relève `taktak/cubafood-handoff-20261213`, dont WORKLOG, AGENT_HANDOFF, PROJECT_STATUS et TASK_QUEUE.
6. Inventaire complet des 13 PR ouvertes et leurs bases/têtes/drafts.
7. Diff et fichiers touchés des PR sécurité/service, release, vidéo, accessibilité et performances.
8. Vérification par SHA exact des exécutions CI/Sitemap pour les 13 têtes candidates (détails ci-dessous).
9. Lecture détaillée des jobs/étapes de la CI de PR #30.
10. Lecture de la CI/Sitemap/Déploiement historiques de main et du job de déploiement.
11. Lecture des 4 jobs du run public `49018774221`.
12. Lecture des logs bruts de public-pages, public-health et public-media.
13. Lecture de l'issue #22 et de ses commentaires.
14. Lecture de l'issue #14 et de son statut administratif.
15. Lecture de TAKATAK master #161 et de son statut/contrat.
16. Inspection des workflows CI, sitemap, navigateur et déclencheurs déploiement sur main et branche #19.
17. Inspection de `robots.txt`, `sitemap.xml` et du générateur de sitemap.
18. Inspection des métadonnées globales et des routes publiques du code main.
19. Inspection statique de l'EditorialHero et VideoPlayer pour autoplay, reduced motion et rejet de play().
20. Comparaison des correctifs candidats PR #25–#29 en accessibilité et médias.
21. Revue des scripts/package.json et de `.env.example` sans lecture de secrets ou de valeurs protégées.
22. Contrôle réseau direct du domaine depuis ce runtime et vérification d'absence de preuve HTTP dans cette session.
23. Tentative de disponibilité Drive via plugin et recherche dans la Library.
24. Seconde vérification GitHub après écriture documentaire : à compléter ci-dessous; ne pas confondre avec la vérification applicative LIVE.

Ce sont des surfaces vérifiables distinctes; elles ne sont pas des tests d'exploitation de production. Aucun run, GET public externe ou formulaire n'a été déclenché par cette note.

### 2) SHAs et CI exacts
| Candidat | HEAD | CI | Sitemap / autre | Résultat |
|---|---|---:|---:|---|
| PR #16 | `8c201ba94cccf53e727729034df0d9170be8f8a8` | [49244328189](https://github.com/takatakca/cubafoodca/actions/runs/49244328189) | [49244328178](https://github.com/takatakca/cubafoodca/actions/runs/49244328178) | SUCCESS / SUCCESS |
| PR #17 | `d80c534a30b82d0ad2ad3cf420b0a866db1ba16e` | [48720287324](https://github.com/takatakca/cubafoodca/actions/runs/48720287324) | service-lock [48720287449](https://github.com/takatakca/cubafoodca/actions/runs/48720287449); sitemap [48720287438](https://github.com/takatakca/cubafoodca/actions/runs/48720287438) | 3 SUCCESS |
| PR #18 | `b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6` | [48673113101](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) | [48673113166](https://github.com/takatakca/cubafoodca/actions/runs/48673113166) | 2 SUCCESS |
| PR #19 | `d8516d7b012d010f2bcb69db6b86969c57186ed7` | [49018780518](https://github.com/takatakca/cubafoodca/actions/runs/49018780518) | [49018780525](https://github.com/takatakca/cubafoodca/actions/runs/49018780525) | 2 SUCCESS; candidat uniquement |
| PR #20 | `b14c87988671620ce0a30b8b3980b63df2512ce6` | [49201585729](https://github.com/takatakca/cubafoodca/actions/runs/49201585729) | [49201585718](https://github.com/takatakca/cubafoodca/actions/runs/49201585718) | 2 SUCCESS; gate médias offline |
| PR #21 | `c07a17f765fb947551af99ebf67c6c133af73334` | [49204701470](https://github.com/takatakca/cubafoodca/actions/runs/49204701470) | [49204701352](https://github.com/takatakca/cubafoodca/actions/runs/49204701352) | 2 SUCCESS; tests synthétiques |
| PR #23 | `0c31c65e54638ddac0b365a75ad1cf326f0fc3c3` | [49231965668](https://github.com/takatakca/cubafoodca/actions/runs/49231965668) | [49231965729](https://github.com/takatakca/cubafoodca/actions/runs/49231965729) | 2 SUCCESS |
| PR #25 | `15ad1e974776682025a372b5089abc46a1e212b1` | [49273070677](https://github.com/takatakca/cubafoodca/actions/runs/49273070677) | [49273070715](https://github.com/takatakca/cubafoodca/actions/runs/49273070715) | 2 SUCCESS |
| PR #26 | `edb9ae039af86750b419a95dc3de9bca1d9b8dfc` | [49273641108](https://github.com/takatakca/cubafoodca/actions/runs/49273641108) | [49273641216](https://github.com/takatakca/cubafoodca/actions/runs/49273641216) | 2 SUCCESS |
| PR #27 | `bb00a4bbb7b8fddaa74e4d48450ac1132578bbaa` | [49273984537](https://github.com/takatakca/cubafoodca/actions/runs/49273984537) | [49273984439](https://github.com/takatakca/cubafoodca/actions/runs/49273984439) | 2 SUCCESS |
| PR #28 | `d7bfa1be119724ae6828b84c5e91f01a213192f4` | [49276257995](https://github.com/takatakca/cubafoodca/actions/runs/49276257995) | [49276257913](https://github.com/takatakca/cubafoodca/actions/runs/49276257913) | 2 SUCCESS |
| PR #29 | `33493eeda8a18e67adc1d093fd60bad6dcc06f02` | [49281121990](https://github.com/takatakca/cubafoodca/actions/runs/49281121990) | [49281121741](https://github.com/takatakca/cubafoodca/actions/runs/49281121741) | 2 SUCCESS |
| PR #30 | `17f32878b8654ca63b99a9309cbcd5b0cc5e6d3c` | [49300020333](https://github.com/takatakca/cubafoodca/actions/runs/49300020333) | [49300020297](https://github.com/takatakca/cubafoodca/actions/runs/49300020297) | 2 SUCCESS; test détaillé 17/17 étapes |

Historique main seulement : SHA `028cdce1a4874e24e93baca764ba188f346e3435`, CI [38951431302](https://github.com/takatakca/cubafoodca/actions/runs/38951431302), Sitemap [38951431292](https://github.com/takatakca/cubafoodca/actions/runs/38951431292), déploiement MochaHost [38951431325](https://github.com/takatakca/cubafoodca/actions/runs/38951431325) tous SUCCESS le 16 octobre 2026. Le job a installé, construit, transféré, activé et vérifié le release/Passenger, routes et médias à cette date; il n'authentifie pas l'état courant.

### 3) Preuve publique et routes — run existant, logs seulement
Run [49018774221](https://github.com/takatakca/cubafoodca/actions/runs/49018774221), HEAD #19 `d8516d7b...`, logs du 14 décembre vers 13:22–13:23 UTC; aucun nouveau workflow/sonde déclenché pendant cette passe.
- `public-health`, job `151675727880` : les deux hôtes `cubafood.ca` et `www.cubafood.ca` ont répondu HTTP 200, `ok:true`, `service:cubafood-web`, mais `release_sha:null` sur chacun; vérification SHA attendue en échec.
- `public-pages`, job `151675727065` : **56 constats sur 29 pages**; le log donne, pour les routes énumérées, deux landmarks `<main>` au lieu d'un et aucune canonical exacte. Exemple du log : `Expected exactly one main landmark at /participate (found 2); Canonical at /participate: Expected exactly one canonical link`.
- `public-media`, job `151675727893` : **0/10**. Les cinq MP4 `field-1.mp4`…`field-5.mp4` et les cinq posters JPG `field-1-poster.jpg`…`field-5-poster.jpg` sont tous relevés en HTTP 404 ou URL/MIME incorrect.
- `public-source`, job `151675731141` : SUCCESS pour l'empreinte des assets client; cela n'atteste pas le SHA du serveur.
- Aucune preuve que le domaine renvoie HTTP 503. Depuis cette session, lecteur Web inaccessible et DNS du runtime : `Could not resolve host: cubafood.ca` (HTTP `000`), donc aucune réponse HTTP directe ici. Ne pas conclure à une panne générale ni prétendre à une nouvelle lecture LIVE.

Le sitemap source contient 29 URL réelles. Le générateur prend les routes statiques et seulement les billets `PUBLISHED`, déduplique, exige le billet Matanzas et n'invente pas de `lastmod` ni des URL linguistiques alternatives. `robots.txt` autorise les crawlers et référence `https://cubafood.ca/sitemap.xml`. La même URL sert le sélecteur de langue FR/EN/ES. L'acceptation publique canonicals/landmarks échoue néanmoins dans le run ci-dessus. Search Console n'a pas été vérifiée, faute d'accès autorisé propriétaire.

### 4) Sécurité et dépendances
- Issue [#14](https://github.com/takatakca/cubafoodca/issues/14) est CLOSED (2026-11-29), mais son corps décrit toujours les limites : formulaires connectés au client Supabase publiable, INSERT `anon` et `authenticated` avec `WITH CHECK (true)`, absence de SELECT public; ceci protège la lecture, pas le spam. Politique FR/EN/ES, responsable du traitement, finalités, rétention/suppression/transferts, distinction inscription/marketing, trusted-edge, anti-bot/rate limits, migration RLS/grants et test staging authentique non prouvés comme terminés. Une fermeture d'issue n'est pas une approbation juridique ni une preuve d'exploitation sécurisée.
- Issue maître [takatak-v1#161](https://github.com/takatakca/takatak-v1/issues/161) est CLOSED (2026-11-29), mais le contrat demande encore une identité/service credential `cubafood`, tenant/entitlement, lien identité vérifié, événements idempotents, audit/replay et tests staging. L'API existante est limitée à `1lv`; ne pas réutiliser cette identité ni inventer une route.
- PR #21 est un gate fail-closed et tests hors ligne/synthétiques uniquement; pas de preuve que l'edge réel retire les headers clients, qu'il soit le seul ingress, ou que les INSERT directs soient bloqués en staging.
- `.env.example` ne présente que des noms/valeurs vides; `SUPABASE_SERVICE_ROLE_KEY` est explicitement server-only et ne doit jamais être préfixé `VITE_`. Aucun secret n'a été lu ni divulgué; aucun audit complet de fuite de secrets n'est revendiqué.
- Aucun compte, donnée participant, DB, SMTP ni formulaire n'a été manipulé.

### 5) Accessibilité, médias et performance
- Code `main` de `src/components/site/editorial.tsx` : `EditorialHero` utilise `autoPlay`, `muted`, `loop`, `playsInline`, `preload="metadata"` sans commande visible de pause ni garde `prefers-reduced-motion` dans ce composant.
- Code `main` de `src/components/site/media.tsx` : `VideoPlayer` passe à l'état `started` avant `play()`; le rejet de promesse n'est pas traité explicitement dans ce composant. `BackgroundVideo` utilise autoplay/loop.
- PR #25 propose le respect de reduced-motion; #26 le contrôle manuel play/pause; #28 capte le rejet de `play()` dans VideoPlayer/MediaStage; #29 ajoute feedback de statut localisé et état pending à l'hero; toutes restent OPEN/DRAFT, non live. #27 propose `decoding="async"` pour images lazy et reste OPEN/DRAFT. Ne pas déclarer ces corrections publiées.
- Aucun rapport Lighthouse, CrUX/Core Web Vitals, mesure de chargement vidéo ou test navigateur live actuel n'a été récupéré. Performance terrain non certifiée.

### 6) Déploiement, origine et permissions
- Le workflow de déploiement sur `main` contient `push: branches: [main]` et `workflow_dispatch`; un push main peut donc lancer le déploiement MochaHost. Cette branche documentaire n'est pas main et le présent changement est de documentation seulement.
- La branche de candidate PR #19 retire le déclencheur push-main et conserve `workflow_dispatch` seulement pour MochaHost, en commentaire la décrivant comme chemin secondaire jusqu'à décision de cutover. PR #19 et #30 sont brouillons/empilées; aucun dispatch ou déploiement n'a été fait.
- Les notes antérieures mentionnent Coolify/Contabo et l'app `azuneijc8tgcpodlva3ps0vd`; aucun accès opérateur Coolify, capture de config, repo/ref, build SHA, rollback ou volume média n'a été obtenu dans cette passe. Ce contexte reste rapporté par les notes, pas nouvellement constaté.
- **Coolify 503 : non observé dans cette session; aucun statut HTTP de Coolify disponible à citer.** Connexion opérateur indisponible; parked, poursuite par les preuves GitHub.
- Google Drive : découverte de session `DISABLED_BY_ADMIN` / `NOT_AVAILABLE`, `installed=false`; deux recherches Library n'ont retourné aucune note Cuba Food. Les deux journaux canoniques sont connus des anciennes relèves, mais aucun accès de lecture/écriture Drive ni read-back n'a été possible ici. **Pas de synchronisation Drive revendiquée.**
- Aucun changement de DNS, code applicatif, service, Coolify, secret, base, formulaire, production, merge ou déploiement.

### 7) Décision et file d'attente — aucun arbitraire
1. **P0 — owner #22 :** choix explicite A (initiative agricole Canada–Cuba à Matanzas) ou B (restaurant montréalais distinct). Jusqu'à réponse : ne pas ajouter menu, prix, panier, checkout, paiement, pickup/livraison, ni reprendre des données du listing homonyme. Si B, domaine canonique, dépôt, identité légale et données menu autorisées séparés.
2. **P0 — opérateur :** fournir une lecture seule autorisée de l'origine réellement servie, de l'app Coolify/Contabo ou MochaHost pertinente, dépôt/ref, build SHA, déclencheur unique, image/chemin rollback et volume des médias. Pas de DNS ou restart.
3. **P0 — originaux de terrain :** fournir 5 MP4 + 5 JPG authentiques avec provenance, dates, droits/crédits/consentements; exécuter le vérificateur PR #20 sur un dossier staging et obtenir 10/10 hashes avant et après build. Aucun substitut ni média synthétique.
4. **P0 — release #19 :** décision propriétaire distincte de fusion, puis autorisation distincte du déploiement; vérifier retour arrière, chaîne source/origine. Après publication autorisée : nouveau run public 4/4, SHA exact sur apex/www, 29 pages canonical + un main, 10/10 médias HTTP/MIME/SHA, liens/404 et vidéos clavier/mobile.
5. **P0 — service/inscription #17/#21 :** approbation légale FR/EN/ES, consentement distinct, responsable/retention/erase, edge anti-abus, RLS/grants et environnement PostgreSQL/SMTP staging réel avec rollback; tests non-PII; contrat TAKATAK réel. Pas d'activation live.
6. **P1 — médias UX :** réconcilier #28/#29 sur les fichiers communs; revue owner puis test navigateur clavier/mobile/reduced motion et playback error/retry avant éventuelle fusion.
7. **P1 — SEO/perf :** après release autorisée, valider les canonical/landmark sur 29 URLs, robots/sitemap/404, outils Search Console propriétaire et mesures Lighthouse/Core Web Vitals; aucun accès Search Console/perf actuel.
8. **P2 — contenu :** n'ajouter superficie, approbations, partenaires, résultats, récoltes ou indicateurs qu'avec preuves authentiques datées.

### 8) État final de cette reprise
- Notes GitHub : cette relève est consignée uniquement sur `taktak/cubafood-handoff-20261213`, branche documentaire existante; pas de commit sur main, pas de nouveau commentaire PR et pas de nouvelle PR.
- Drive : indisponible administrativement dans cette session; non synchronisé.
- Production/Coolify : aucune mutation.
- Projet : **NON FINALIZED**; les actions restantes sont soumises à décisions et preuves d'opérateur/propriétaire.

---

## 14 décembre 2026, 00 h 42 HNE — synchronisation de continuité, NO-GO LIVE

### État confirmé par lecture GitHub

- Dépôt : `takatakca/cubafoodca`; `main` reste `028cdce1a4874e24e93baca764ba188f346e3435`.
- PR #17 à #21 : OPEN / DRAFT / non fusionnées. #20 reste empilée sur #19; #21 reste empilée sur #17. Aucun rebase, merge ou changement de code.
- Contrôles exacts sur les têtes actuelles, événement `pull_request` : PR #17 — CI `48720287324`, verrou service `48720287449`, sitemap `48720287438`; PR #18 — CI `48673113101`, sitemap `48673113166`; PR #19 — CI `49018780518`, sitemap `49018780525`; PR #20 — CI `49201585729`, sitemap `49201585718`; PR #21 — CI `49204701470`, sitemap `49204701352`. Total : 11/11 SUCCESS sur candidats uniquement.
- Les exécutions `push` de `main` — CI `38951431302`, sitemap `38951431292`, déploiement MochaHost `38951431325` — sont historiques (16 octobre 2026); elles ne prouvent pas la version LIVE actuelle.
- Preuve publique `49018774221` : 1/4 seulement. `public-source` SUCCESS historique; `public-health`, `public-pages` et `public-media` FAILURE. Dernière mesure documentée (13 décembre 2026, 21 h 49 HNE) : apex et www HTTP 200 avec `release_sha:null`, 56 constats sur 29 pages, médias authentiques 0/10. Les empreintes des fichiers client ne prouvent pas le SHA du serveur.
- Aucune campagne GET nouvelle n'a été lancée : aucun changement de production n'est attesté et les relèves précédentes interdisent de répéter les sondes sans changement. Les ouvertures web directes et le connecteur Browser n'ont pas fourni d'accès exploitable; ne pas interpréter cela comme un HTTP 503.

### Bloqueurs inchangés

1. Issue [#22](https://github.com/takatakca/cubafoodca/issues/22) OPEN, sans décision propriétaire A/B. Le code actuel décrit une initiative agricole Canada–Cuba à Matanzas; cette cohérence technique ne remplace pas la décision explicite du propriétaire. Aucun menu, prix, panier, checkout, paiement, pickup/livraison ou promesse de commande à ajouter.
2. Dix médias originaux attendus (cinq MP4 et cinq JPG) : 0/10 authentifiés dans les preuves disponibles. Provenance, droits, crédits, dates et consentements restent à fournir. Après remise autorisée, PR #20 doit prouver 10/10 SHA-256 avant et après build.
3. Origine de production non établie : `docs/DEPLOYMENT.md` documente MochaHost; les relèves identifient aussi Coolify/Contabo, app `azuneijc8tgcpodlva3ps0vd`. Aucun accès opérateur read-only à la bonne application; repo/ref, SHA de build, déclencheur unique, image de rollback et volume média restent non vérifiés. Aucun changement DNS.
4. Autorisations distinctes requises pour fusionner PR #19 puis déployer. Après publication autorisée seulement : campagne fraîche 4/4, SHA exact sur apex et www, 29 pages avec canonical conforme et un seul landmark main, 10/10 médias HTTP/MIME/SHA, puis lecture/seek/accessibilité des cinq vidéos.
5. PR #17/#21 restent séparées : staging PostgreSQL/SMTP réel autorisé, textes légaux et consentements FR/EN/ES approuvés, trusted-edge/direct-origin, RLS/grants et contrat TAKATAK #161 vérifiés. Les tests CI synthétiques ne remplacent pas ces preuves.

### Travail de continuité et notes synchronisées

Vérification read-only des PR, des workflows exact-SHA, des jobs publics et des exécutions historiques de main. La relève conjointe du 14 décembre, 00 h 39 HNE est déjà enregistrée dans [la discussion de PR #19](https://github.com/takatakca/cubafoodca/pull/19#issuecomment-7688881818) et relue dans les deux journaux Google Drive existants (« Suivi de finalisation et blocages » et « Origine publique et médias »); ne pas créer de commentaire ni de document en double. Aucun nouveau lot applicatif ni aucune mutation de production.

Aucun merge, déploiement, DNS, migration, SQL distant, POST de formulaire, secret, courriel, envoi externe, achat, paiement, reset ou déconnexion. inntime.ca et Délices d’Aden restent hors périmètre.

**Verdict : NON TERMINÉ / NO-GO 100 % LIVE.**

## 11 décembre 2026, 00 h 21 HNE — reprise de preuve LIVE sans action production

### Avant le contrôle

Relu dans GitHub : AGENTS.md, WORKLOG.md, PROJECT_STATUS.md, TASK_QUEUE.md, la présente relève, docs/DEPLOYMENT.md et docs/DECISION_HEBERGEUR.md. Relu dans Drive : « CUBAFOOD — Suivi de finalisation et blocages — 2026-12-08 » et « CUBAFOOD — Origine publique et médias (preuves) — 2026-12-10 ». Dernier état documenté : quatre validations code/CI du commit documentaire `c843cc9bb87d60b178b9891cef11582f968b1fe4` toutes SUCCESS (CI 48686135554, sitemap 48686135540, lockfile PR 48686135531, lockfile push 48686129881), public 48686129841 à 20 h 00 HNE : 1/4 job SUCCESS, santé release_sha null apex/www, 29 pages GET mais 28 canoniques + balises main défaillantes, médias 0/10.

### Contrôle d'exploitation non destructif, préparé pour le propriétaire

**Seule origine actuellement documentée** : Contabo/Coolify `209.145.49.63`, application `azuneijc8tgcpodlva3ps0vd` (« CUBAFOOD »). Cette indication des journaux ne démontre pas à elle seule l'accès à la console. L'origine secondaire MochaHost n'est pas une cible de bascule DNS approuvée. Sans capture/configuration Coolify confirmée par Matt : **STOP** avant fusion, build public, changement de branche, relance de service, restauration d'originaux, DNS ou déploiement. Ne jamais tenter de reset.

Demander à Matt : (1) capturer sans secrets le dépôt, la branche `main`, le build actuel, la provenance de SHA et un rollback accessible sur l'application Coolify correcte ; (2) confirmer un chemin autorisé vers les dix binaires authentiques correspondant à `deploy/cubafood-media.sha256` et leur disponibilité pour le builder/volume Contabo ; (3) donner une **autorisation expresse de fusion + déploiement pour PR #19 seule**. PR #17 reste distincte, non déployable avant staging PostgreSQL/SMTP réel, cadre FR/EN/ES approuvé, anti-abus trusted-edge, API TAKATAK #161 et contrôles de droits. Les issues #14/#161 closes administrativement ne prouvent pas leur conformité.

**Plan d'acceptation après une publication *autorisée*, non exécuté :** conserver l'identifiant de commit/rollback, exiger `/healthz.release_sha` strictement égal au SHA effectivement construit sur apex et www ; exiger 29 URLs canoniques uniques conformes et un seul `main` par page ; exiger 10/10 médias HTTP 200, MIME attendu et SHA-256 identique au manifeste ; lire les quatre jobs indépendants `public-health`, `public-pages`, `public-media`, `public-source` tous SUCCESS. Un HTTP 200 seul, un SHA de source supposé ou une CI verte sur PR ne suffit pas.

### Séparation des workflows

`.github/workflows/public-live-proof.yml` sur cette branche se déclenche au push et ne contient que les quatre jobs GET/fingerprint publics avec `permissions: contents: read`. `.github/workflows/deploy-mochahost.yml` sur cette branche est déclenché par push **main** ou déclenchement manuel : une modification de **cette branche brouillon seulement** n'autorise ni ne lance son déploiement. Toute nouvelle preuve doit dater chaque job, et ne pas présenter un run antérieur comme une mesure fraîche.

**Travail de cette passe :** mise à jour documentaire seulement, pour déclencher automatiquement une nouvelle preuve publique quatre-jobs en lecture seule sur la branche PR #17. Consigner le SHA et les conclusions finales après exécution dans la discussion GitHub de PR #17 et les deux documents Drive. Aucune modification du code applicatif, de main, de l'infrastructure, des secrets, des données, des formulaires, ou d'un service. Aucun achat, paiement, reset, courriel ni envoi externe. Statut global : NON TERMINÉ tant que les contrôles LIVE et les autres portes restent ouverts.

## 10 décembre 2026 — Reprise complémentaire écran 10, preuve publique 19 h 49 HNE — AUDIT FINI / LIVE BLOQUÉ

Notes sources relues : AGENTS, WORKLOG, AGENT_HANDOFF, PROJECT_STATUS, TASK_QUEUE, PR #17/#18/#19 et deux journaux CUBAFOOD dans Drive. Première tête du code PR17 vérifiée : `96b8010597562e78e5baf0ef414349b0927dfc37`, CI `48684864610`, sitemap `48684864648`, lockfile PR `48684864481`, lockfile push `48684858718` : tous SUCCESS. Les commits documentaires postérieurs doivent passer leur propre CI ; ne pas leur attribuer ces résultats.

Preuve GitHub Actions **lue directement** : `48684858794` (jobs 00:49 UTC 11 déc.) : `public-source` SUCCESS, clients publics source de main `028cdce1a4874e24e93baca764ba188f346e3435` ; `public-health` FAILURE, apex et www HTTP 200 mais `release_sha: null` ; `public-pages` FAILURE, 29 pages et 3 formulaires GET OK, article inexistant 404, 1 258 liens internes, 28 pages sans canonical correct et avec plus d'un `main` ; `public-media` FAILURE, 0/10 originaux en 404. Aucun POST ni formulaire public soumis. Accès web direct et contexte navigateur non disponibles dans cette reprise ; ce sont les logs CI réels, pas une inspection directe ajoutée.

PR19 `da584fb1` (brouillon distinct de PR17) a CI `48683374838` et sitemap `48683374784` SUCCESS ; son workflow `deploy-mochahost.yml` est `workflow_dispatch` seulement. Public Contabo/Coolify vps2 `209.145.49.63`, application `azuneijc8tgcpodlva3ps0vd`. Les dix originaux sont attestés par SHA-256 sur MochaHost ; l'artéfact `cubafood-media-manifest` du run `48657703659` ne contient que le manifeste 815 octets, pas les dix binaires : pas de restauration possible depuis ce ZIP seul. Garder Contabo, pas de bascule DNS.

**Ordre de déblocage propriétaire, non exécuté** : (1) vérifier l'app Coolify réelle, la branche main et un rollback testable ; (2) monter les 10 originaux hashés dans le build/volume public et fournir le SHA source de compilation si requis ; (3) autoriser expressément la fusion et le déploiement de **PR19 uniquement** ; (4) exiger 4/4 jobs publics SUCCESS, release_sha exact, 29 canonicals, 10/10 médias MIME+SHA ; (5) séparément maintenir PR17 brouillon jusqu'aux tests réels sur PostgreSQL/SMTP staging isolé, politique/consentements FR/EN/ES approuvés, protection anti-abus trusted-edge et contrat TAKATAK #161. Issues #14/#161 administrativement fermées ne prouvent ni sécurité ni intégration. Prévoir la réconciliation des fichiers communs à PR19/PR17 après le hotfix.

Aucun déploiement, fusion, paiement, achat, email, SQL, envoi SMTP ou modification des secrets/infrastructure. Courriel « TERMINÉ — Cuba Food » **NON ENVOYÉ** car produit non certifié 100 %.

# CUBAFOOD.CA — Agent handoff

## 10 décembre 2026, reprise écran 10, vers 19 h 55 HNE — Correctif récupéré, LIVE non certifié

Notes relues dans GitHub et Drive : AGENTS, WORKLOG, HANDOFF, PROJECT_STATUS, TASK_QUEUE, PR #17/#18/#19, « Suivi de finalisation » et « Origine publique et médias » et registre d'hébergement. Le patch préservé de 15 fichiers est appliqué à ses blobs exacts sur PR17 `82f22288`, en un seul commit candidat, sans toucher main ni l'origine publique. Ne pas le dupliquer.

Dernière preuve publique effectivement lue : Actions `48683366793`, vers 00:40 UTC le 11 décembre. `public-source` SUCCESS (client de main `028cdce1`), `public-health` FAIL (HTTP 200, release_sha null), `public-pages` FAIL (canonical unique absent), `public-media` FAIL (10 fichiers HTTP 404, 0/10). Web direct inaccessible dans cette session. PR19 `da584fb1`: CI `48683374838` SUCCESS, sitemap `48683374784` SUCCESS, toujours brouillon. PR18 distincte et non fusionnée.

Origine publique Contabo/Coolify vps2 `209.145.49.63`, projet CUBAFOOD, app `azuneijc8tgcpodlva3ps0vd` sur repo/main. MochaHost conserve les 10 originaux vérifiés mais ne sert pas l'origine actuelle. Ne pas basculer DNS. Aucun achat, paiement, courriel, secret, migration, changement DNS, déploiement, activation d'intake ni fusion.

Après le commit : relever les nouvelles Actions de même SHA sur PR17 (CI, sitemap, lockfile), corriger tout échec. Geste propriétaire toujours requis pour le hotfix public PR19 : rollback Coolify, accès contrôlé aux 10 médias, SHA build (SOURCE_COMMIT au besoin), puis autorisation expresse de fusion et déploiement de la PR19 seule. Exiger santé SHA égale au déploiement, 29 canonicals corrects, 10/10 médias hashés et public-source. Pour PR17 : tests PostgreSQL/SMTP réels en staging isolé, revue juridique et consentements FR/EN/ES, protections anti-abus trusted-edge (#14), contrat TAKATAK #161. Sans ces preuves : NON TERMINÉ ; courriel « TERMINÉ — Cuba Food » NON ENVOYÉ.

## 10 décembre 2026, 18 h 55 HNE — Médias, consentement et reprises d’inscription

Le contrôle du 10 décembre à 18 h 50 a obtenu HTTP 200 sans SHA sur [le domaine principal](https://cubafood.ca/healthz) et [www](https://www.cubafood.ca/healthz). Les dix fichiers du manifeste ont chacun renvoyé 404 sur les deux domaines. Le domaine principal a répondu sur les 29 pages du plan, dont trois formulaires. Les 1 258 liens internes relevés dans le HTML désignent des chemins connus. Seul l’accueil déclare un lien canonique, relatif, et 28 pages ont deux balises main. Aucun formulaire soumis.

### Préparer les dix originaux sans dépendre des URL publiques

Dans une copie de construction isolée, fournir un dossier dédié aux cinq films et cinq affiches déjà validés, monté avant la compilation. Exécuter `bun install --frozen-lockfile` puis `bash scripts/build-field-release.sh` avec `CUBAFOOD_MEDIA_DIR` désignant ce dossier et `SOURCE_COMMIT` ou `VITE_CUBAFOOD_RELEASE_SHA` égal au commit effectivement extrait. Le script n’active aucun serveur. Il vérifie les noms, les fichiers ordinaires et les empreintes de [la liste du projet](../deploy/cubafood-media.sha256), prépare une copie dans public/media/cubafood et contrôle ensuite la sortie de Nitro. Si un dossier de destination incomplet existe déjà, repartir d’un espace de construction neuf. Ne pas forcer la disponibilité des médias. Les tests utilisent des octets synthétiques. Les dix originaux restent à monter et à vérifier sur l’hôte choisi. La récupération manuelle sans accès à l’hôte dépend encore des URL publiques.

### Inscriptions

Une tentative dans un même formulaire conserve une valeur aléatoire en mémoire. Le serveur la combine avec les champs normalisés et le consentement pour déterminer la clé de l’inscription. Si la réponse HTTP est perdue, la répétition de la même demande ne crée aucune nouvelle ligne de consentement ni confirmation. Une modification des réponses ou de la langue peut créer une nouvelle demande. Un rechargement complet ouvre une nouvelle tentative. L’unicité par adresse de l’infolettre reste en place. Changer de langue oblige à confirmer le texte affiché dans cette langue, sans effacer les autres réponses. Les tests PostgreSQL utilisent uniquement une base jetable et un transport simulé.

### Suite

Conserver les changements de version et de retour arrière de 82f22288. Consulter les résultats sur la [PR nº 17](https://github.com/takatakca/cubafoodca/pull/17). Vérifier la ressource et le déclencheur de production avant toute fusion. Ne pas activer les inscriptions candidates avant validation des droits, de la limitation des abus, de la politique et du consentement en préproduction autorisée. Le contrat de connexion TAKATAK reste à valider. Aucun changement DNS, déploiement, envoi ou paiement.

## 10 décembre 2026, 18 h 46 HNE — Version, médias et retour arrière

En production, les deux noms de domaine répondent 200 sans identifiant de version. Les 29 pages, les trois formulaires et les 1 258 liens internes ont été contrôlés en lecture seule. Les dix fichiers sont en 404. Sur 28 pages, le lien canonique est absent ou incorrect et plusieurs zones principales sont présentes. Le [contrôle public précédent](https://github.com/takatakca/cubafoodca/actions/runs/48673906727) échoue. La version de main reste 028cdce1. Voir la conversation de la PR nº 17 pour les résultats du nouveau commit.

La branche de travail nº 17 réunit désormais la logique de version de la [nº 18](https://github.com/takatakca/cubafoodca/commit/b80bf7f3b2dc5eaff42046cb35c43bdc407da8b6) et la détection des médias. La nº 18 reste isolée. Ne pas réappliquer ces fichiers. Avec SOURCE_COMMIT seul, Nitro a rendu le SHA de test malgré des valeurs différentes au démarrage. Le contrôle local des 29 pages, de leurs variantes et de deux 404 a réussi. Le contrôle public vérifie les deux domaines, les pages, les médias et les fichiers client de main séparément. Les ajouts parallèles de la nº 17 sont conservés. À défaut de variables, le dépôt local à la racine du projet doit être propre pour fournir le SHA. Toute divergence entre les identifiants fournis et ce dépôt arrête la compilation. Le retour arrière proposé pour MochaHost exige la tentative active et son prédécesseur enregistré. La version précédemment servie doit aussi être confirmée par HTTP.

Les deux lecteurs de configuration rejettent les paramètres TLS contradictoires. Sur PostgreSQL 16.16 jetable, les cinq catégories, la séparation des rôles, les refus 451 et 550, la réponse ambiguë, la concurrence et la perte de l’accusé ont été testés avec transport simulé. Aucun envoi. Le socket Unix local étant indisponible, cet essai a utilisé la boucle locale isolée avec authentification temporaire. En CI, le script utilise le socket privé.

Prochaine étape. Confirmer le choix d’hôte et consulter la seule fiche Cuba Food autorisée. Contrôler le dépôt, la branche, le commit, les déclencheurs, la construction et la procédure de retour arrière. Le registre cite Coolify, tandis que main lance MochaHost. Avant de publier, résoudre cette divergence et fournir les dix originaux du manifeste. Maintenir les formulaires actuels jusqu’aux validations séparées de la préproduction, des consentements, des protections contre les abus et des accès. Conserver les limites de [#14](https://github.com/takatakca/cubafoodca/issues/14) et de [#161](https://github.com/takatakca/takatak-v1/issues/161). Aucun déploiement ni changement d’infrastructure.

## 10 décembre 2026, 18 h 35 HNE — Confirmation, accès et clavier

L’inventaire central d’hébergement du 4 novembre, mis à jour le 10 décembre, situe Cuba Food sur Coolify vps2 avec déploiement de main. Le dépôt conserve aussi une publication MochaHost. Vérifier directement la ressource Cuba Food avant toute fusion. Sur le site, la version est nulle, les dix médias sont en 404 et 28 pages sur 29 échouent au contrôle des URL canoniques. Les trois formulaires sont visibles. Aucune soumission.

La [PR nº 18](https://github.com/takatakca/cubafoodca/pull/18) garde la correction de version séparée des inscriptions. [Compilation et tests réussis](https://github.com/takatakca/cubafoodca/actions/runs/48673113101) pour b80bf7f3. Les réglages Vite des deux branches devront conserver le contrôle des médias de la nº 17 et l’identification de la nº 18 lors de leur intégration.

La PR nº 17 place chaque confirmation dans un état non repris automatiquement avant l’appel au transport. En cas de réponse perdue ou d’échec SQL après acceptation, rapprocher l’identifiant de l’événement des journaux autorisés avant toute décision. Un arrêt juste avant l’appel peut laisser une confirmation non envoyée. Les cinq catégories ont des droits directs hérités des migrations initiales pour anon et authenticated. Le script de restriction est une proposition séparée pour les essais isolés. Ne jamais l’appliquer aux formulaires actuels.

Les groupes de choix Canada, Cuba et bénévolat ont chacun une légende et des boutons distincts. La vérification du clavier sur mobile couvre Tab et Espace, sans soumission. Revoir la CI sur le nouveau commit, puis tester en préproduction autorisée les permissions effectives, les consentements, la prévention des abus, le traitement des réponses ambiguës et le retour arrière. Aucune activation, migration distante ni transmission de courriel.

## 2026-12-10 18 h 08 HNE — Inscriptions et confirmations

La [CI de la révision 539939fd](https://github.com/takatakca/cubafoodca/actions/runs/48667400108) a validé le rendu Nitro, Chrome, TypeScript et la compilation. Le [bilan public](https://github.com/takatakca/cubafoodca/pull/17#issuecomment-7603456584) reste inchangé.

L’ancien parcours candidat écrivait les consentements sans droit d’insertion correspondant, puis tentait un envoi SMTP direct. L’inscription, les deux décisions et l’éventuelle confirmation sont maintenant enregistrées dans une transaction unique. Une adresse déjà inscrite reçoit la même réponse générique. L’application web n’a besoin d’aucun identifiant SMTP. Le traitement de la file utilise un rôle séparé, sans planification ni envoi automatique activé. Un arrêt après acceptation SMTP et avant mise à jour SQL peut entraîner une nouvelle tentative avec le même identifiant de message.

Le test `bun scripts/test-intake-local.ts` crée uniquement une base PostgreSQL jetable avec un socket privé et simule les réponses du transport. En local, PostgreSQL 16.16 en mode autonome a vérifié l’écriture des consentements, le passage au rôle de traitement et le retrait du destinataire. Les 32 tests Bun ont réussi. Vérifier la CI complète de la dernière révision pour les cinq catégories, les refus et les reprises.

Aucun SQL appliqué sur un service distant. Les scripts de docs/staging restent des propositions. Sur une base isolée autorisée, revoir dans l’ordre la file, les consentements et les rôles. Vérifier aussi la révocation des accès directs historiques après validation du parcours de remplacement, les politiques RLS, le filtre anti-abus, les décisions de confidentialité et le transport sans envoi externe. Garder le nouveau point d’entrée désactivé jusque-là.

## 2026-12-10 17 h 55 HNE — Résultats des tests et visite du site public

Les deux expressions régulières du contrôle des balises canoniques avaient un échappement en trop. Le contrôle corrigé poursuit les 29 lectures avant de signaler les écarts. Les 27 tests Node et 31 tests Bun sont passés localement. Le plan du site est à jour. La compilation Nitro locale a été interrompue par SIGKILL. Lire le résultat de la CI de la dernière révision avant toute promotion.

Contrôle public par GET, sans soumission. Les 29 pages, robots.txt, le sitemap, les trois formulaires affichés et le véritable 404 du journal ont répondu comme prévu. Les 1 258 liens internes relevés dans le HTML couvrent les 29 destinations du plan du site. Sur 28 pages, il manque une balise canonique correcte et deux éléments main sont présents. Le serveur sert toujours une version non identifiée. Les dix fichiers de terrain renvoient 404. Refaire ces contrôles après remise en ligne des originaux et déploiement sur l’hôte confirmé.

## 2026-12-10 17 h 50 HNE — Participation, navigation et preuves publiques

- PR #17 en préparation. La [première révision](https://github.com/takatakca/cubafoodca/commit/476c100cadfb6590951fdbc4e348be73a4949035) préserve le texte des compétences indépendamment des rôles. Deux tests unitaires locaux réussis, sans soumission. Titres Cuba et navigation trilingues, menu clavier et focus, pas de connexion affichée sans adaptateur. Contrôles HTTP du rendu canonique et de l’identité du serveur publiés. Vérifier les Actions sur la dernière révision, les anciennes exécutions ont été annulées à la suite de mises à jour concurrentes.
- Pages vidéo et journal adaptées à la présence réelle des fichiers. Les pages sans film orientent vers la visite documentée, la carte et le suivi du projet. Les offres de soutien énergétique distinguent évaluation, matériel, installation et formation. Référence directe pour ce parcours, [SOLidarity with Cuban Farmers](https://www.theurbanfarmer.ca/solidarity), consultée le 10 décembre. Aucun montant, partenaire ou résultat de cette initiative attribué à Cuba Food.
- [Contrôle en lecture seule](https://github.com/takatakca/cubafoodca/actions/runs/48664941873) sur #19. Dix HTTP 404 sur dix fichiers. Trois fichiers clients identiques, quatre comparables après normalisation. Les améliorations du contrôle des fichiers de #19 sont intégrées à #17. Ne pas les appliquer deux fois.
- Le navigateur confirme `release_sha: null` sur https://cubafood.ca/healthz. Le déploiement automatique sur main cible MochaHost, tandis que le domaine est dirigé vers Contabo. Identifier la ressource active et la version suivie avec accès autorisé, confirmer l’hôte, y préparer les dix originaux et le SHA de construction, puis vérifier les 29 pages, les médias et le SHA servi. Les validations de préproduction, de confidentialité et d’identité restent distinctes. Aucun déploiement ni avis de fin.

## 2026-12-10 16:42 EST (ChatGPT) — finalisation autonome + blocage LIVE prouvé

- PR #17 candidate before this handoff: `3fc3eab6b8100ac574c59a8c5b01754ce471aff8`, draft/mergeable, base/main `028cdce1a4874e24e93baca764ba188f346e3435`.
- Same-head candidate evidence: CUBAFOOD CI `48654108571` SUCCESS; sitemap `48654108637` SUCCESS; service-lock `48654109083` and `48654098247` SUCCESS. CI log: Help mobile keyboard QA PASS, new Privacy browser QA PASS (required purpose consent FR/ES/EN + expected-vs-achieved transparency, no submissions), privacy/abuse 7/7, typecheck PASS, lint PASS.
- Current competitor recheck: Global Affairs Canada still lists CARE Canada “She Produces Too: Cuba Food Security” as Operational through 2027-03-02 in Perico/Jovellanos, Matanzas, with Expected results separated from Results achieved (currently N/A). No affiliation is claimed and CARE figures are not copied into CUBAFOOD.
- Applied autonomous improvement: `/transparency` now explicitly separates Expected outcomes from Verified achieved outcomes in FR/EN/ES; local Chrome gate covers this and purpose-consent UI without POST.
- Fresh public proof `48654098252` at 21:41:05 UTC: HTTP 200, `ok=true`, `service=cubafood-web`, `release_sha=null` => production remains **UNCERTIFIED**.
- Fresh read-only origin inspection: rerun of `48450705915`, job `149538002313` SUCCESS. apex/www resolve `209.145.49.63`; configured production host resolves `209.42.24.124`. Direct HTTPS to configured origin with SNI/Host `cubafood.ca` fails certificate hostname validation and returns HTTP 000/no health JSON. SSH inspection: active marker `028cdce1a4874e24e93baca764ba188f346e3435`, Nitro entry + cPanel startup file present, no filesystem Passenger directives, no active-release Node process visible, passenger-status unavailable, compiled health handler still contains unresolved `VITE_CUBAFOOD_RELEASE_SHA`.
- Therefore a merge/deploy cannot truthfully produce a verified public release without choosing/repairing the actual public origin/routing. Do not change DNS blindly and do not deploy to the configured MochaHost endpoint as though it currently serves the public domain.
- Google Drive is intentionally bypassed per Matt order; no reconnect attempted and no task depends on it.
- No purchase, payment, Work/Codex, Coolify, SQL, SMTP, secret disclosure, merge, deployment or DNS mutation performed.
- Next real production action requires an authorized, working public origin: either make the configured origin serve `cubafood.ca` with valid TLS/application startup before deployment, or explicitly adapt deployment to the current public origin. After that, deploy an approved SHA and require public `/healthz.release_sha` to equal it before declaring LIVE.


**Updated:** 2026-10-16 · Repository: `takatakca/cubafoodca` · Branch: `main`.

## 2026-12-10 11:30 EST (Claude) — dégradation gracieuse des médias (PR #17)

- Code : `SafeVideo`/`SafeImage` + `src/lib/media-availability.ts` + scan au build ; voir `docs/MEDIA_FALLBACK.md`. Sans les 10 fichiers, plus aucune vidéo/image cassée ni bouton de lecture ; listes filtrées ; mosaïque omise.
- Vérifié localement : `bun test` 33/33 (11 nouveaux tests, dont garde contre `<video>`/`<img>` bruts, et mutation qui fait échouer 8 tests) ; build sans médias : 29 pages sitemap en 200 sans `<video>` ni `/media/cubafood/` ; contrôle positif avec fichiers factices : lecteurs rendus. Typecheck : seule erreur préexistante (`/watch`, route générée). Lint : 0 erreur.
- Direct (16:12 UTC) : DNS 209.145.49.63 ; `/healthz` release_sha=null ; 10 médias en 404 ; aucune réponse de Matt (courriel, GitHub, Drive). Rien déployé, DNS et hébergement inchangés, INTAKE_SERVER_ENABLED non activé, rien fusionné.
- Ne répare pas la panne en ligne : hébergeur/routage, 10 vrais fichiers, PostgreSQL staging + SMTP, approbation légale #14 restent à Matt.

## 2026-12-10 06:05 EST (Claude) — analyse concurrent + re-vérification

- Concurrent analysé : Cuba Paisa (Montréal), site et menu consultés en direct ; voir `docs/COMPETITOR-CUBA-PAISA-20261210.md`. Réserve : CUBAFOOD.CA est un site éditorial agricole Cuba–Canada, pas un restaurant ; comparaison limitée à la présence web et à l'engagement.
- Direct (11:05 UTC) : DNS = 209.145.49.63 ; `/healthz` release_sha=null ; 10 médias sur 10 en 404 ; smoke lecture seule PASS (29 pages, 3 formulaires, 404). `main` = 028cdce1 ; #18 brouillon non fusionnée ; PR #17 tête 6a249041 (CI, sitemap, lockfile en succès) ; rien déployé ; INTAKE_SERVER_ENABLED non activé.
- Aucune réponse de Matt (courriel, GitHub, Drive). PostgreSQL staging : aucun accès, 0 sur 5.
- Toujours bloqué côté Matt : hébergeur/routage et autorisation de maintenance, 10 médias, accès PostgreSQL staging + SMTP, approbation légale (ticket #14).

## 2026-12-10 02:20 EST (Claude) — re-vérification

- Direct (07:18 UTC) : DNS cubafood.ca et www = 209.145.49.63 ; `/healthz` release_sha=null ; 10 médias sur 10 en 404 ; smoke lecture seule PASS (29 pages, 3 formulaires, 404). `main` = 028cdce1 ; PR #18 brouillon, non fusionnée (71dd0ed5) ; rien déployé ; INTAKE_SERVER_ENABLED non activé.
- PR #17 tête 22526ea2 : validate, verify, sitemap, CI en succès ; « Public LIVE proof » en échec (attendu tant que le site en ligne n'est pas réparé).
- Aucune réponse de Matt (courriel, GitHub, Drive promohavana). PostgreSQL Coolify : aucun accès, 0 sur 5.
- Rien n'a changé. Reste bloqué côté Matt : hébergeur/routage et autorisation de maintenance, les 10 médias, accès PostgreSQL staging + SMTP, approbation légale (ticket #14).

## 2026-12-09 20:15 EST (Claude) — re-vérification

- Direct : DNS cubafood.ca et www = 209.145.49.63 ; `/healthz` release_sha=null ; 10 médias sur 10 en 404 ; smoke lecture seule PASS (29 pages, 3 formulaires, 404). `main` = 028cdce1 ; PR #18 ouverte, brouillon, non fusionnée ; rien déployé ; INTAKE_SERVER_ENABLED non activé.
- Aucune réponse de Matt (courriel, GitHub, Drive promohavana). PostgreSQL Coolify : aucun accès, 0 sur 5.
- Nouveau (autre agent, run 48434744186) : le serveur MochaHost configuré ne répond pas à la sonde HTTPS depuis le runner, n'a aucun processus Node, et son code compilé a encore `VITE_CUBAFOOD_RELEASE_SHA` non résolu. **Correction à ma recommandation du 8 décembre** : remettre le DNS vers MochaHost ne rétablirait pas à lui seul le site ni la preuve SHA ; il faut d'abord démarrer l'application et reconstruire avec la variable. Cause exacte du null sur Contabo : inconnue.
- Toujours bloqué, côté Matt : acheminement/hébergeur, 10 médias (ou leur emplacement), accès staging PostgreSQL + SMTP, approbation légale #14.

## 2026-12-09 16:45 EST (Claude) — re-vérification, rien n'a changé depuis 13 h 30

- Direct : DNS cubafood.ca et www = 209.145.49.63 ; `/healthz` release_sha=null ; 10 médias sur 10 en 404 ; smoke PASS (29 pages, 3 formulaires, 404).
- GitHub : `main` = 028cdce1 ; PR #18 ouverte, brouillon, non fusionnée ; INTAKE_SERVER_ENABLED non activé (rien déployé). PR #17 à fc5274ba : validate, verify, sitemap réussis ; Public LIVE proof en échec (attendu).
- Aucune réponse de Matt depuis 13 h 30 (courriel, GitHub, Drive promohavana). PostgreSQL Coolify : toujours aucun accès, 0 sur 5.
- Aucune réparation ne peut avancer sans Matt : 1) choisir l'hébergeur (recommandation : MochaHost, après contrôle cPanel) ; 2) fournir les 10 médias ou dire où ils sont ; 3) accès staging PostgreSQL + SMTP, puis approbation légale #14.

## 2026-12-09 13:30 EST (Claude) — nouvelle vérification en direct

- **Inchangé** : DNS cubafood.ca et www = 209.145.49.63 ; `/healthz` release_sha=null ; 10 médias sur 10 en 404 ; smoke lecture seule PASS (29 pages, 3 formulaires, 404). `main` = 028cdce1 ; PR #18 non fusionnée.
- **Décision d'hébergeur** : aucune réponse de Matt trouvée (courriel, Drive compte promohavana, GitHub).
- **Sonde directe de MochaHost (209.42.24.127)** : invalide. Dans cet environnement le trafic passe par un relais qui présente son propre certificat ; la sonde ne prouve donc rien sur MochaHost. Seul cPanel ou une machine du propriétaire peut le confirmer.
- **PostgreSQL** : toujours 0 sur 5 sur Coolify (aucun accès). Seule preuve : base locale jetable du 2026-12-08.
- **Bloque encore sur Matt** : hébergeur, médias (fichiers à fournir), accès staging PostgreSQL, SMTP, approbation légale #14.

## 2026-12-08 (après-midi, Claude) — cause d'hébergement, médias, clés

- **Preuve publique** : `cubafood.ca` et `www` pointent vers `209.145.49.63` (Contabo). Le 2026-10-16 (run 38951431325) le même code répondait publiquement avec le SHA exact. `main` construit ici avec `VITE_CUBAFOOD_RELEASE_SHA` répond avec le SHA : l'accès `import.meta.env[...]` n'explique pas à lui seul le `null`. Inférence : le build servi n'est pas celui du déploiement MochaHost (ressemble à Coolify, non confirmé).
- **Médias** : les 10 fichiers `/media/cubafood/field-{1..5}` répondent 404 en ligne. Ils ne sont pas dans le dépôt ; le workflow les télécharge depuis la production, donc un déploiement depuis `main` échouerait à cette étape.
- **Parcours lecture seule** : smoke PASS (29 pages, 3 formulaires, 404) ; configuration Supabase présente dans le bundle ; aucune soumission.
- **PostgreSQL jetable local (16, TLS verify-full), pas le staging Coolify** : 5/5 tables avec `id uuid` clé primaire ; champs Zod tous présents ; `insertIntakeWithConfirmation` réussit 5/5, doublon infolettre ignoré, annulation si l'outbox refuse ; rôle applicatif sans lecture des données.
- **Défaut trouvé** : sans politiques RLS dédiées, ce rôle est refusé (`RETURNING id` exige aussi SELECT), même si `inspect-intake-keys.review.sql` affiche les privilèges à vrai. Candidat : `docs/staging/app-role-grants.review.sql` (non appliqué hors local).
- **Reste (propriétaire)** : choisir l'hébergeur (DNS vers MochaHost, ou Coolify avec `VITE_CUBAFOOD_RELEASE_SHA`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` et les 10 médias) ; accès au staging PostgreSQL Coolify ; SMTP ; approbation légale #14. Aucune fusion, aucun déploiement.

## Last verified production release

- Code SHA before this change: `e3f766012d1184b7945539001d750acebe741ccb`.
- Same-SHA **success**: [CI 38625132202](https://github.com/takatakca/cubafoodca/actions/runs/38625132202), [sitemap 38625132229](https://github.com/takatakca/cubafoodca/actions/runs/38625132229), [MochaHost deployment 38625132193](https://github.com/takatakca/cubafoodca/actions/runs/38625132193), [Chrome Browser QA rerun 38625309171](https://github.com/takatakca/cubafoodca/actions/runs/38625309171).
- Browser QA first run 38625158556 failed; rerun succeeded without a code change. Inspect logs before declaring any future intermittent run stable.
- Production QA tests language FR/EN/ES, navigation, mobile overflow, keyboard focus, unavailable localStorage and first form-step validation, without submitting personal data.

## Task completed this session

- Verified current HEAD and the exact workflow evidence. Improved `scripts/browser-qa.mjs` to **fail**, not silently succeed, if `/healthz` identifies a different SHA than the triggered workflow.
- Updated `docs/PROJECT_STATUS.md`, `docs/TASK_QUEUE.md`, `docs/AGENT_HANDOFF.md` and `WORKLOG.md`. This commit's own SHA must be resolved after push; no future deployment is claimed in advance.

## Current task, commands and verification

- Observe same-SHA runs on the **new commit**: CI, sitemap, production and triggered Browser QA.
- Runner commands include `bun install --frozen-lockfile`, `bun run build`, `bun run typecheck`, `bun run lint`, `bun run sitemap:check`, `node --test scripts/smoke-public-site.test.mjs`, `node --test scripts/verify-release-health.test.mjs`, `bun test scripts/i18n-preferences.test.mjs`, and `node scripts/browser-qa.mjs https://cubafood.ca`. Only mark commands actually run by Actions as completed.
- Browser QA never sends a recruitment POST. Browser interaction tests are not staging end-to-end database verification.

## Known blockers and access required

- [CUBAFOOD #14](https://github.com/takatakca/cubafoodca/issues/14): approve FR/EN/ES privacy disclosures, separate marketing consent, controller/contact/retention; authorize staging trusted-edge anti-bot and Supabase INSERT/RLS migration with production-safe rollback.
- [TAKATAK master #161](https://github.com/takatakca/takatak-v1/issues/161): approved CUBAFOOD-scoped identity, service credential, tenant/entitlement APIs and verified test coverage. Do not invent integrations.
- Need authorized nonproduction form test environment and owner Google Search Console access for optional later checks; all production credentials remain in GitHub Actions protected environment, not in docs.

## Next exact action

1. Read newest `main` SHA and all workflows sharing that SHA. Diagnose failures via per-job logs, keep release rollback/health gates.
2. If all green, continue safe P1 SEO/canonical checks and responsive-media review. No synthetic participant insertion on production.
3. Keep this handoff up-to-date before another session ends and do not claim 100% completion until #14 and #161 are resolved.

## Continuation audit — 2026-12-08 (ChatGPT)

- `main` remains `028cdce1a4874e24e93baca764ba188f346e3435`; PR #17 remains draft on `fix/cubafood-finalisation-20261207`. At audit start its head was `fb15922b50e2748af20473abdd3fe83307201a33` (do not reuse older reported head SHAs without re-reading).
- Same-SHA Actions for that PR head: CI `47993688470` SUCCESS; sitemap `47993688345` SUCCESS; service lock validation `47993688324` SUCCESS; public LIVE proof `47993680076` FAILED at job step “Fetch public health and record served release”. Job metadata exposed no logs; the failure cause is not established.
- Read-only public fetch of `https://cubafood.ca` and `/healthz` was unavailable from the web client in this session. Do not claim fresh LIVE status or a served SHA.
- Code review of PR #17: `privacy-notice.tsx` is a footer-only disclosure plus localStorage tracking choice; it is not a per-form consent record. No registration modal or separate help bubble was found in the reviewed root composition. `intake.functions.ts` keeps intake disabled unless `INTAKE_SERVER_ENABLED=true`. Server services require `DATABASE_URL` (PostgreSQL TLS verify-full) and SMTP host/port/user/password/from. Existing Supabase client dependency and migrations remain in repository history; do not drop production tables or revoke grants yet.
- The current intake service dynamically inserts into pre-existing table names/columns; before enabling it, reconcile every `intakeSchemas` field with a reviewed PostgreSQL schema and the actual legacy Supabase schema, including UUID/defaults, uniqueness/idempotency, consent evidence and retention. Do not assume a data-preserving migration exists.
- No production DB, secrets, SMTP delivery, live form submissions, DNS, deployment or merge were changed. Do not enable intake, apply migrations, or merge/deploy on the basis of green build CI alone.
- Owner/legal gates: written approval of the privacy notice/controller/contact/purposes/retention/transfers and consent split (service contact vs optional marketing); trusted-edge bot/rate controls and staging abuse tests; provision an isolated Coolify PostgreSQL instance and secure SMTP variables; approve any later production migration/cutover and rollback. Never put credentials in GitHub or notes.
- Next exact work: inspect the failed public-health workflow configuration and obtain usable diagnostics; implement accessible trilingual registration invitation/help UI and explicit form consent only after approved wording and real subscription mechanics are specified; build/test schema-mapped PostgreSQL migration and SMTP service in isolated staging; run same-SHA CI and staging integration tests; verify language selector and site in a read-only browser; update this handoff and Drive note again. No completion email until the task is actually complete and explicitly authorized.

## 2026-12-09 — public SHA gate diagnosis and release decision

- PR #17 is still draft; base `028cdce1a4874e24e93baca764ba188f346e3435`; current head before this documentation update was `c30805613b62cc734d18c2f6ad3e5dfc04eb077a` (76 commits, 32 files).
- The requested earlier SHA `b8c7ad366c70f222fa1f8433bcafd6689ec9496b` had same-SHA Public LIVE proof run `47997411598` FAILURE. The current head `c30805613b62cc734d18c2f6ad3e5dfc04eb077a` has CI `48325125157` SUCCESS, sitemap `48325125167` SUCCESS, service-lock `48325125055` SUCCESS, and Public LIVE proof `48325114247` FAILURE.
- Retrieved actual public-health job log for run `48325114247`: curl succeeded with HTTP 200; response was `{"ok":true,"service":"cubafood-web","release_sha":null}`; the workflow's exact 40-hex SHA assertion returned false and exited 1. This confirms the release identity is absent from the public health response; it does not establish which upstream server/process serves the response.
- Read-only web navigation to `https://cubafood.ca/` and `/healthz` failed in this session. Do not claim live language-selector acceptance or current production build identity.
- Drive's latest deployment note reports Contabo DNS `209.145.49.63`, ten media assets returning 404, MochaHost Passenger not confirmed, a local disposable PostgreSQL test claim (5/5) not independently reproduced, actual staging 0/5, regression suite 0/8, SMTP uncertified. Treat these as reported evidence, not independently verified current state.
- `docs/DECISION_HEBERGEUR.md` and `docs/AUTORISATION_PR18.review.md` record unresolved owner decisions: choose MochaHost vs current server, confirm origin/routing and ten media recovery source, authorize host and maintenance window, and separately authorize any merge/deploy/DNS change. No such authorization is present. PR #18 is separate from PR #17.
- PR #17 includes PostgreSQL/Nodemailer service code and candidate outbox/role SQL, but intake remains disabled by `INTAKE_SERVER_ENABLED`; no authorized staging schema proof, migration, real SMTP test, or live handler/scheduler activation is evidenced. Existing Supabase package/migrations remain; do not remove historical migrations or touch production.
- Competitor/context scan: Caribbean Agroecology Institute's Cuba agroecology documentary/editorial work is a useful content comparator; CARE Canada's ongoing food-sovereignty project and Canada's UNDP fruit-chain project are sector benchmarks, not identical direct competitors or CUBAFOOD partners. Differentiation opportunities: trilingual farmer-first stories, sourced impact/outcome reporting, transparent project status, documented participation pathways, and a searchable evidence library. Do not imply partnership/endorsement. References: https://www.caribbeanagroecology.org/ ; https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001 ; https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/D000156001 .
- This pass did not change DNS, merge or deploy, execute SQL, enable intake, access production secrets, send SMTP, submit participant data, or send email. Do not send TERMINÉ.
- Next: Matt must confirm hosting target/maintenance window and approve the distinct release action; authorize recovery/source for missing media; supply approved legal policy parameters and authorize isolated Coolify PostgreSQL staging plus secure SMTP credentials. Then reconcile all five tables/constraints/IDs and RLS, execute 0/8 staging regressions, prove outbox retry/duplicate semantics, verify consent and mobile UI, and only then request separate production migration/cutover approval. No production action before explicit approval.

## 2026-12-09 — root-cause investigation: DNS/origin mismatch

- Re-read Drive continuation note, current PR #17, WORKLOG and prior handoff before investigation. PR #17 remains draft; main base is `028cdce1a4874e24e93baca764ba188f346e3435`.
- Repeated Public LIVE proof on prior head `4a5cbe205552463801c4066b7320eadebe532db3` (run `48412172922`): HTTP 200, `ok=true`, service `cubafood-web`, `release_sha=null`.
- Existing read-only MochaHost inspection run `48134967329` and repeat inspection run `48434656476`: MochaHost active release marker is `028cdce1a4874e24e93baca764ba188f346e3435`; marker is not embedded in `server/index.mjs`; no own Node process observed; `passenger-status` command unavailable; compiled health handler exists but `VITE_CUBAFOOD_RELEASE_SHA` remains unresolved. This is evidence about the configured MochaHost account, not proof it currently serves the public domain.
- Added DNS and origin probes to `.github/workflows/inspect-active-release.yml` (commits `918fdb068664ac2ee941edd856c07e7d9bcb3fe5` and `c1a4248ba8de5302db99fa786c46fdb1780ddce0`). Runs `48434656476` and `48434744186` completed successfully and are read-only.
- Fresh runner DNS from run `48434744186`: `cubafood.ca` and `www.cubafood.ca` both resolve to `209.145.49.63`; configured `CUBAFOOD_PRODUCTION_HOST` resolves to `209.42.24.124`. HTTPS probe to configured origin `209.42.24.124` using SNI/Host `cubafood.ca` returned HTTP `000`, no health JSON. No DNS record was changed.
- Strong primary root cause established: public DNS points at Contabo (`209.145.49.63`) while the repository's configured deployment/inspection endpoint is MochaHost (`209.42.24.124`). The domain's public health response is therefore not proven to come from the MochaHost release. The precise Contabo application/process and any secondary build-time SHA injection issue remain unverified. Do not blindly change DNS or synthesize a fallback SHA.
- Next action is owner decision, not an autonomous production correction: Matt must choose Contabo/current server vs MochaHost, authorize the target and maintenance window, and provide access/confirmation for the chosen origin. If MochaHost is selected, hosting admin must restore/confirm Node Passenger startup and public HTTPS routing before a deployment; then build from approved SHA with release SHA injected and verify the same SHA publicly. If Contabo is selected, the deployment pipeline and origin access must be explicitly adapted to that host first. No DNS, deployment, Passenger restart, merge, database or secret changes made.

## 2026-12-09 — Passenger startup and independent work audit

- Re-read Drive and GitHub handoff/worklog before continuing. PR #17 current head at this audit start was `27f6d8259f4bcbb709151855c546937157b795b2`, still draft; latest workflow-inspection update commit is `c97c334183e1d063424feb114afe0bab7726a2e8`.
- Same-SHA CI run `48445944326`, sitemap `48445944502`, and service-lock `48445944300` all SUCCESS. CI logs confirm `Help mobile keyboard QA PASS; no submissions`; language preference tests and local Nitro exact-SHA health preflight passed. Public LIVE proof `48445936340` FAILED: HTTP 200, `release_sha:null`.
- Enhanced read-only `.github/workflows/inspect-active-release.yml` to explicitly report startup file, `current` target, and absence/presence of filesystem Passenger directives. Inspection run `48450705915` SUCCESS; no DNS, server config or process state was modified.
- Inspection results: public apex and www resolve to `209.145.49.63`; configured deployment host resolves to `209.42.24.124`; direct HTTPS to configured origin with correct Host/SNI returns HTTP 000/no health JSON. MochaHost active release marker `028cdce1a4874e24e93baca764ba188f346e3435`; cPanel `app.js` exists; `current/server/index.mjs` exists; no `.htaccess` Passenger directives found in app-root/release/public locations; no Node process visible to SSH user; `passenger-status` unavailable. Compiled server health candidate contains the release marker elsewhere but still contains unresolved `VITE_CUBAFOOD_RELEASE_SHA`; marker is not embedded in server entry. The cPanel UI's Passenger application registration/state is not accessible from current SSH inspection, so do not claim Passenger is definitively disabled—only that no process/directives are visible and origin HTTPS is unreachable.
- Build-time injection is not the leading source-code cause: current `main` deployment workflow already sets `VITE_CUBAFOOD_RELEASE_SHA: ${{ github.sha }}`, and same-SHA CI builds Nitro and locally verifies the exact 40-character SHA. The public endpoint is routed to Contabo, not the configured MochaHost host, so it does not prove the MochaHost release. Contabo's internal process/bundle remains unknown.
- No popup discount value/offer was found in the deployment note. Do not invent the amount or eligibility; popup cannot be truthfully completed until Matt supplies/approves it and the sign-up/auth eligibility source is confirmed. Privacy notice UI is not a complete approved Loi 25 policy/consent record. Coolify PG staging, real schema/RLS tests and SMTP credentials/mailbox are not available/evidenced; no migration or delivery certification.
- Non-hosting progress: mobile help keyboard QA and language preference test suite passed in CI. No production form submission was made. No DNS edit, Passenger restart, merge, deploy, SQL execution, SMTP test, DB write or external email.
- Next precise owner action: Matt/hosting admin confirms target host and maintenance window, then inspects cPanel Node.js app registration, Passenger startup file/app root, Passenger logs and TLS virtual host for the selected origin. If MochaHost, restore Passenger startup and public HTTPS route before redeploy; if Contabo, adapt deployment and inspection to the confirmed Contabo origin. Separately provide approved legal policy parameters, signup offer and eligibility rules, isolated Coolify PostgreSQL schema/access, secure SMTP settings and authorized test mailbox. Do not merge PR17 or send TERMINÉ before all acceptance checks pass.


## 2026-12-13 — reprise finale documentée / NON TERMINÉ / LIVE NON CERTIFIÉ

Cette entrée supersède les anciens HEAD et résultats de CI/publicité lorsqu'ils diffèrent. Aucune action de production n'a été effectuée.

### État exact des branches et preuves

- main: 028cdce1a4874e24e93baca764ba188f346e3435.
- PR #17 (services, consentement, anti-abus, PostgreSQL/SMTP candidats): OPEN/DRAFT, HEAD d80c534a30b82d0ad2ad3cf420b0a866db1ba16e. CI 48720287324, sitemap 48720287438, validation du verrouillage 48720287449: SUCCESS sur ce SHA. Le job CI 149764748328 confirme build Nitro/SHA local, QA clavier et langues FR/ES/EN sans soumission, consentement renouvelé au changement de langue, et tests PostgreSQL jetable: rôles navigateur privés, cinq formulaires, consentements, déduplication/concurrence, rollback transactionnel, outbox, tentatives SMTP simulées 451/550, réponses ambiguës, perte d'accusé et absence de renvoi. Aucun SMTP réel ni staging distant.
- PR #19 (hotfix public minimal): OPEN/DRAFT, HEAD d8516d7b012d010f2bcb69db6b86969c57186ed7, base main ci-dessus. CI 49018780518 et sitemap 49018780525: SUCCESS. Dernière preuve publique run 49018774221, tentative 11 terminée à 21:49 HNE le 13 décembre: 1/4 SUCCESS, 3/4 FAILURE. public-health: HTTP 200 mais release_sha:null sur cubafood.ca et www.cubafood.ca. public-pages: 56 anomalies sur 29 pages, soit 28 landmarks main dupliqués et 28 canonicals non conformes. public-media: 0/10. public-source: 7/7 assets client compatibles avec main, mais le journal précise « Server release not assessed »; cela ne prouve pas l'identité du serveur. Aucun contrôle public répété sans changement de production.
- PR #20 (gate média hors ligne): OPEN/DRAFT, HEAD b14c87988671620ce0a30b8b3980b63df2512ce6, branche taktak/cubafood-staged-media-gate-20261213, empilée sur PR #19, 2 commits ahead / 0 behind au moment de la vérification. CI 49201585729 et sitemap 49201585718: SUCCESS. Le job 151360174016 confirme build, SHA SSR local, 29 canonicals/main en local, TypeScript, lint et 6/6 tests du vérificateur média; les quatre nouveaux cas couvrent fichiers réguliers/SHA, agrégation des défauts, refus de symlink/manifeste invalide et CLI fail-closed sur fichiers absents. Tests avec fixtures synthétiques uniquement. PR #20 reste limitée à quatre fichiers; ne pas la fusionner ni la déployer sans autorisation.
- Branche de relève documentaire créée séparément: taktak/cubafood-handoff-20261213, basée sur le HEAD exact de PR #17. Elle ne modifie ni main, ni PR #17/#19/#20.

### Originaux média et hébergement

- Recherche Drive des noms field-1.mp4, field-1-poster.jpg et de « CubaFood video photos original media »: aucun des dix originaux n'a été trouvé; les résultats pertinents sont des notes et un patch, pas les binaires.
- Les notes antérieures indiquent que les dix originaux ont historiquement été vérifiés sur MochaHost. Leur accès actuel n'est pas établi. Ne pas les télécharger depuis une URL publique 404, les reconstituer ou les remplacer par des images génériques.
- Coolify Contabo, application azuneijc8tgcpodlva3ps0vd: le contexte de navigateur d'origine n'était pas disponible (« Browser access requires the originating browser context »). Source, branche, SHA actif, webhook, rollback et volume média n'ont donc pas été inspectés. L'origine publique historique est Contabo/Coolify; le workflow main cible aussi MochaHost. Ne pas changer le DNS ni basculer vers MochaHost sans décision opérateur.
- Priorité P0: obtenir les dix fichiers authentiques depuis une source approuvée, les placer dans un dossier contrôlé, puis exécuter sur la branche PR #20 node scripts/verify-staged-field-media.mjs <dossier>. Exiger 10/10 SHA-256 avant build, puis vérifier MIME/HTTP/SHA publiquement après publication autorisée.

### Analyse concurrentielle actualisée

Le benchmark de programme le plus proche est CARE Canada « She Produces Too: Cuba Food Security », dans Perico et Jovellanos (Matanzas). La fiche officielle d'Affaires mondiales Canada indique: opérationnel du 7 septembre 2022 au 2 mars 2027, contribution maximale de 4,6 M CAD, 6 400 bénéficiaires directs visés (4 280 femmes, 2 120 hommes), résultats atteints affichés N/A. CARE indique actuellement que l'initiative soutient 80 agricultrices à Matanzas avec irrigation solaire, outils, semences et formation; CARE rapporte que plusieurs ont quadruplé leur production, sans quantifier sur cette page le dénominateur ni la base de comparaison. Le total CARE Cuba de 41 000 personnes atteintes en 2026 concerne l'ensemble du portefeuille CARE dans le pays, pas le seul projet « She Produces Too ». Sources: https://www.care.org/our-work/where-we-work/cuba/ ; https://w05.international.gc.ca/projectbrowser-banqueprojets/project-projet/details/p009805001 ; https://www.care-international.org/our-work/where-we-work/cuba

CARE est un comparateur direct de programme et de visibilité institutionnelle, pas un concurrent commercial établi ni une preuve de compétition pour le même contrat. Ne pas suggérer de partenariat, d'affiliation ou de résultats communs. Le benchmark recommande une différenciation CUBAFOOD fondée sur des preuves propres au projet, la participation Canada–Cuba, des mises à jour FR/EN/ES et la séparation nette entre intentions, autorisations et résultats vérifiés. Les routes candidates /transparency, /reports et /timeline portent déjà ces distinctions; aucun chiffre CARE n'a été copié dans le contenu CUBAFOOD. Le comparateur commercial Cuba Paisa reste limité à la présence web/engagement, car CUBAFOOD n'est pas un restaurant.

### Bloqueurs et prochaine séquence

1. Opérateur/propriétaire: fournir l'accès en lecture seule à la bonne application Coolify et confirmer l'hôte, dépôt/branche, SHA de build, déclencheur, rollback testable et volume média.
2. Source approuvée: récupérer les dix originaux et obtenir 10/10 SHA-256 sur PR #20.
3. Autorisation distincte: approbation explicite de la fusion PR #19 seule, puis autorisation de publication séparée; aucun merge ni deploy avant ces étapes.
4. Après publication autorisée: campagne publique fraîche 4/4 SUCCESS, SHA exact sur apex et www, 29 pages avec canonical conforme et un seul main, 10/10 médias HTTP 200/MIME/SHA-256, puis vérification navigateur.
5. PR #17 reste séparée: approbation juridique des notices/consentements FR/EN/ES, anti-abus trusted-edge, revue RLS/grants, staging PostgreSQL/SMTP réel autorisé et contrat TAKATAK #161. Les tests jetables CI ne remplacent pas ces validations. Supabase gratuit seulement; aucun plan payé.

Aucun achat, paiement, courriel, envoi externe, secret, reset, changement DNS, merge, deploy, SQL distant, POST de formulaire, migration distante ou modification de production. Résultat: NON TERMINÉ, LIVE NON CERTIFIÉ. Ne pas envoyer « TERMINÉ — Cuba Food ».


## 2026-12-13 — PR #21 trusted-edge boundary regressions / latest status

A parallel follow-up PR #21 was created after the previous handoff. It is a separate stacked review against PR #17, not a production release.

- PR #21: OPEN/DRAFT, branch taktak/cubafood-intake-request-gate-20261213, HEAD c07a17f765fb947551af99ebf67c6c133af73334, base PR #17 at d80c534a. It changes five files: strict request-envelope parser, server request handler integration, abuse tests, review note and WORKLOG. It does not change main, PR #17, PR #19 or PR #20.
- Code HEAD 93a3a40e65958ebfdca49e72b3bb6710ba666adf: CI 49204507086 SUCCESS and sitemap 49204507030 SUCCESS. Logs explicitly pass three added boundary tests: strict HTTP body rejects proof/header smuggling; direct-origin composition with body proof but no trusted edge header fails before service creation; alternate client header name is ignored. The earlier six composition tests also pass. This gives nine new offline tests total (six composition plus three boundary cases).
- A subsequent WORKLOG-only commit advanced the branch to c07a17f765fb947551af99ebf67c6c133af73334. Exact-head sitemap 49204701352 SUCCESS; exact-head CI 49204701470 was QUEUED at last check. Do not claim exact-head CI complete until it finishes.
- PR #21 remains draft and unmerged. The PR body now explicitly says the tests do not prove real proxy header stripping, direct-origin network denial, rate/bot policy, or revocation of existing Supabase direct-write grants.

### Security boundary that remains open

The application gate reads the configured proof from the server request header and rejects missing/wrong/unconfigured proof before creating database services. The strict body envelope rejects body-supplied proof values and header containers. Offline tests cannot prove the real edge removes a client-supplied copy of the configured proof header, injects its own high-entropy value, or blocks direct origin access. The actual edge must be configured and tested separately.

Production main still has the historical browser-to-Supabase intake path and anonymous/authenticated INSERT grants documented in PROJECT_STATUS. PR #17/21 candidates do not change production grants. The disposable PostgreSQL CI test proves the review migration denies browser-role reads/writes in a temporary database; it does not prove any remote staging or production migration. Keep INTAKE_SERVER_ENABLED disabled in the candidate until authorized edge, legal, staging and RLS gates are proven. Do not claim the direct database bypass is closed in production.

No production edge, DNS, Supabase, PostgreSQL, SMTP, form submission, migration, merge or deployment was touched. Next: obtain operator-confirmed edge configuration and authorized staging, prove header stripping/only-ingress and direct-write denial there; keep PR17/21 separate from PR19/20. Ten original media files and host/rollback access remain separate P0 release blockers.


## 2026-12-13 — exact-head PR #21 verification completed

The follow-up WORKLOG-only commit c07a17f765fb947551af99ebf67c6c133af73334 is now independently verified: CI run 49204701470 SUCCESS and sitemap run 49204701352 SUCCESS on the exact same HEAD. CI job 151370137409 confirms the three new boundary tests passed (strict body proof/header rejection, direct-origin/body-proof rejection before service creation, alternate client header ignored), all six earlier composition cases, the disposable PostgreSQL role/transaction/outbox suite, local build/SHA, SSR 29-page checks, TypeScript and lint. No real SMTP was sent.

PR #21 remains OPEN/DRAFT, unmerged, stacked on PR #17. The PR description now records the exact-head runs and explicitly distinguishes offline tests from real edge proof. The trusted edge still must strip inbound client proof headers, inject its own high-entropy proof and be the only ingress. Current production main still has the legacy browser-to-Supabase write path/grants; the temporary PostgreSQL test is not proof that remote grants have been revoked. No actual edge, RLS, staging or production change was made.


## Product-scope gate — GitHub issue #22 (open; owner confirmation required)

The default-branch README and indexed routes identify this repository as the CUBAFOOD.CA Canada–Cuba agricultural development / food-sustainability and participation platform, not a prepared-food storefront. The field-to-family distribution system is described as a future goal, not a verified active delivery service.

A separate public BMBD listing uses the name “Cuba Food” for a Montréal fast-food business. No evidence establishes that it is the same legal/business entity, domain, customer offer or operating system as this agricultural initiative. Do not copy its menu, prices, addresses, phone, allergens, hours, photos or ordering promises into CUBAFOOD.CA. Do not create menu/cart/checkout/payment/delivery flows for this repository without owner confirmation and authoritative restaurant identity/source data.

Issue #22 records the scope decision gate: https://github.com/takatakca/cubafoodca/issues/22. Current working assumption for this repository is scope A (agricultural initiative). If the owner intended scope B (a separate Montréal restaurant), stop and obtain the authoritative repository/domain/legal identity before redoing competitor research or product work. CARE/She Produces Too is the relevant programme comparator only for scope A.
