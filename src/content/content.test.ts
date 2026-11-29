import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createElement, Fragment, type ReactNode } from "react";
import * as runtime from "react/jsx-runtime";
import { renderToStaticMarkup } from "react-dom/server";
import { evaluate } from "@mdx-js/mdx";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { describe, expect, it } from "vitest";
import { loadGuide, loadPrivacy, type ContentMeta } from "@/lib/content";
import { guideToc } from "@/lib/content-source";
import { locales, type Locale } from "@/lib/i18n/config";
import { absoluteUrl, guideIds, guideSlugs, pathFor, slugPagesFor } from "@/lib/routes";
import { extractToc } from "@/lib/toc";

const contentDir = fileURLToPath(new URL(".", import.meta.url));
const repoRoot = path.resolve(contentDir, "..", "..");

const documents = [...guideIds.map((id) => `guides/${id}`), "legal/privacy"];

const calloutTypes = new Set(["info", "tip", "warning", "example"]);

/** Stand-ins for the real MDX components that also validate their props. */
const components = {
  Callout({ type, title, children }: { type?: string; title?: string; children: ReactNode }) {
    if (type !== undefined && !calloutTypes.has(type)) throw new Error(`Unknown Callout type "${type}"`);
    if (title !== undefined && !title.trim()) throw new Error("Empty Callout title");
    return createElement("aside", null, children);
  },
  GeneratorCta(props: Record<string, unknown>) {
    if (Object.keys(props).length > 0) throw new Error("GeneratorCta takes no props");
    return createElement(Fragment);
  },
};

function internalPaths(locale: Locale) {
  const home = pathFor(locale, { type: "home" });
  return new Set([
    home,
    `${home}#generator`,
    `${home}#faq`,
    ...slugPagesFor(locale).map(({ page }) => pathFor(locale, page)),
  ]);
}

async function evaluateMdxFile(relativePath: string) {
  const source = readFileSync(`${contentDir}${relativePath}`, "utf8");
  const mod = await evaluate(source, { ...runtime, remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] });
  return { source, mod, meta: mod.meta as ContentMeta };
}

describe.each(locales)("%s content", (locale) => {
  const allowed = internalPaths(locale);

  it.each(documents)(`%s/${locale}.mdx`, async (document) => {
    const { source, mod, meta } = await evaluateMdxFile(`${document}/${locale}.mdx`);

    expect(meta.title.length, "meta.title length").toBeGreaterThanOrEqual(10);
    expect(meta.title.length, "meta.title length").toBeLessThanOrEqual(70);
    if (meta.seoTitle !== undefined) {
      expect(meta.seoTitle.length, "meta.seoTitle length").toBeGreaterThanOrEqual(10);
      expect(meta.seoTitle.length, "meta.seoTitle length").toBeLessThanOrEqual(60);
    }
    expect(meta.description.length, "meta.description length").toBeGreaterThanOrEqual(110);
    expect(meta.description.length, "meta.description length").toBeLessThanOrEqual(170);
    if (meta.published !== undefined) {
      expect(meta.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
    expect(meta.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(meta.readingMinutes).toBeGreaterThan(0);

    if (locale !== "en") {
      const enDoc = await evaluateMdxFile(`${document}/en.mdx`);
      expect(meta.title, "localized title must not duplicate English").not.toBe(enDoc.meta.title);
      expect(meta.description, "localized description must not duplicate English").not.toBe(enDoc.meta.description);
    }

    const html = renderToStaticMarkup(createElement(mod.default, { components }));
    expect(html, "the page template renders the H1").not.toContain("<h1");
    expect(html).toContain("<h2");

    const h2Ids = [...html.matchAll(/<h2 id="([^"]+)"/g)].map((match) => match[1]);
    expect(extractToc(source).map((entry) => entry.id), "table of contents ids").toEqual(h2Ids);

    if (document.startsWith("guides/")) {
      const guideId = document.slice("guides/".length) as (typeof guideIds)[number];
      expect(guideToc(guideId, locale).map((entry) => entry.id), "guideToc matches rendered H2 ids").toEqual(h2Ids);
    }

    const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((match) => match[1]));
    const anchors = [...html.matchAll(/href="#([^"]*)"/g)].map((match) => match[1]);
    expect(anchors.filter((id) => !ids.has(decodeURIComponent(id))), "in-page anchors").toEqual([]);

    const links = [...html.matchAll(/href="([^"]*)"/g)].map((match) => match[1].replaceAll("&amp;", "&"));
    const broken = links.filter((href) => {
      if (/^(https?:|mailto:)/.test(href)) return false;
      const target = href.includes("#") && !allowed.has(href) ? href.slice(0, href.indexOf("#")) : href;
      return !allowed.has(target);
    });
    expect(broken, `internal links must be existing /${locale} pages with a trailing slash`).toEqual([]);

    if (document.startsWith("guides/")) {
      const homeHref = pathFor(locale, { type: "home" });
      expect(links, "every guide links to its localized homepage").toContain(homeHref);
    }
  });
});

describe("runtime MDX loader (src/lib/content.ts)", () => {
  it("loads distinct localized metadata for every guide and privacy page without falling back to English", async () => {
    for (const id of guideIds) {
      const enMod = await loadGuide(id, "en");
      for (const locale of locales) {
        const mod = await loadGuide(id, locale);
        const disk = await evaluateMdxFile(`guides/${id}/${locale}.mdx`);
        expect(mod.meta).toEqual(disk.meta);
        if (locale !== "en") {
          expect(mod.meta.title).not.toBe(enMod.meta.title);
          expect(mod.meta.description).not.toBe(enMod.meta.description);
          expect(mod.default).not.toBe(enMod.default);
        }
      }
    }

    const enPrivacy = await loadPrivacy("en");
    for (const locale of locales) {
      const mod = await loadPrivacy(locale);
      const disk = await evaluateMdxFile(`legal/privacy/${locale}.mdx`);
      expect(mod.meta).toEqual(disk.meta);
      if (locale !== "en") {
        expect(mod.meta.title).not.toBe(enPrivacy.meta.title);
        expect(mod.meta.description).not.toBe(enPrivacy.meta.description);
        expect(mod.default).not.toBe(enPrivacy.default);
      }
    }
  });

  it("throws explicitly on an unsupported locale instead of falling back to English", () => {
    expect(() => loadGuide("how-to-invoice", "pt" as Locale)).toThrow(/Missing localized MDX content/);
    expect(() => loadPrivacy("pt" as Locale)).toThrow(/Missing localized MDX content/);
  });
});

describe("legacy .html redirect stubs", () => {
  it.each(guideIds)("preserves /en/%s.html with canonical and meta-refresh to trailing-slash route", (id) => {
    const slug = guideSlugs[id].en;
    const html = readFileSync(path.join(repoRoot, "public", "en", `${slug}.html`), "utf8");
    const targetUrl = absoluteUrl(pathFor("en", { type: "guide", id }));
    expect(html).toContain(`<link rel="canonical" href="${targetUrl}" />`);
    expect(html).toContain(`<meta http-equiv="refresh" content="0; url=${targetUrl}" />`);
    expect(html).not.toContain("noindex");
  });
});
