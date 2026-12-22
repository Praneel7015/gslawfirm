import { firm } from "./firm";

// The advocate began practising before she established the firm.
const practiceSince = 2017;

const founderProfile = {
  name: "Adv. Aitha Sunitha",
  shortName: "Aitha Sunitha",
  initials: "AS",
  practiceSince,
  credentials: "B.Sc · M.Sc · LL.B · LL.M",
  education: "Padala Ram Reddy College of Law",
  barCouncil: "Enrolled with the Bar Council of Telangana",
  enrolmentNumber: "TS/14/14/2017",
  languages: ["English", "Telugu", "Hindi"] as const,
  bioParagraphs: [
    `Adv. Aitha Sunitha has practised law since ${practiceSince}. She handles criminal and civil matters in Hyderabad and appears periodically before the High Court for the State of Telangana.`,
    `She founded ${firm.name} in Kondapur, Hyderabad, in ${firm.established}. She is also known as Sunitha Sindhole.`,
  ],
} as const;

export const founder: typeof founderProfile & {
  photo?: string;
} = founderProfile;

/** Reviewer attribution approved by Adv. Aitha Sunitha (2026-12-06). */
export const SHOW_REVIEWER_BYLINE = true;

export type Founder = typeof founder;
