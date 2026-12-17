import { useI18n } from "@/i18n";
import {
  CONSENT_COPY,
  CONSENT_HEADING,
  CONSENT_REQUIRED,
  type ConsentMode,
} from "@/lib/privacy-consent";

export const CONSENT_FIELD_NAME = "cubafood-purpose-consent";

export function ConsentFields({ mode }: { mode: ConsentMode }) {
  const { t, lang } = useI18n();
  return (
    <fieldset key={mode + "-" + lang} className="rounded-md border border-input p-4">
      <legend className="px-1 text-sm font-semibold">{t(CONSENT_HEADING)}</legend>
      <label className="mt-2 flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          name={CONSENT_FIELD_NAME}
          required
          className="mt-1 h-4 w-4 shrink-0"
        />
        <span>
          {t(CONSENT_COPY[mode])}
          <span className="mt-1 block text-xs opacity-60">{t(CONSENT_REQUIRED)}</span>
        </span>
      </label>
    </fieldset>
  );
}

export function readConsentChoice(form: HTMLFormElement) {
  const field = form.elements.namedItem(CONSENT_FIELD_NAME);
  return field instanceof HTMLInputElement && field.type === "checkbox" && field.checked;
}
