/** Founder profile (per build-prompt §5). BCI-compliant prose only. */
const founderProfile = {
  name: "Adv. Aitha Sunitha",
  shortName: "Aitha Sunitha",
  initials: "AS",
  credentials: "B.Sc · M.Sc · LL.B · LL.M",
  education: "Padala Ram Reddy College of Law",
  barCouncil: "Enrolled with the Bar Council of Telangana",
  enrolmentNumber: "TS/14/14/2017",
  languages: ["English", "Telugu", "Hindi"] as const,
  // Two restrained paragraphs, see content/copy/founder-bio.ts for long-form locale variants.
  bioParagraphs: [
    "Adv. Aitha Sunitha handles criminal and civil matters in Hyderabad and appears periodically before the High Court for the State of Telangana. She studied law at Padala Ram Reddy College of Law.",
    "Adv. Aitha Sunitha founded GS Law Firm in Kondapur, Hyderabad, in 2023. She is also known as Sunitha Sindhole.",
  ],
} as const;

export const founder: typeof founderProfile & {
  photo?: string;
} = founderProfile;

/** Reviewer attribution approved by Adv. Aitha Sunitha (2026-12-06). */
export const SHOW_REVIEWER_BYLINE = true;

export type Founder = typeof founder;
