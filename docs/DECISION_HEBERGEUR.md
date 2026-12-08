# CUBAFOOD.CA — dossier de décision d'hébergeur (2026-12-08)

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
