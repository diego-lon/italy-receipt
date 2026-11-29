import { readFileSync } from "node:fs";
import path from "node:path";
import type { Locale } from "./i18n/config";
import type { GuideId } from "./routes";
import { extractToc } from "./toc";

const contentRoot = path.join(process.cwd(), "src", "content");

/** Table of contents of a guide, read strictly from its localized MDX source at build time. */
export function guideToc(id: GuideId, locale: Locale) {
  const file = path.join(contentRoot, "guides", id, `${locale}.mdx`);
  return extractToc(readFileSync(file, "utf8"));
}
