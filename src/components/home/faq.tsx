import type { ReactNode } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Dictionary } from "@/lib/i18n";
import { SectionHeading } from "./section-heading";

const markdownLinkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

/** Renders `[label](/path/)` segments as crawlable internal links while keeping plain text untouched. */
function renderAnswer(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(markdownLinkPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));
    const [, label, href] = match;
    parts.push(
      <Link
        key={`${index}-${href}`}
        href={href}
        className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
      >
        {label}
      </Link>,
    );
    lastIndex = index + match[0].length;
  }
  if (lastIndex === 0) return text;
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

/** Strips `[label](/path/)` markdown syntax so JSON-LD `Answer.text` matches visible DOM text 1:1. */
export function plainFaqAnswer(text: string) {
  return text.replace(markdownLinkPattern, "$1");
}

/** Native <details> keeps every answer in the static HTML (crawlable, works without JavaScript). */
export function Faq({ t }: { t: Dictionary["faq"] }) {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <SectionHeading id="faq-title" title={t.title} className="mx-auto text-center" />
      <div className="mt-10 divide-y rounded-2xl border bg-card shadow-xs">
        {t.items.map((item) => (
          <details key={item.q} name="faq" className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left font-semibold text-foreground outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3>{item.q}</h3>
              <Plus
                aria-hidden
                className="size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-45 motion-reduce:transition-none"
              />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-muted-foreground sm:px-6">{renderAnswer(item.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function faqJsonLd(t: Dictionary["faq"]) {
  return {
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: plainFaqAnswer(item.a) },
    })),
  };
}
