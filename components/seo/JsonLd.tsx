/**
 * Renders one or more schema.org objects as a JSON-LD <script>.
 *
 * Pass `locale` to stamp `inLanguage` on the page's content nodes
 * (pages, articles, FAQs, HowTos, datasets). Entity nodes such as
 * Organization, Person, Place and BreadcrumbList are left alone, since
 * inLanguage is not a property of those types.
 *
 * Renders nothing if `data` is falsy so it's safe to spread
 * conditionally rendered nodes.
 */
const CONTENT_TYPES = new Set([
  "WebPage", "CollectionPage", "AboutPage", "ContactPage", "ProfilePage",
  "Article", "BlogPosting", "FAQPage", "HowTo", "Dataset",
]);

function stamp(node: unknown, locale: string): unknown {
  if (!node || typeof node !== "object") return node;
  const record = node as Record<string, unknown>;
  return CONTENT_TYPES.has(record["@type"] as string) && !record.inLanguage
    ? { ...record, inLanguage: locale }
    : record;
}

export function JsonLd({ data, locale }: { data: Record<string, unknown> | null; locale?: string }) {
  if (!data) return null;
  const output = !locale
    ? data
    : Array.isArray(data["@graph"])
      ? { ...data, "@graph": (data["@graph"] as unknown[]).map((n) => stamp(n, locale)) }
      : stamp(data, locale);
  return (
    <script
      type="application/ld+json"
      // schema.org strings are trusted (we author them); React's escaper
      // would mangle the @context URLs. dangerouslySetInnerHTML is the
      // standard pattern for JSON-LD in React.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(output) }}
    />
  );
}
