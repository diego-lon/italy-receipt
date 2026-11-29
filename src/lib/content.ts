import type { MDXContent } from "mdx/types";
import type { Locale } from "./i18n/config";
import { guideIds, type GuideId } from "./routes";

export interface ContentMeta {
  title: string;
  /** Optional concise <title> override (rendered with "| ItalyReceipt") when the page H1 (`title`) differs. */
  seoTitle?: string;
  description: string;
  /** ISO date (yyyy-mm-dd) of original publication, when reliably known. */
  published?: string;
  /** ISO date (yyyy-mm-dd) of the last content review. */
  updated: string;
  readingMinutes?: number;
}

export interface ContentModule {
  default: MDXContent;
  meta: ContentMeta;
}

type Loader = () => Promise<ContentModule>;

// `@types/mdx` only types the default export; every content file also exports `meta`.
const mdx = (loader: () => Promise<unknown>) => loader as Loader;

// Explicit, exhaustive import map: every supported locale must have its own MDX source (no silent English fallback).
const guides: Record<GuideId, Record<Locale, Loader>> = {
  "freelance-without-vat": {
    en: mdx(() => import("@/content/guides/freelance-without-vat/en.mdx")),
    it: mdx(() => import("@/content/guides/freelance-without-vat/it.mdx")),
    es: mdx(() => import("@/content/guides/freelance-without-vat/es.mdx")),
    fr: mdx(() => import("@/content/guides/freelance-without-vat/fr.mdx")),
    de: mdx(() => import("@/content/guides/freelance-without-vat/de.mdx")),
  },
  "how-to-invoice": {
    en: mdx(() => import("@/content/guides/how-to-invoice/en.mdx")),
    it: mdx(() => import("@/content/guides/how-to-invoice/it.mdx")),
    es: mdx(() => import("@/content/guides/how-to-invoice/es.mdx")),
    fr: mdx(() => import("@/content/guides/how-to-invoice/fr.mdx")),
    de: mdx(() => import("@/content/guides/how-to-invoice/de.mdx")),
  },
  "limit-5000": {
    en: mdx(() => import("@/content/guides/limit-5000/en.mdx")),
    it: mdx(() => import("@/content/guides/limit-5000/it.mdx")),
    es: mdx(() => import("@/content/guides/limit-5000/es.mdx")),
    fr: mdx(() => import("@/content/guides/limit-5000/fr.mdx")),
    de: mdx(() => import("@/content/guides/limit-5000/de.mdx")),
  },
  "receipt-template": {
    en: mdx(() => import("@/content/guides/receipt-template/en.mdx")),
    it: mdx(() => import("@/content/guides/receipt-template/it.mdx")),
    es: mdx(() => import("@/content/guides/receipt-template/es.mdx")),
    fr: mdx(() => import("@/content/guides/receipt-template/fr.mdx")),
    de: mdx(() => import("@/content/guides/receipt-template/de.mdx")),
  },
  foreigners: {
    en: mdx(() => import("@/content/guides/foreigners/en.mdx")),
    it: mdx(() => import("@/content/guides/foreigners/it.mdx")),
    es: mdx(() => import("@/content/guides/foreigners/es.mdx")),
    fr: mdx(() => import("@/content/guides/foreigners/fr.mdx")),
    de: mdx(() => import("@/content/guides/foreigners/de.mdx")),
  },
};

const privacy: Record<Locale, Loader> = {
  en: mdx(() => import("@/content/legal/privacy/en.mdx")),
  it: mdx(() => import("@/content/legal/privacy/it.mdx")),
  es: mdx(() => import("@/content/legal/privacy/es.mdx")),
  fr: mdx(() => import("@/content/legal/privacy/fr.mdx")),
  de: mdx(() => import("@/content/legal/privacy/de.mdx")),
};

function pick(loaders: Record<Locale, Loader>, locale: Locale, documentId: string) {
  const loader = loaders[locale];
  if (!loader) throw new Error(`Missing localized MDX content for "${documentId}" (${locale})`);
  return loader();
}

export function loadGuide(id: GuideId, locale: Locale) {
  return pick(guides[id], locale, `guides/${id}`);
}

export function loadPrivacy(locale: Locale) {
  return pick(privacy, locale, "legal/privacy");
}

export async function loadGuideMetas(locale: Locale) {
  return Promise.all(guideIds.map(async (id) => ({ id, meta: (await loadGuide(id, locale)).meta })));
}
