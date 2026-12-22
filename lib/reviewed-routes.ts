/**
 * English service and guide pages that render the visible
 * "Reviewed by … · Last updated …" byline (components/sections/ReviewByline.tsx).
 * The JSON-LD reviewer fields and the rendered-HTML QA use the same list, so
 * structured data never claims a review the page does not show.
 */
export const REVIEWED_ROUTES: ReadonlySet<string> = new Set([
  "bail", "bail-hearing-procedure-hyderabad", "criminal-defense", "cyber-crime-complaints",
  "cyber-crime-complaint-format", "property-disputes", "property-dispute-courts-telangana",
  "consumer-forum-complaints", "legal-notices", "legal-notice-reply-format", "commercial-contracts",
  "succession-probate", "high-court-matters", "family-matrimonial-law", "banking-financial-matters", "fir-registration-quashing", "drafting-court-filing", "cheque-dishonour", "cheque-bounce-case-procedure-hyderabad",
  "tenancy-eviction", "specific-performance", "injunction-interim-relief", "continuity-of-counsel",
  // The Kondapur office page contains visit details, without a legal reviewer credit.
]);
