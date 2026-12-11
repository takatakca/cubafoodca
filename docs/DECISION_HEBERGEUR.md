# CUBAFOOD.CA — dossier de décision d'hébergeur (2026-12-08)

## Mise à jour vérifiée — 2026-12-10 18:4x EST

**La recommandation du 8 décembre de basculer immédiatement vers MochaHost est retirée.** Les preuves plus fraîches montrent que le domaine public fonctionne actuellement sur Contabo tandis que l'origine MochaHost configurée n'est pas prête à reprendre le trafic.

État actuel prouvé :
- `cubafood.ca` et `www` résolvent vers `209.145.49.63` (Contabo).
- Le site public répond HTTP 200 et son bundle correspond au code source de `main` `028cdce1a4874e24e93baca764ba188f346e3435`; le build public a été produit sans identité de release, donc `/healthz.release_sha=null`.
- Le smoke public frais vérifie les 29 pages + 3 formulaires en lecture seule et le vrai 404, mais **28/29 pages n'ont pas encore les canonicals du candidat**.
- Les 10 médias authentiques sont intacts sur MochaHost et leurs SHA-256 ont été vérifiés; ils ne sont pas servis par l'origine publique actuelle.
- L'origine GitHub/MochaHost configurée résout vers `209.42.24.124`; le probe HTTPS direct avec `cubafood.ca` échoue la validation TLS, aucun processus Node de la release active n'a été observé et `passenger-status` est indisponible.
- La PR #17 contient un chemin de déploiement MochaHost renforcé et un fallback d'identité de release depuis le SHA Git exact du checkout, mais elle ne doit pas être publiée tant que les gates intake #14/staging ne sont pas approuvés et démontrés.

**Décision la moins risquée aujourd'hui : conserver Contabo comme origine publique tant qu'il sert correctement le site, et réparer explicitement son mécanisme de build/deploy plutôt que changer le DNS vers un MochaHost actuellement non opérationnel.**

Action propriétaire minimale pour avancer sur le LIVE :
1. identifier/ouvrir l'application Contabo/Coolify (ou autre service exact) qui construit actuellement `cubafood.ca` depuis `main`;
2. confirmer quelle branche/SHA il suit et permettre un déploiement contrôlé d'un commit approuvé;
3. rendre les 10 médias du manifeste `deploy/cubafood-media.sha256` accessibles au build/volume servi;
4. après déploiement, exiger `/healthz.release_sha` égal au SHA construit, les 29 canonicals corrects, les 10 médias en 200 et le smoke public vert.

Ne pas changer le DNS vers MochaHost avant que son TLS et son application Node/Passenger soient de nouveau vérifiables.


## La question
Matt : (A) remettre le DNS vers MochaHost, ou (B) garder le nouveau serveur ?

**Recommandation : A maintenant pour rétablir le site, après les deux contrôles ci-dessous ; B ensuite, planifié, avec PostgreSQL.**

## État vérifié
- `cubafood.ca` et `www` : 209.145.49.63 (Contabo). `/healthz` : `release_sha=null`.
- 10 médias sur 10 en 404.
- Le site servi écrit les formulaires directement dans Supabase (vu dans le code JavaScript en ligne ; aucun envoi testé).
- `mail`, `ftp`, `cpanel`, `webmail` : 209.42.24.127. Inférence : c'est le serveur MochaHost.
- Inspection MochaHost (run 48134967329) : version active 028cdce1 (= `main`). Aucun processus Node vu, état Passenger indisponible.
- Non vérifié : MochaHost sert-il encore le site ? Connexion directe refusée (reset) depuis l'environnement de travail. Qui a changé le DNS et pourquoi : inconnu. Que le nouveau serveur soit Coolify : probable, non confirmé.

## Comparaison
| | A — MochaHost | B — nouveau serveur |
|---|---|---|
| Geste | Enregistrements A de `cubafood.ca` et `www` vers l'IP MochaHost | Variables de construction, médias, branche `main` |
| Médias | Probablement encore sur le serveur (le déploiement du 16 octobre les a vérifiés) | À récupérer puis ajouter |
| PostgreSQL Coolify plus tard | La base devrait être joignable depuis MochaHost (exposition réseau en TLS) | La base peut rester sur le réseau privé |
| Workflow GitHub | Fonctionne tel quel | Le déploiement MochaHost est à remplacer ou désactiver |
| Retour arrière | Remettre 209.145.49.63 (TTL 300 s) | Redéployer la version précédente |

### A : contrôles avant et après
1. Dans cPanel : confirmer l'IP, l'application Node démarrée et le certificat TLS valide (AutoSSL).
2. Vérifier que `current/public/media/cubafood/` contient les 10 fichiers aux tailles ci-dessous.
3. Après la bascule : `/healthz` = 028cdce1…, 10 médias en 200, `node scripts/smoke-public-site.mjs https://cubafood.ca`, puis relancer « Public LIVE proof ».

### B : étapes
1. Construire depuis `main`, **pas** depuis la PR #17 : sans `INTAKE_SERVER_ENABLED`, la #17 refuse tous les formulaires.
2. `VITE_CUBAFOOD_RELEASE_SHA=$SOURCE_COMMIT` et, dans Coolify, rendre le commit disponible pendant la construction (Advanced > Build > Source commit availability). Réf. : https://coolify.io/docs/applications/configuration/environment-variables
3. Récupérer les 10 fichiers et les placer dans `public/media/cubafood/`.
4. Même preuve qu'en A.3, avec le SHA construit.

## Les 10 médias
Chemin servi : `/media/cubafood/<fichier>` (référencé par `src/content/media.ts`).
Les fichiers binaires ne sont pas dans l'historique Git récupéré ; seuls des manifestes `src/assets/videos/<fichier>.asset.json` y existent (commit e260f89).
Drive : aucun trouvé sur le compte promohavana ; autres comptes non consultés.

| Fichier | Octets | Identifiant d'origine (`/__l5e/assets-v1/<id>/<fichier>`, 404 en ligne) |
|---|---|---|
| field-1.mp4 | 2861658 | b7134a36-9e05-478d-b28b-2a87538118e3 |
| field-1-poster.jpg | 52650 | 85a0c69d-cdc5-4170-bb2b-46bd0043745d |
| field-2.mp4 | 19261615 | e6c0c30f-a43e-47ed-aba4-54e6b0a2d785 |
| field-2-poster.jpg | 55351 | 5864feda-e5a2-4fa8-84df-2466bef59c17 |
| field-3.mp4 | 4074519 | 70942d5e-2158-40e4-8c03-863b536e81ea |
| field-3-poster.jpg | 103979 | b89bdfc5-a4c3-4892-83ae-26558d2e3959 |
| field-4.mp4 | 3064759 | 714a65bf-215e-4a83-8b4c-f8d8e72b69eb |
| field-4-poster.jpg | 32701 | 95d232e4-55ec-4b70-b0f9-171715dcf1d2 |
| field-5.mp4 | 3356381 | f64f0b7f-8b66-4aaa-9991-d8118f514063 |
| field-5-poster.jpg | 30022 | a27b808e-98d3-41e6-8789-a62564efeae8 |

Total : 32 893 635 octets. Sources possibles, dans l'ordre : MochaHost (`releases/` de l'application), le projet Lovable d'origine (41bc0b21-18ac-44b5-b3db-77423be963b4), les originaux du propriétaire.

## Variables (noms seulement)
| Nom | Moment | Requis pour |
|---|---|---|
| VITE_CUBAFOOD_RELEASE_SHA | construction | preuve publique |
| VITE_SUPABASE_URL | construction | formulaires actuels |
| VITE_SUPABASE_PUBLISHABLE_KEY | construction | formulaires actuels (jamais une clé secrète) |
| VITE_SUPABASE_PROJECT_ID | construction | présent dans le workflow, non lu par `src/` |
| VITE_PROJECT_WHATSAPP, VITE_PROJECT_EMAIL | construction | boutons de contact (facultatif) |
| DATABASE_URL | exécution | future collecte PostgreSQL ; `sslmode=verify-full` exigé par le code |
| SMTP_HOST, SMTP_PORT (465 ou 587), SMTP_USER, SMTP_PASSWORD, SMTP_FROM | exécution | futurs courriels de confirmation |
| INTAKE_SERVER_ENABLED | exécution | **laisser absent** jusqu'à l'approbation du ticket #14 |

Sous A, ces valeurs de construction viennent des secrets GitHub Actions déjà utilisés par le déploiement. DATABASE_URL et SMTP_* ne sont pas nécessaires pour rétablir le site.
