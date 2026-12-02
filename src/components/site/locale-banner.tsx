"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, X } from "lucide-react";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { pageFromPath, pathFor } from "@/lib/routes";

const DISMISS_KEY = "ir-locale-banner-dismissed";

const prompts: Record<Locale, { text: string; action: string; dismiss: string }> = {
  it: { text: "Vuoi vedere questa pagina in italiano?", action: "Passa all'italiano", dismiss: "Chiudi" },
  en: { text: "Prefer this page in English?", action: "Switch to English", dismiss: "Close" },
  es: { text: "¿Prefieres ver esta página en español?", action: "Cambiar a español", dismiss: "Cerrar" },
  fr: { text: "Préférez-vous voir cette page en français ?", action: "Passer en français", dismiss: "Fermer" },
  de: { text: "Möchten Sie diese Seite auf Deutsch sehen?", action: "Zu Deutsch wechseln", dismiss: "Schließen" },
};

function detectPreferredLocale(current: Locale): Locale | null {
  try {
    if (sessionStorage.getItem(DISMISS_KEY) === "1") return null;
  } catch {
    // Ignore storage restrictions.
  }
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of candidates) {
    const code = tag?.slice(0, 2).toLowerCase();
    if (code && isLocale(code)) {
      return code === current ? null : code;
    }
  }
  return null;
}

/** Non-blocking, zero-CLS language suggestion when browser language differs from page locale. */
export function LocaleBanner({ locale }: { locale: Locale }) {
  const [suggested, setSuggested] = useState<Locale | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    setSuggested(detectPreferredLocale(locale));
  }, [locale]);

  if (!suggested) return null;

  const page = pageFromPath(pathname)?.page ?? { type: "home" as const };
  const href = pathFor(suggested, page);
  const copy = prompts[suggested];

  const dismiss = () => {
    setSuggested(null);
    try {
      sessionStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Ignore storage restrictions.
    }
  };

  return (
    <aside
      lang={suggested}
      aria-label={copy.text}
      className="fixed right-4 bottom-4 z-40 flex max-w-sm items-center gap-3 rounded-xl border border-border bg-card/95 px-4 py-3 text-sm shadow-lg backdrop-blur-md"
    >
      <Globe aria-hidden className="size-4 shrink-0 text-primary" />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-muted-foreground">{copy.text}</span>
        <Link
          href={href}
          hrefLang={suggested}
          lang={suggested}
          onClick={dismiss}
          className="font-semibold text-primary underline-offset-4 hover:underline"
        >
          {copy.action}
        </Link>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label={copy.dismiss}
        className="ml-auto rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <X className="size-4" aria-hidden />
      </button>
    </aside>
  );
}
