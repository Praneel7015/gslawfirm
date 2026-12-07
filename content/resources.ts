/**
 * content/resources.ts
 *
 * Central registry for all blog/resources articles.
 * Add a new entry here and create the matching page component under
 * app/[locale]/resources/[slug]/page.tsx to publish a new article.
 */

import type { PracticeSlug } from "@/content/practice-areas";

export interface ResourceArticle {
  /** URL-safe slug (used in the route and sitemap) */
  slug: string;
  /** Article title */
  title: string;
  /** One-sentence description: used in meta description and listing card */
  description: string;
  /** Practice-area icon to show on the resources index and article hero */
  icon: PracticeSlug;
  /** SEO keywords helping surface the article for the right queries */
  tags: string[];
  /** ISO 8601 date this article was first published */
  publishedAt: string;
  /** ISO 8601 date of last substantive edit */
  updatedAt: string;
  /** Related practice area or guide slug (for sidebar cross-links) */
  relatedSlugs?: string[];
}

export const resourceArticles: ResourceArticle[] = [
  {
    slug: "what-to-do-after-receiving-legal-notice-hyderabad",
    title:
      "What to Do After Receiving a Legal Notice in Hyderabad: A Practical Checklist",
    description:
      "Step-by-step guidance on reading, verifying and responding to a legal notice in Hyderabad: timelines, what not to ignore and when to call an advocate.",
    icon: "corporate",
    tags: [
      "legal notice",
      "legal notice Hyderabad",
      "reply to legal notice",
      "legal notice response",
      "advocate Hyderabad",
    ],
    publishedAt: "2026-09-20",
    updatedAt: "2026-11-01",
    relatedSlugs: [
      "/legal-notices",
      "/legal-notice-reply-format",
      "/commercial-contracts",
      "/practice/corporate",
      "/legal-statistics-hyderabad",
      "/resources",
    ],
  },
  {
    slug: "understanding-bail-in-hyderabad-courts",
    title:
      "Understanding Bail in Hyderabad Courts: Regular Bail, Anticipatory Bail and Interim Bail Explained",
    description:
      "A plain-language explainer on the three types of bail applications in Hyderabad: which court, what documents, what timelines and how the decision is made.",
    icon: "criminal",
    tags: [
      "bail Hyderabad",
      "anticipatory bail Hyderabad",
      "regular bail",
      "bail application India",
      "criminal advocate Hyderabad",
    ],
    publishedAt: "2026-09-20",
    updatedAt: "2026-11-01",
    relatedSlugs: [
      "/bail",
      "/bail-hearing-procedure-hyderabad",
      "/criminal-defense",
      "/practice/criminal",
      "/legal-statistics-hyderabad#criminal-matters",
      "/resources",
    ],
  },
  {
    slug: "property-title-verification-hyderabad",
    title:
      "Property Title Verification in Hyderabad: Why It Matters and What Documents Are Checked",
    description:
      "How property title verification works in Hyderabad: documents reviewed, encumbrance certificates, revenue records, and red flags an advocate looks for before a purchase or dispute.",
    icon: "civil",
    tags: [
      "property title verification Hyderabad",
      "encumbrance certificate Telangana",
      "property documents Hyderabad",
      "property advocate Hyderabad",
      "buy property Hyderabad legal check",
    ],
    publishedAt: "2026-09-20",
    updatedAt: "2026-11-01",
    relatedSlugs: [
      "/property-disputes",
      "/property-dispute-courts-telangana",
      "/succession-probate",
      "/practice/civil",
      "/legal-statistics-hyderabad#property-disputes",
      "/resources",
    ],
  },
  {
    slug: "anticipatory-bail-bnss-482-hyderabad",
    title: "Anticipatory Bail Under BNSS 482 in Hyderabad",
    description:
      "Anticipatory bail under BNSS Section 482 in Hyderabad: eligibility, Sessions Court and Telangana High Court filing, documents, conditions and interim relief.",
    icon: "criminal",
    tags: [
      "anticipatory bail Hyderabad",
      "BNSS Section 482",
      "pre-arrest bail Telangana",
      "Sessions Court anticipatory bail",
      "criminal advocate Hyderabad",
    ],
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    relatedSlugs: [
      "/bail",
      "/bail-hearing-procedure-hyderabad",
      "/criminal-defense",
      "/high-court-matters",
      "/practice/criminal",
      "/legal-statistics-hyderabad#criminal-matters",
      "/resources",
    ],
  },
  {
    slug: "cheque-bounce-section-138-timeline-hyderabad",
    title: "Cheque Bounce Timeline Under Section 138 in Hyderabad",
    description:
      "Day-by-day cheque bounce timeline under NI Act Section 138 in Hyderabad: 30-day demand notice, 15-day payment window, Section 142 filing, 143A and 147.",
    icon: "corporate",
    tags: [
      "cheque bounce timeline Hyderabad",
      "NI Act Section 138",
      "Section 142 complaint",
      "Section 143A interim compensation",
      "Section 147 compounding",
    ],
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    relatedSlugs: [
      "/cheque-dishonour",
      "/cheque-bounce-case-procedure-hyderabad",
      "/legal-notices",
      "/practice/corporate",
      "/legal-statistics-hyderabad#cheque-dishonour",
      "/resources",
    ],
  },
  {
    slug: "online-financial-fraud-what-to-do-hyderabad",
    title: "Online Financial Fraud Steps in Hyderabad",
    description:
      "First-hour steps for online financial fraud in Hyderabad: call 1930, report on cybercrime.gov.in, alert your bank, preserve evidence and track frozen funds.",
    icon: "criminal",
    tags: [
      "online financial fraud Hyderabad",
      "1930 cyber crime helpline",
      "cybercrime.gov.in complaint",
      "UPI fraud frozen account",
      "cyber crime advocate Hyderabad",
    ],
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    relatedSlugs: [
      "/cyber-crime-complaints",
      "/cyber-crime-complaint-format",
      "/criminal-defense",
      "/practice/criminal",
      "/legal-statistics-hyderabad#cyber-crime",
      "/resources",
    ],
  },
  {
    slug: "mutual-consent-divorce-hyderabad-family-court",
    title: "Mutual Consent Divorce in Hyderabad Family Court",
    description:
      "Mutual consent divorce under Hindu Marriage Act Section 13B in Hyderabad Family Court: separation period, cooling-off waiver criteria and required documents.",
    icon: "civil",
    tags: [
      "mutual consent divorce Hyderabad",
      "Hindu Marriage Act Section 13B",
      "cooling-off period waiver",
      "Hyderabad Family Court",
      "Amardeep Singh v Harveen Kaur",
    ],
    publishedAt: "2026-12-07",
    updatedAt: "2026-12-07",
    relatedSlugs: [
      "/practice/civil",
      "/practice/will-succession",
      "/high-court-matters",
      "/legal-notices",
      "/legal-statistics-hyderabad",
      "/resources",
    ],
  },
];

/** Look up a single article by slug. Returns undefined if not found. */
export function getResourceArticle(
  slug: string
): ResourceArticle | undefined {
  return resourceArticles.find((a) => a.slug === slug);
}
