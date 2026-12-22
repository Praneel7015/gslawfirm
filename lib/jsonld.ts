/**
 * Typed JSON-LD schema builders (schema.org vocabulary).
 *
 * Each builder returns a plain object that the <JsonLd /> component
 * serialises into a <script type="application/ld+json"> tag. The
 * shapes here follow schema.org's published types loosely, schema.org
 * is open-world (extra keys are fine; missing ones degrade gracefully)
 * so we don't enforce strict typing beyond what Google's Rich Results
 * test cares about.
 *
 * Build-prompt §6 specifies the required schemas; this module covers:
 *   - LegalService (home)
 *   - LocalBusiness with @type LegalService (home, ties into Google Business Profile)
 *   - Person (founder)
 *   - Service (each practice detail page)
 *   - BreadcrumbList (where applicable)
 *
 * All `@id` values are absolute URLs so different schemas on different
 * pages can cross-reference the same canonical entity (the firm, the
 * founder).
 */

import { REVIEWED_ROUTES } from "@/lib/reviewed-routes";
import { firm } from "@/content/firm";
import { founder, SHOW_REVIEWER_BYLINE } from "@/content/founder";
import { SITE_URL } from "@/lib/site";
import { routeDates } from "@/content/route-dates";
import { practiceAreas, type PracticeArea } from "@/content/practice-areas";
import type { ServiceFaq } from "@/content/service-faqs";

export const ORG_ID = `${SITE_URL}/#organization`;
export const PERSON_ID = `${SITE_URL}/about#founder`;
const PLACE_ID = `${SITE_URL}/#place`;
const SITE_ID = `${SITE_URL}/#website`;

type JsonLd = Record<string, unknown>;

export function organizationRef(): JsonLd {
  return { "@id": ORG_ID };
}

// ── Postal address (reused by every business-level schema) ──────────
function postalAddress(): JsonLd {
  return {
    "@type": "PostalAddress",
    streetAddress: `${firm.address.line1}, ${firm.address.line2}`,
    addressLocality: firm.address.city,
    addressRegion: firm.address.region,
    postalCode: firm.address.postalCode,
    addressCountry: firm.address.country,
  };
}

function geoCoordinates(): JsonLd {
  return {
    "@type": "GeoCoordinates",
    latitude: firm.geo.lat,
    longitude: firm.geo.lng,
  };
}

function openingHoursSpecification(): JsonLd {
  return {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "10:00",
    closes: "18:00",
  };
}

// ── Person (founder) ────────────────────────────────────────────────
export function personSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: founder.shortName,
    alternateName: [founder.name, "Sunitha Sindhole"],
    honorificPrefix: "Adv.",
    jobTitle: "Advocate",
    description: founder.bioParagraphs.join(" "),
    alumniOf: {
      "@type": "EducationalOrganization",
      name: founder.education,
    },
    knowsLanguage: founder.languages,
    knowsAbout: practiceAreas.map((area) => area.name),
    memberOf: { "@type": "Organization", name: "Bar Council of Telangana" },
    hasCredential: [
      { "@type": "EducationalOccupationalCredential", credentialCategory: "LL.B", name: "Bachelor of Laws" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "LL.M", name: "Master of Laws" },
      { "@type": "EducationalOccupationalCredential", credentialCategory: "Bar enrolment", name: founder.barCouncil, identifier: founder.enrolmentNumber },
    ],
    worksFor: organizationRef(),
    url: `${SITE_URL}/about`,
    ...(founder.photo ? { image: founder.photo } : {}),
    sameAs: [firm.linkedin],
  };
}

// ── LocalBusiness ⊂ LegalService (home) ─────────────────────────────
//
// Per build-prompt: "LocalBusiness with @type LegalService, important
// for Google Business Profile linking." We emit a single combined
// node typed as LegalService (LegalService inherits from LocalBusiness
// in schema.org's tree), which Google parses identically.
export function legalServiceSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "@id": ORG_ID,
    name: firm.name,
    alternateName: firm.alternateNames,
    legalName: firm.name,
    description:
      `${firm.name} is a solo practice founded by ${founder.name} in Kondapur, Hyderabad, in ${firm.established}.`,
    foundingDate: String(firm.established),
    url: SITE_URL,
    logo: `${SITE_URL}/logo-square.jpeg`,
    image: `${SITE_URL}/logo-banner.jpeg`,
    telephone: firm.phoneE164,
    email: firm.publicEmail,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: firm.phoneE164,
      email: firm.publicEmail,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "te", "hi"],
    },
    address: postalAddress(),
    geo: geoCoordinates(),
    hasMap: firm.mapsUrl,
    openingHoursSpecification: openingHoursSpecification(),
    areaServed: firm.areasServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    founder: { "@id": PERSON_ID },
    employee: { "@id": PERSON_ID },
    knowsAbout: [
      "Criminal Litigation",
      "Bail Applications",
      "Family Law",
      "Banking and Financial Disputes",
      "Civil Litigation",
      "Property Disputes",
      "Corporate Law",
      "Commercial Contracts",
      "Wills and Succession",
      "Probate",
      "High Court Matters",
      "Writ Petitions",
    ],
    sameAs: [firm.googleBusinessProfile],
  };
}

// The website and the practice share a name. Personal aliases belong to the founder.
export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE_URL,
    name: firm.name,
    alternateName: [...firm.alternateNames, new URL(SITE_URL).hostname],
    publisher: { "@id": ORG_ID },
    inLanguage: ["en", "te", "hi"],
  };
}

// ── Place (used for contact page) ───────────────────────────────────
export function placeSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": PLACE_ID,
    name: `${firm.name} office`,
    address: postalAddress(),
    geo: geoCoordinates(),
    hasMap: firm.mapsUrl,
  };
}

// ── Service (per practice page) ─────────────────────────────────────
export function serviceSchema(area: PracticeArea, locale: string): JsonLd {
  const url =
    locale === "en"
      ? `${SITE_URL}/practice/${area.slug}`
      : `${SITE_URL}/${locale}/practice/${area.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: area.name,
    name: area.name,
    description: area.oneLine,
    url,
    provider: { "@id": ORG_ID },
    areaServed: firm.areasServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${area.name}, what we handle`,
      itemListElement: area.handle.map((h, i) => ({
        "@type": "Offer",
        position: i + 1,
        itemOffered: {
          "@type": "Service",
          name: h,
        },
      })),
    },
  };
}

// ── BreadcrumbList ──────────────────────────────────────────────────
export function breadcrumbSchema(
  items: Array<{ name: string; url: string }>,
): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

// ── FAQPage ─────────────────────────────────────────────────────────
export function faqPageSchema(items: readonly ServiceFaq[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

// ── HowTo (procedure and format guide pages) ───────────────────────
export function howToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: ReadonlyArray<{ name: string; text: string }>;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

// ── ProfilePage (about page, E-E-A-T signal) ───────────────────────
export function profilePageSchema(url: string): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${url}#webpage`,
    url,
    name: founder.name,
    isPartOf: { "@id": SITE_ID },
    publisher: organizationRef(),
    mainEntity: { "@id": PERSON_ID },
    dateCreated: "2026-06-20",
    dateModified: routeDates.about!.updatedAt,
  };
}

// ── @graph wrapper, multiple schemas in one script tag ─────────────
const PAGE_TYPES = new Set(["WebPage", "CollectionPage", "AboutPage", "ContactPage", "ProfilePage"]);
/** Types that may carry inLanguage (CreativeWork and its subtypes we emit). */
const LANGUAGE_TYPES = new Set([...PAGE_TYPES, "WebSite", "Article", "BlogPosting", "FAQPage", "HowTo", "Dataset"]);

/** inLanguage is a CreativeWork property: drop it from Service, Place, etc. */
function stripEntityLanguage(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stripEntityLanguage);
  if (!value || typeof value !== "object") return value;
  const node = Object.fromEntries(
    Object.entries(value as JsonLd).map(([key, inner]) => [key, stripEntityLanguage(inner)]),
  );
  if ("inLanguage" in node && !LANGUAGE_TYPES.has(node["@type"] as string)) delete node.inLanguage;
  return node;
}

function localeOf(url: string): string {
  return new URL(url).pathname.match(/^\/(hi|te)(?=\/|$)/)?.[1] ?? "en";
}

/**
 * Every page gets a WebPage-type node: it states the page language, ties the
 * page to the site and the firm, and carries the reviewer for articles. Built
 * from the page's main entity (Service, Article, Dataset) or, failing that,
 * from the last breadcrumb, which is always the current page.
 */
function withPageNode(nodes: JsonLd[]): JsonLd[] {
  if (nodes.some((n) => PAGE_TYPES.has(n["@type"] as string))) return nodes;
  const main = nodes.find((n) => ["Service", "Article", "Dataset"].includes(n["@type"] as string) && typeof n.url === "string");
  const crumbs = nodes.find((n) => n["@type"] === "BreadcrumbList")?.itemListElement as { name: string; item: string }[] | undefined;
  const url = (main?.url as string | undefined) ?? crumbs?.at(-1)?.item;
  if (!url) return nodes;
  const route = new URL(url).pathname.replace(/^\/(hi|te)(?=\/|$)/, "") || "/";
  const type = route === "/contact" ? "ContactPage" : route === "/practice" || route === "/resources" ? "CollectionPage" : "WebPage";
  const isArticle = main?.["@type"] === "Article";
  return [
    ...nodes,
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name: (main?.headline ?? main?.name ?? crumbs?.at(-1)?.name) as string,
      inLanguage: localeOf(url),
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      ...(main?.["@id"] ? { mainEntity: { "@id": main["@id"] } } : {}),
      ...(type === "ContactPage" ? { about: { "@id": ORG_ID } } : {}),
      ...(isArticle && SHOW_REVIEWER_BYLINE
        ? { reviewedBy: { "@id": PERSON_ID }, lastReviewed: main.dateModified }
        : {}),
    },
  ];
}

/** Define the shared firm and person wherever the page refers to them, so the @ids resolve. */
function withReferencedEntities(nodes: JsonLd[]): JsonLd[] {
  const defines = (id: string) => nodes.some((n) => n["@id"] === id && n["@type"]);
  const refers = (id: string) => JSON.stringify(nodes).includes(`"${id}"`);
  if (refers(ORG_ID) && !defines(ORG_ID)) nodes = [...nodes, legalServiceSchema()];
  if (refers(PERSON_ID) && !defines(PERSON_ID)) nodes = [...nodes, personSchema()];
  return nodes;
}

/**
 * English service/guide pages show "Reviewed by … · Last updated …"
 * (components/sections/ReviewByline.tsx); mirror it on the page node. hi/te
 * editions do not show the byline yet, so they get no reviewer fields.
 */
function withReviewFields(nodes: JsonLd[]): JsonLd[] {
  if (!SHOW_REVIEWER_BYLINE) return nodes;
  return nodes.map((node) => {
    if (!PAGE_TYPES.has(node["@type"] as string) || typeof node.url !== "string" || node.reviewedBy) return node;
    if (localeOf(node.url) !== "en") return node;
    const route = new URL(node.url).pathname.replace(/^\//, "");
    if (!REVIEWED_ROUTES.has(route)) return node;
    const updatedAt = routeDates[route]?.updatedAt;
    if (!updatedAt) return node;
    const stamp = `${updatedAt}T00:00:00+05:30`;
    return { ...node, dateModified: stamp, lastReviewed: stamp, reviewedBy: { "@id": PERSON_ID } };
  });
}

export function graphSchema(nodes: JsonLd[]): JsonLd {
  nodes = withReferencedEntities(withReviewFields(withPageNode(nodes.map((n) => stripEntityLanguage(n) as JsonLd))));
  return {
    "@context": "https://schema.org",
    "@graph": nodes.map((n) => {
      // Strip per-node @context inside @graph, schema.org spec.
      const { "@context": _unused, ...rest } = n as { "@context"?: string };
      void _unused;
      return rest;
    }),
  };
}

/** Attribute articles to the publishing organisation; no unverified personal byline. */
export function articleSchema(article: import("@/content/resources").ResourceArticle, locale: string) {
  const path = `/resources/${article.slug}`;
  const url = `${SITE_URL}${locale === "en" ? "" : `/${locale}`}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: article.title,
    description: article.description,
    inLanguage: locale,
    datePublished: `${article.publishedAt}T00:00:00+05:30`,
    dateModified: `${article.updatedAt}T00:00:00+05:30`,
    mainEntityOfPage: url,
    url,
    image: `${url}/opengraph-image`,
    // reviewedBy lives on the WebPage node graphSchema adds (WebPage, not
    // Article, defines it). No author: articles do not record one.
    publisher: { "@id": ORG_ID },
  };
}
