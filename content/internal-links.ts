/**
 * Shared internal-link maps so practice, resources and statistics
 * pages stay cross-linked (no orphan SEO pages).
 */

export type HubLink = { href: string; label: string };

/** Human labels for resource article paths used in sidebars. */
export const resourceLinkLabels: Record<string, string> = {
  "/resources": "Resources and legal guides",
  "/resources/what-to-do-after-receiving-legal-notice-hyderabad":
    "What to do after a legal notice",
  "/resources/understanding-bail-in-hyderabad-courts":
    "Understanding bail in Hyderabad courts",
  "/resources/property-title-verification-hyderabad":
    "Property title verification in Hyderabad",
  "/resources/anticipatory-bail-bnss-482-hyderabad":
    "Anticipatory bail under BNSS 482",
  "/resources/cheque-bounce-section-138-timeline-hyderabad":
    "Section 138 cheque bounce timeline",
  "/resources/online-financial-fraud-what-to-do-hyderabad":
    "Online financial fraud first steps",
  "/resources/mutual-consent-divorce-hyderabad-family-court":
    "Mutual consent divorce in Hyderabad",
  "/resources/police-refuse-fir-what-to-do-hyderabad":
    "Police refuse FIR in Hyderabad",
  "/resources/maintenance-wife-children-bnss-144-hyderabad":
    "Maintenance under BNSS 144 in Hyderabad",
  "/resources/sarfaesi-notice-13-2-what-to-do":
    "SARFAESI Section 13(2) notice guide",
  "/legal-statistics-hyderabad": "Legal statistics for Hyderabad",
  "/legal-statistics-hyderabad#criminal-matters":
    "Criminal statistics for Telangana",
  "/legal-statistics-hyderabad#property-disputes":
    "Property dispute statistics",
  "/legal-statistics-hyderabad#cheque-dishonour":
    "Cheque dishonour statistics",
  "/legal-statistics-hyderabad#cyber-crime":
    "Cyber crime statistics for Telangana",
  "/legal-statistics-hyderabad#consumer-forum": "Consumer forum statistics",
  "/practice/criminal": "Criminal litigation",
  "/practice/civil": "Civil and property disputes",
  "/practice/corporate": "Corporate and commercial",
  "/practice/will-succession": "Wills and succession",
  "/practice/high-court": "High Court practice",
  "/legal-notices": "Legal notices and replies",
  "/legal-notice-reply-format": "Legal-notice reply format",
  "/bail": "Bail applications",
  "/bail-hearing-procedure-hyderabad": "Bail hearing procedure",
  "/criminal-defense": "Criminal defense",
  "/property-disputes": "Property disputes",
  "/property-dispute-courts-telangana": "Property dispute courts",
  "/succession-probate": "Succession and probate",
  "/commercial-contracts": "Commercial contracts",
};

export function labelForHref(href: string): string {
  return (
    resourceLinkLabels[href] ??
    href
      .replace(/^\//, "")
      .replace(/-/g, " ")
      .replace(/^\w/, (c) => c.toUpperCase())
  );
}

/** Hub links appended to every practice-detail sidebar. */
export const practiceHubLinks: HubLink[] = [
  { href: "/resources", label: "Resources and legal guides" },
  {
    href: "/legal-statistics-hyderabad",
    label: "Legal statistics for Hyderabad",
  },
];

/** Topic-specific resource links by practice slug. */
export const practiceResourceLinks: Record<string, HubLink[]> = {
  criminal: [
    { href: "/fir-registration-quashing", label: "FIR Registration & Quashing" },
    {
      href: "/resources/understanding-bail-in-hyderabad-courts",
      label: "Understanding bail in Hyderabad courts",
    },
    {
      href: "/resources/anticipatory-bail-bnss-482-hyderabad",
      label: "Anticipatory bail under BNSS 482",
    },
    {
      href: "/resources/online-financial-fraud-what-to-do-hyderabad",
      label: "Online financial fraud first steps",
    },
    {
      href: "/resources/police-refuse-fir-what-to-do-hyderabad",
      label: "Police refuse FIR in Hyderabad",
    },
    {
      href: "/legal-statistics-hyderabad#criminal-matters",
      label: "Criminal statistics for Telangana",
    },
  ],
  civil: [
    { href: "/drafting-court-filing", label: "Legal Drafting & Court Filing" },
    { href: "/family-matrimonial-law", label: "Family & Matrimonial Law" },
    {
      href: "/resources/property-title-verification-hyderabad",
      label: "Property title verification in Hyderabad",
    },
    {
      href: "/resources/what-to-do-after-receiving-legal-notice-hyderabad",
      label: "What to do after a legal notice",
    },
    {
      href: "/resources/mutual-consent-divorce-hyderabad-family-court",
      label: "Mutual consent divorce in Hyderabad",
    },
    {
      href: "/resources/maintenance-wife-children-bnss-144-hyderabad",
      label: "Maintenance under BNSS 144 in Hyderabad",
    },
    {
      href: "/legal-statistics-hyderabad#property-disputes",
      label: "Property dispute statistics",
    },
  ],
  corporate: [
    { href: "/banking-financial-matters", label: "Banking & Financial Matters" },
    {
      href: "/resources/what-to-do-after-receiving-legal-notice-hyderabad",
      label: "What to do after a legal notice",
    },
    {
      href: "/resources/cheque-bounce-section-138-timeline-hyderabad",
      label: "Section 138 cheque bounce timeline",
    },
    {
      href: "/resources/sarfaesi-notice-13-2-what-to-do",
      label: "SARFAESI Section 13(2) notice guide",
    },
    {
      href: "/legal-statistics-hyderabad#cheque-dishonour",
      label: "Cheque dishonour statistics",
    },
  ],
  "will-succession": [
    {
      href: "/resources/property-title-verification-hyderabad",
      label: "Property title verification in Hyderabad",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "high-court": [
    {
      href: "/resources/understanding-bail-in-hyderabad-courts",
      label: "Understanding bail in Hyderabad courts",
    },
    {
      href: "/legal-statistics-hyderabad",
      label: "Legal statistics for Hyderabad",
    },
  ],
};

/** Extra related links to inject into focused service-page sidebars. */
export const servicePageExtraLinks: Record<string, HubLink[]> = {
  "/bail": [
    { href: "/fir-registration-quashing", label: "FIR Registration & Quashing" },
    {
      href: "/resources/understanding-bail-in-hyderabad-courts",
      label: "Understanding bail in Hyderabad courts",
    },
    {
      href: "/resources/anticipatory-bail-bnss-482-hyderabad",
      label: "Anticipatory bail under BNSS 482",
    },
    {
      href: "/legal-statistics-hyderabad#criminal-matters",
      label: "Criminal statistics for Telangana",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/bail-hearing-procedure-hyderabad": [
    {
      href: "/resources/understanding-bail-in-hyderabad-courts",
      label: "Understanding bail in Hyderabad courts",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/criminal-defense": [
    {
      href: "/resources/understanding-bail-in-hyderabad-courts",
      label: "Understanding bail in Hyderabad courts",
    },
    {
      href: "/legal-statistics-hyderabad#criminal-matters",
      label: "Criminal statistics for Telangana",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/legal-notices": [
    { href: "/drafting-court-filing", label: "Legal Drafting & Court Filing" },
    {
      href: "/resources/what-to-do-after-receiving-legal-notice-hyderabad",
      label: "What to do after a legal notice",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/legal-notice-reply-format": [
    {
      href: "/resources/what-to-do-after-receiving-legal-notice-hyderabad",
      label: "What to do after a legal notice",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/property-disputes": [
    {
      href: "/resources/property-title-verification-hyderabad",
      label: "Property title verification in Hyderabad",
    },
    {
      href: "/legal-statistics-hyderabad#property-disputes",
      label: "Property dispute statistics",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/property-dispute-courts-telangana": [
    {
      href: "/resources/property-title-verification-hyderabad",
      label: "Property title verification in Hyderabad",
    },
    {
      href: "/legal-statistics-hyderabad#property-disputes",
      label: "Property dispute statistics",
    },
  ],
  "/family-matrimonial-law": [
    { href: "/resources/mutual-consent-divorce-hyderabad-family-court", label: "Mutual consent divorce" },
    { href: "/succession-probate", label: "Succession and probate" },
    { href: "/practice/civil", label: "Civil disputes" },
  ],
  "/banking-financial-matters": [
    { href: "/resources/online-financial-fraud-what-to-do-hyderabad", label: "Online financial fraud" },
    { href: "/cheque-dishonour", label: "Cheque dishonour" },
    { href: "/cheque-bounce-case-procedure-hyderabad", label: "Cheque bounce procedure" },
    { href: "/commercial-contracts", label: "Commercial contracts" },
  ],
  "/fir-registration-quashing": [
    { href: "/bail", label: "Bail" },
    { href: "/resources/anticipatory-bail-bnss-482-hyderabad", label: "Anticipatory bail" },
    { href: "/criminal-defense", label: "Criminal defense" },
    { href: "/high-court-matters", label: "High Court matters" },
  ],
  "/drafting-court-filing": [
    { href: "/legal-notices", label: "Legal notices" },
    { href: "/legal-notice-reply-format", label: "Reply format" },
    { href: "/resources/what-to-do-after-receiving-legal-notice-hyderabad", label: "Receiving a legal notice" },
    { href: "/commercial-contracts", label: "Commercial contracts" },
    { href: "/high-court-matters", label: "High Court matters" },
  ],
  "/cheque-dishonour": [
    { href: "/banking-financial-matters", label: "Banking & Financial Matters" },
    {
      href: "/resources/cheque-bounce-section-138-timeline-hyderabad",
      label: "Section 138 cheque bounce timeline",
    },
    {
      href: "/legal-statistics-hyderabad#cheque-dishonour",
      label: "Cheque dishonour statistics",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/cheque-bounce-case-procedure-hyderabad": [
    {
      href: "/legal-statistics-hyderabad#cheque-dishonour",
      label: "Cheque dishonour statistics",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/cyber-crime-complaints": [
    {
      href: "/resources/online-financial-fraud-what-to-do-hyderabad",
      label: "Online financial fraud first steps",
    },
    {
      href: "/legal-statistics-hyderabad#cyber-crime",
      label: "Cyber crime statistics for Telangana",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/cyber-crime-complaint-format": [
    {
      href: "/legal-statistics-hyderabad#cyber-crime",
      label: "Cyber crime statistics for Telangana",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/consumer-forum-complaints": [
    {
      href: "/legal-statistics-hyderabad#consumer-forum",
      label: "Consumer forum statistics",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/commercial-contracts": [
    {
      href: "/resources/what-to-do-after-receiving-legal-notice-hyderabad",
      label: "What to do after a legal notice",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
  "/succession-probate": [
    { href: "/family-matrimonial-law", label: "Family & Matrimonial Law" },
    {
      href: "/resources/property-title-verification-hyderabad",
      label: "Property title verification in Hyderabad",
    },
    { href: "/resources", label: "Resources and legal guides" },
  ],
};
