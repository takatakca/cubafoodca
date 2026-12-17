import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useI18n } from "@/i18n";
import { PROJECT_EMAIL } from "@/lib/contact";

export function PrivacyNotice() {
  const { t } = useI18n();
  const [choice, setChoice] = useState("unset");
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cubafood-tracking-v1");
      if (saved === "denied" || saved === "granted") setChoice(saved);
    } catch { /* Default to no optional tracking. */ }
  }, []);
  function choose(value: "denied" | "granted") {
    setChoice(value);
    try { localStorage.setItem("cubafood-tracking-v1", value); } catch { /* Session only. */ }
  }
  return (
    <div className="mt-4 space-y-3 text-sm">
      <details>
        <summary className="cursor-pointer font-semibold">{t({fr:"Avis de confidentialité",en:"Privacy notice",es:"Aviso de privacidad"})}</summary>
        <p className="mt-2">{t({fr:"Les formulaires recueillent les coordonnées et les renseignements fournis pour traiter votre participation, partenariat, activité agricole, bénévolat ou abonnement à l’infolettre. Ne fournissez pas de renseignements sensibles non nécessaires.",en:"Forms collect contact details and information you provide to process participation, partnerships, farming, volunteering or newsletter subscriptions. Do not provide unnecessary sensitive information.",es:"Los formularios recogen datos de contacto e información facilitada para gestionar participación, alianzas, agricultura, voluntariado o suscripciones. No facilite datos sensibles innecesarios."})}</p>
        <p className="mt-2">{t({fr:"Contactez le responsable indiqué ci-dessus pour exercer vos droits. Une vérification proportionnée de votre identité peut être nécessaire avant toute communication ou modification de données.",en:"Contact the officer above to exercise your rights. Proportionate identity verification may be needed before disclosure or modification of data.",es:"Contacte al responsable indicado para ejercer sus derechos. Puede ser necesaria una verificación proporcional de identidad antes de comunicar o modificar datos."})}</p>
        <p className="mt-2">
          <strong>{t({fr:"Responsable",en:"Privacy officer",es:"Responsable de privacidad"})}:</strong>{" "}
          Pierre Lévesque
          {" — "}
          {PROJECT_EMAIL ? (
            <a className="underline" href={`mailto:${PROJECT_EMAIL}`}>{PROJECT_EMAIL}</a>
          ) : (
            <Link className="underline" to="/contact">
              {t({fr:"coordonnées de contact",en:"contact details",es:"datos de contacto"})}
            </Link>
          )}
        </p>
      </details>
      <p>{t({fr:"Préférences de suivi facultatif",en:"Optional tracking preferences",es:"Preferencias de seguimiento opcional"})}</p>
      <p aria-live="polite" className="text-xs opacity-70">
        {choice === "granted"
          ? t({fr:"Préférence actuelle : acceptée.",en:"Current preference: accepted.",es:"Preferencia actual: aceptada."})
          : choice === "denied"
            ? t({fr:"Préférence actuelle : refusée.",en:"Current preference: declined.",es:"Preferencia actual: rechazada."})
            : t({fr:"Préférence actuelle : aucun choix facultatif enregistré.",en:"Current preference: no optional choice recorded.",es:"Preferencia actual: no hay una elección opcional registrada."})}
      </p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="rounded border px-3 py-2" aria-pressed={choice === "denied"} onClick={() => choose("denied")}>{t({fr:"Refuser / retirer",en:"Decline / withdraw",es:"Rechazar / retirar"})}</button>
        <button type="button" className="rounded border px-3 py-2" aria-pressed={choice === "granted"} onClick={() => choose("granted")}>{t({fr:"Accepter",en:"Accept",es:"Aceptar"})}</button>
      </div>
    </div>
  );
}
