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
  {
    slug: "police-refuse-fir-what-to-do-hyderabad",
    title: "Police Refuse FIR in Hyderabad: Next Steps",
    description:
      "Police refusing an FIR in Hyderabad? Learn BNSS s.173 rules, Zero FIR, e-FIR, SP complaint under s.173(4), Magistrate filing under s.175(3) and NCR steps.",
    icon: "criminal",
    tags: [
      "police refuse FIR Hyderabad",
      "BNSS Section 173",
      "Zero FIR Telangana",
      "BNSS Section 175(3) Magistrate",
      "FIR registration procedure Hyderabad",
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    relatedSlugs: [
      "/criminal-defense",
      "/bail",
      "/resources/anticipatory-bail-bnss-482-hyderabad",
      "/resources/online-financial-fraud-what-to-do-hyderabad",
      "/high-court-matters",
      "/practice/criminal",
      "/legal-statistics-hyderabad#criminal-matters",
      "/resources",
    ],
  },
  {
    slug: "maintenance-wife-children-bnss-144-hyderabad",
    title: "Maintenance Under BNSS 144 in Hyderabad",
    description:
      "Maintenance under BNSS s.144 in Hyderabad for wife, children and parents: Family Court filing, interim orders, Rajnesh v. Neha affidavits and recovery.",
    icon: "civil",
    tags: [
      "maintenance BNSS 144 Hyderabad",
      "Section 144 BNSS wife children parents",
      "Hyderabad Family Court maintenance",
      "Rajnesh v Neha affidavit",
      "interim maintenance timeline",
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    relatedSlugs: [
      "/resources/mutual-consent-divorce-hyderabad-family-court",
      "/legal-notices",
      "/high-court-matters",
      "/practice/civil",
      "/practice/criminal",
      "/legal-statistics-hyderabad",
      "/resources",
    ],
  },
  {
    slug: "sarfaesi-notice-13-2-what-to-do",
    title: "SARFAESI Section 13(2) Notice Guide: Hyderabad",
    description:
      "Received a bank SARFAESI Section 13(2) notice in Hyderabad? Learn the 60-day clock, s.13(3A) objections, s.13(4) measures, DRT s.17 filing and exclusions.",
    icon: "corporate",
    tags: [
      "SARFAESI Section 13(2) notice",
      "Section 13(3A) objection bank",
      "DRT Hyderabad Section 17",
      "NPA bank loan notice",
      "SARFAESI exclusions Section 31",
    ],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    relatedSlugs: [
      "/legal-notices",
      "/legal-notice-reply-format",
      "/cheque-dishonour",
      "/cheque-bounce-case-procedure-hyderabad",
      "/resources/cheque-bounce-section-138-timeline-hyderabad",
      "/high-court-matters",
      "/property-disputes",
      "/practice/corporate",
      "/practice/civil",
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
