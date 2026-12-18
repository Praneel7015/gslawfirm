/** Founder profile (per build-prompt §5). BCI-compliant prose only. */
const founderProfile = {
  name: "Adv. Aitha Sunitha",
  shortName: "Aitha Sunitha",
  initials: "AS",
  credentials: "B.Sc · M.Sc · LL.B · LL.M",
  experienceYears: 10,
  education: "Padala Ram Reddy College of Law",
  barCouncil: "Enrolled with the Bar Council of Telangana",
  enrolmentNumber: "TS/14/14/2017",
  languages: ["English", "Telugu", "Hindi"] as const,
  // Two restrained paragraphs, see content/copy/founder-bio.ts for long-form locale variants.
  bioParagraphs: [
    "Ten-plus years of practice across criminal and civil matters in Hyderabad, with periodic appearances before the High Court of Telangana. Graduate of Padala Ram Reddy College of Law, enrolled with the Bar Council of Telangana.",
    "She founded the firm in 2023 to keep one promise plainly: to be the person you can call in the second year, and the fifth, and the tenth, not only on the day of your first hearing. The razorbill in the firm's mark returns to the same cliff colony year after year; the metaphor was chosen with intent.",
  ],
} as const;

export const founder: typeof founderProfile & {
  photo?: string;
} = founderProfile;

/** Reviewer attribution approved by Adv. Aitha Sunitha (2026-12-06). */
export const SHOW_REVIEWER_BYLINE = true;

export type Founder = typeof founder;
