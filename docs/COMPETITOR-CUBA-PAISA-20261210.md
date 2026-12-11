# Competitor analysis — Cuba Paisa (Montréal) — 2026-12-10

Consulted live on 2026-12-10: https://cubapaisa.com/ (homepage and menu), plus the public RestoMontréal listing for hours, address and review summary. Nothing inferred beyond what those pages show.

## Caveat on "direct competitor"

Per `docs/PROJECT_STATUS.md`, CUBAFOOD.CA is an editorial site for the Cuba–Canada agricultural collaboration (29 routes, FR/EN/ES, participation forms), not a restaurant. Cuba Paisa is the closest comparable Cuban/Latino food brand in Montréal, so this comparison covers audience-facing web presence and engagement, not product or price. Existing sector benchmark: `docs/COMMERCIAL-BENCHMARK-20261207.md` (AVISOREX).

## Cuba Paisa — verified facts

- Cuban-Colombian restaurant, 7102 boul. Saint-Laurent, Montréal (Petite-Italie); phone (514) 379-4464.
- Site is Spanish by default with English and French versions. Nav: Favorites, Menu, Live Music, Visit Us, call button.
- Prices shown $24–$39 per person. Examples (CAD): Bandeja Paisa 37, Ropa Vieja 26, Colombian empanadas 10, mojito 13. Lunch special 11 a.m.–3 p.m.
- Menu sections: starters, salads, mains, chef's specialty, paellas, grill, specials/kids, extras/desserts, cocktails, spirits, wines, drinks.
- Reservations by phone or a Reserve button; takeout and delivery via DoorDash and Uber Eats.
- Weekly live-music programme (Wednesday trio, Friday Cuban night, Saturday Latin night, Sunday family day).
- Social: Instagram, Facebook, TikTok. No newsletter signup, contact form or catering section on the page.
- Reviews (listing, Google): about 4.4 with 1000+ reviews; praise for generous portions and atmosphere, some complaints about drinks, noise and small space.
- The homepage weighs about 4.5 MB.

## Comparison with CUBAFOOD.CA

| Aspect | Cuba Paisa | CUBAFOOD.CA |
|---|---|---|
| Purpose | Sell meals and nights out | Inform and recruit participants, partners, farmers, volunteers |
| Languages | ES default, EN, FR | FR, EN, ES |
| Primary call to action | Reserve, order delivery, call | Participation forms (3 public forms), newsletter |
| Recurring hook | Weekly live music | Journal / status pages (no live equivalent verified) |
| Social proof | 1000+ Google reviews | Field documentation; the 10 field media currently return 404 live |
| Working today | Yes | Pages and forms render; media 404; `/healthz` release_sha null |

## Takeaways (to evaluate, not committed work)

1. Cuba Paisa's one clear action on the first screen (reserve/order/call) suggests CUBAFOOD pages should each lead with one participation action; the 10 broken media remove the strongest proof on that first screen.
2. A recurring, dated programme drives repeat visits there; CUBAFOOD could publish a dated updates cadence, only with verified facts.
3. They have no newsletter or form capture; CUBAFOOD's forms and newsletter are an advantage, but intake stays gated (INTAKE_SERVER_ENABLED off, ticket #14 legal approval pending).
4. Do not copy brand, photos, copy or menu content. Keep CUBAFOOD branding and approved assets.
