import { Link } from "@tanstack/react-router";
import { useId, useState } from "react";
import { ArrowUpRight, Mail, CircleHelp } from "lucide-react";
import { useI18n } from "@/i18n";
import { UI } from "@/content/site";
import { whatsappLink, emailLink, type WhatsAppContext } from "@/lib/contact";
import { cn } from "@/lib/utils";

function WhatsAppGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("h-5 w-5 fill-current", className)}>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.94.52 3.76 1.42 5.32L2 22l4.98-1.58a9.8 9.8 0 0 0 5.06 1.4h.01c5.43 0 9.83-4.4 9.83-9.84C21.88 6.4 17.47 2 12.04 2Zm0 17.96h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.05.97.98-2.97-.2-.31a8.06 8.06 0 0 1-1.24-4.3c0-4.5 3.66-8.16 8.17-8.16 2.18 0 4.23.85 5.77 2.4a8.1 8.1 0 0 1 2.39 5.77c0 4.5-3.66 8.16-8.17 8.16Zm4.48-6.11c-.25-.13-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.13-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.46-1.37-1.7-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.25-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.25 1.03.4 1.38.51.58.19 1.1.16 1.52.1.46-.07 1.45-.59 1.66-1.17.2-.57.2-1.06.14-1.16-.06-.11-.22-.17-.47-.3Z" />
    </svg>
  );
}

export function WhatsAppButton({
  context = "general",
  className,
  label,
  variant = "solid",
}: {
  context?: WhatsAppContext;
  className?: string;
  label?: string;
  variant?: "solid" | "outline";
}) {
  const { t } = useI18n();
  const href = whatsappLink(context);
  const text = label ?? t(UI.whatsapp);
  const cls = cn(
    "eyebrow inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full px-6 py-3.5 transition-colors",
    variant === "solid"
      ? "bg-secondary text-secondary-foreground hover:bg-secondary/90"
      : "border border-current/35 hover:bg-current/10",
    className,
  );

  if (!href) {
    // Do not advertise a working WhatsApp transport when no verified
    // project phone number has been configured.
    return (
      <Link to="/participate" className={cls}>
        <ArrowUpRight className="h-5 w-5" aria-hidden />
        {t({ en: "Explore participation options", es: "Explorar formas de participar", fr: "Voir les possibilités de participation" })}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      <WhatsAppGlyph />
      {text}
    </a>
  );
}

export function EmailButton({ subject, className }: { subject?: string; className?: string }) {
  const { t } = useI18n();
  const href = emailLink(subject);
  const cls = cn(
    "eyebrow inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full border border-current/35 px-6 py-3.5 transition-colors hover:bg-current/10",
    className,
  );
  if (!href) {
    return (
      <Link to="/contact" className={cls}>
        <Mail className="h-5 w-5" aria-hidden />
        {t({ en: "View contact options", es: "Ver opciones de contacto", fr: "Voir les options de contact" })}
      </Link>
    );
  }
  return (
    <a href={href} className={cls}>
      {t(UI.email)}
    </a>
  );
}

export function WhatsAppFloat() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const href = whatsappLink("general");
  const label = t({ en: "Help and contact", es: "Ayuda y contacto", fr: "Aide et contact" });
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-2"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          event.currentTarget.querySelector("button")?.focus();
        }
      }}>
      <button type="button" aria-expanded={open} aria-controls={panelId} aria-label={label}
        onClick={() => setOpen(!open)}
        className="order-last flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-[var(--shadow-plate)] focus-visible:outline-2 focus-visible:outline-offset-2">
        <CircleHelp aria-hidden className="h-6 w-6" />
      </button>
      <section id={panelId} hidden={!open} aria-label={label}
        className="w-72 max-w-full rounded-xl border border-input bg-background p-4 text-foreground shadow-lg">
        <h2 className="mb-2 font-semibold">{label}</h2>
        <div className="flex flex-col gap-2">
          <Link to="/participate" onClick={() => setOpen(false)} className="min-h-11 rounded border border-input p-2">
            {t({ en: "Participation options", es: "Formas de participar", fr: "Possibilités de participation" })}
          </Link>
          <Link to="/contact" onClick={() => setOpen(false)} className="min-h-11 rounded border border-input p-2">
            {t({ en: "Contact options", es: "Opciones de contacto", fr: "Options de contact" })}
          </Link>
          <Link to="/journal" onClick={() => setOpen(false)} className="min-h-11 rounded border border-input p-2">
            {t({ en: "Field journal", es: "Diario de campo", fr: "Carnet de terrain" })}
          </Link>
          <Link to="/transparency" onClick={() => setOpen(false)} className="min-h-11 rounded border border-input p-2">
            {t({ en: "Project status and evidence", es: "Estado y evidencias del proyecto", fr: "État et preuves du projet" })}
          </Link>
          {href && <a href={href} target="_blank" rel="noreferrer" className="min-h-11 rounded border border-input p-2">{t(UI.whatsapp)}</a>}
        </div>
      </section>
    </div>
  );
}
