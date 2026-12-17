import { useI18n } from "@/i18n";
import { JOURNAL_POSTS } from "@/content/journal";
import { LocationMap } from "./map";
import { ActionLink } from "./primitives";

/** Keep the verified location and written record accessible when video is unavailable. */
export function FieldVisit() {
  const { t } = useI18n();
  const record = JOURNAL_POSTS.find((post) => post.status === "PUBLISHED" && post.slug === "site-documentation-matanzas");
  return (
    <main>
      <section className="bg-charcoal pb-16 pt-32 text-cream md:pb-24 md:pt-48">
        <div className="shell">
          <p className="eyebrow text-secondary">{t({ en: "Matanzas · Field journal", es: "Matanzas · Diario de campo", fr: "Matanzas · Carnet de terrain" })}</p>
          <h1 className="poster mt-7 max-w-5xl text-balance">{t({
            en: "A field visit near Varadero airport",
            es: "Visita de campo cerca del aeropuerto de Varadero",
            fr: "Une visite de terrain près de l’aéroport de Varadero",
          })}</h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed">{t({
            en: "Video playback is unavailable. The field journal describes the land the team visited and the steps that still depend on local approval.",
            es: "Los videos no están disponibles. La crónica describe el terreno que visitó el equipo y las etapas que aún requieren autorización local.",
            fr: "Les vidéos sont indisponibles. Le carnet décrit le terrain visité par l’équipe et les étapes qui dépendent encore des autorisations locales.",
          })}</p>
          <div className="mt-9 flex flex-wrap items-center gap-5">
            {record && <ActionLink to="/journal" variant="cream">{t({
              en: "Read the field journal", es: "Leer el diario de campo", fr: "Lire le carnet de terrain",
            })}</ActionLink>}
            {record && <time dateTime={record.date} className="eyebrow">{record.date}</time>}
            <ActionLink to="/transparency" variant="outline">{t({
              en: "Check project status", es: "Ver el estado del proyecto", fr: "Vérifier l’état du projet",
            })}</ActionLink>
          </div>
        </div>
      </section>
      <section className="shell py-16">
        <h2 className="display mb-8 text-3xl">{t({
          en: "Where the visit took place", es: "Dónde se realizó la visita", fr: "Où la visite a eu lieu",
        })}</h2>
        <LocationMap />
        <div className="mt-8"><ActionLink to="/locations/matanzas">{t({
          en: "Explore Matanzas", es: "Explorar Matanzas", fr: "Découvrir Matanzas",
        })}</ActionLink></div>
      </section>
    </main>
  );
}
