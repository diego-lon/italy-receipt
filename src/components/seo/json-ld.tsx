import { absoluteUrl } from "@/lib/routes";
import { site } from "@/lib/site";

export const organizationId = `${absoluteUrl("/")}#organization`;
export const websiteId = `${absoluteUrl("/")}#website`;

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: site.name,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon-512.png"),
      width: 512,
      height: 512,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    url: absoluteUrl("/"),
    publisher: { "@id": organizationId },
  };
}

/** Structured data as an inline JSON-LD script (`<` escaped so content can't close the tag). */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
