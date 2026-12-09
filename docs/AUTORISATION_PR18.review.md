# Demande de décision Matt — 2026-12-09 09:31 EST
Aucune autorisation accordée à ce stade. Ne pas fusionner, déployer ou modifier DNS.
## Périmètre
PR #18 head 71dd0ed5, base 028cdce1, 4 fichiers, CI 48137733394 et sitemap 48137733344 SUCCESS, fusionnable. Test HTTP local sur merge synthétique cc069902. PR #17 reste exclue.
## Conditions préalables
1. Matt choisit MochaHost ou le serveur actuel; confirmer DNS A/AAAA et origine TLS, application et routage Passenger (si MochaHost), sans changer DNS. L'inspection 48134967329 ne voit aucun Node et Passenger Status indisponible. Le dossier DECISION_HEBERGEUR rapporte Contabo et 10 médias 404; à reproduire.
2. Confirmer la présence et l'intégrité des dix médias et une source de récupération approuvée; le workflow MochaHost dépend des médias publics.
3. Revalider base/head et CI, sauvegarde configuration, version précédente et procédure rollback. Si Contabo retenu, revoir le pipeline pour cet hébergeur avant toute fusion qui déclencherait MochaHost.
## Autorisations distinctes à recueillir
- Choix hébergeur et fenêtre de maintenance.
- Fusion PR #18 uniquement, sachant que push main déclenche le déploiement MochaHost.
- Déploiement sur hébergeur choisi et rollback si contrôle échoue. Aucun changement DNS sans autorisation distincte.
## Acceptation
HTTP /healthz SHA exact du commit réellement déployé, 10 médias HTTP 200, smoke 29 routes et contrôles lecture seule; sinon rollback selon procédure approuvée. Pas de soumission réelle.
## Hors périmètre
PR17 9950f3a: notes rapportent 5/5 insertions PostgreSQL jetable local TLS, non reproduites ici, staging réel 0/5, régressions 0/8, SMTP non certifié. RLS et grants candidats non appliqués. Aucune activation intake, migration ou envoi SMTP. Dernier public proof 48143526974 HTTP 200 SHA null.
