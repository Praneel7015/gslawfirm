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
      { "@type": "EducationalOccupationalCredential", credentialCategory: "Bar enrolment", name: founder.barCouncil, ...(founder.enrolmentNumber ? { credentialIdentifier: founder.enrolmentNumber } : {}) },
    ],
    worksFor: organizationRef(),
    url: `${SITE_URL}/about`,
    ...(founder.photo ? { image: founder.photo } : {}),
    sameAs: [firm.linkedin, firm.googleBusinessProfile].filter(Boolean),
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
      "A solo-advocate practice in Kondapur, Hyderabad. Criminal, civil, corporate, succession and High Court matters since 2023.",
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
      "Civil Litigation",
      "Property Disputes",
      "Corporate Law",
      "Commercial Contracts",
      "Wills and Succession",
      "Probate",
      "High Court Matters",
      "Writ Petitions",
    ],
    sameAs: [firm.linkedin, firm.googleBusinessProfile].filter(Boolean),
  };
}

// ── WebSite (home, enables Google sitelinks search box if added later) ─
export function websiteSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE_ID,
    url: SITE_URL,
    name: firm.name,
    alternateName: firm.alternateNames,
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
    inLanguage: locale,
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
export function profilePageSchema(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: { "@id": PERSON_ID },
    dateCreated: routeDates.about!.updatedAt,
    dateModified: routeDates.about!.updatedAt,
  };
}

// ── @graph wrapper, multiple schemas in one script tag ─────────────
const PAGE_TYPES = new Set(["WebPage", "CollectionPage", "AboutPage", "ContactPage", "ProfilePage"]);

/**
 * Freshness and reviewer signals for service/guide pages. `Service` has no
 * dateModified/reviewedBy, so they go on a WebPage node about the service
 * (added if the page has none). English only: hi/te editions do not show
 * the visible byline yet, and schema must match what the page shows.
 */
function withReviewedPage(nodes: JsonLd[]): JsonLd[] {
  if (!SHOW_REVIEWER_BYLINE) return nodes;
  const main = nodes.find((n) => typeof n.url === "string" && (n["@type"] === "Service" || PAGE_TYPES.has(n["@type"] as string)));
  if (!main) return nodes;
  const url = new URL(main.url as string);
  if (/^\/(hi|te)(\/|$)/.test(url.pathname)) return nodes;
  const updatedAt = routeDates[url.pathname.replace(/^\//, "")]?.updatedAt;
  if (!updatedAt) return nodes;
  const review = {
    inLanguage: "en",
    dateModified: `${updatedAt}T00:00:00+05:30`,
    lastReviewed: `${updatedAt}T00:00:00+05:30`,
    reviewedBy: { "@id": PERSON_ID },
  };
  if (PAGE_TYPES.has(main["@type"] as string)) return nodes.map((n) => (n === main ? { ...n, ...review } : n));
  return [
    ...nodes,
    {
      "@type": "WebPage",
      "@id": `${url.href}#webpage`,
      url: url.href,
      name: main.name,
      isPartOf: { "@id": SITE_ID },
      about: main["@id"] ? { "@id": main["@id"] } : undefined,
      publisher: { "@id": ORG_ID },
      ...review,
    },
  ];
}

/**
 * Pages whose graph has only breadcrumbs/FAQs (hi/te guides, contact, index
 * pages) get a page node built from the last breadcrumb, so every page ties
 * back to the shared organization entity and states its language.
 */
function withPageNode(nodes: JsonLd[]): JsonLd[] {
  const hasMain = nodes.some((n) => n["@type"] === "Service" || n["@type"] === "Article" || n["@type"] === "Dataset" || PAGE_TYPES.has(n["@type"] as string));
  const crumbs = nodes.find((n) => n["@type"] === "BreadcrumbList")?.itemListElement as { name: string; item: string }[] | undefined;
  const current = crumbs?.at(-1);
  if (hasMain || !current) return nodes;
  const url = new URL(current.item);
  const locale = url.pathname.match(/^\/(hi|te)(?=\/|$)/)?.[1] ?? "en";
  const route = url.pathname.replace(/^\/(hi|te)(?=\/|$)/, "") || "/";
  const type = route === "/contact" ? "ContactPage" : route === "/practice" || route === "/resources" ? "CollectionPage" : "WebPage";
  return [
    ...nodes,
    {
      "@type": type,
      "@id": `${url.href}#webpage`,
      url: url.href,
      name: current.name,
      inLanguage: locale,
      isPartOf: { "@id": SITE_ID },
      publisher: { "@id": ORG_ID },
      ...(type === "ContactPage" ? { about: { "@id": ORG_ID } } : {}),
    },
  ];
}

export function graphSchema(nodes: JsonLd[]): JsonLd {
  nodes = withReviewedPage(withPageNode(nodes));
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
    ...(SHOW_REVIEWER_BYLINE ? { author: { "@id": PERSON_ID }, reviewedBy: { "@id": PERSON_ID } } : {}),
    publisher: { "@id": ORG_ID },
  };
}
