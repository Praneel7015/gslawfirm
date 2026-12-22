import type { Metadata } from "next";

import { firm } from "@/content/firm";
import { routing, type Locale } from "@/i18n/routing";
import { SITE_URL } from "./site";

/**
 * Build per-page `alternates` for the `Metadata` export of a page.
 *
 * - `canonical` points at the current locale's own URL.
 * - `languages` includes one entry per locale plus an `x-default`
 *   pointing back to the English path.
 *
 * `path` is the path without locale prefix, starting with "/". For
 * the home page, pass "/".
 */
export function alternatesFor(
  path: string,
  locale: Locale,
): Metadata["alternates"] {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const en = clean ? `/${clean}` : "/";
  const canonical =
    locale === routing.defaultLocale
      ? en
      : clean
        ? `/${locale}/${clean}`
        : `/${locale}`;

  const languages: Record<string, string> = {
    "x-default": en,
    en,
  };
  for (const l of routing.locales) {
    if (l === routing.defaultLocale) continue;
    languages[l] = clean ? `/${l}/${clean}` : `/${l}`;
  }
  return { canonical, languages };
}

/**
 * Convenience wrapper, build OG + Twitter metadata for a page in one
 * shot. Returns a partial Metadata you can spread into your page-level
 * `metadata` export.
 */
export function pageMetadata({
  title,
  description,
  path,
  locale,
  image,
}: {
  title: string;
  description: string;
  path: string;
  locale: Locale;
  image?: string;
}): Metadata {
  const clean = path.replace(/^\/+|\/+$/g, "");
  const localizedPath =
    locale === routing.defaultLocale
      ? clean
        ? `/${clean}`
        : ""
      : clean
        ? `/${locale}/${clean}`
        : `/${locale}`;
  const url = `${SITE_URL}${localizedPath}`;
  const pageSpecificOgPaths = new Set([
    "bail", "bail-hearing-procedure-hyderabad", "criminal-defense",
    "cyber-crime-complaints", "cyber-crime-complaint-format", "property-disputes",
    "property-dispute-courts-telangana", "consumer-forum-complaints", "legal-notices",
    "legal-notice-reply-format", "commercial-contracts", "succession-probate",
    "high-court-matters", "family-matrimonial-law", "banking-financial-matters", "fir-registration-quashing", "drafting-court-filing", "cheque-dishonour", "cheque-bounce-case-procedure-hyderabad",
    "tenancy-eviction", "specific-performance", "injunction-interim-relief",
    "continuity-of-counsel", "kondapur-legal-services",
    "legal-statistics-hyderabad",
  ]);
  const hasSpecificOg = pageSpecificOgPaths.has(clean) || clean.startsWith("practice/") || clean.startsWith("resources/");
  const socialImage = image ?? (hasSpecificOg ? `${localizedPath}/opengraph-image` : "/opengraph-image");
  // Social cards are rendered in English on every locale (the image font has
  // no te/hi glyphs), so the alt text describes them in English too.
  const ogAlt = "GS Law Firm in Kondapur, Hyderabad";
  const og = [{ url: socialImage, width: 1200, height: 630, alt: ogAlt }];
  const ogLocales = { en: "en_IN", te: "te_IN", hi: "hi_IN" };
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: alternatesFor(path, locale),
    openGraph: {
      type: "website",
      siteName: firm.name,
      url,
      title,
      description,
      locale: ogLocales[locale],
      alternateLocale: routing.locales.filter((l) => l !== locale).map((l) => ogLocales[l]),
      images: og,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}
