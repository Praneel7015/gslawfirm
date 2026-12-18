export type QuickAnswerFact = {
  label: string;
  value: string;
};

export type QuickAnswerSource = {
  label: string;
  url: string;
};

export type QuickAnswerEntry = {
  question: string;
  answer: string;
  facts: readonly QuickAnswerFact[];
  sources: readonly QuickAnswerSource[];
};

export const quickAnswers = {
  bail: {
    question: "How do I apply for regular or anticipatory bail in Hyderabad?",
    answer:
      "Regular bail is sought after arrest or remand under BNSS 2023 sections 480 or 483 (formerly CrPC 437 or 439), while anticipatory bail is sought before arrest under section 482 (formerly CrPC 438) in a Sessions Court or the High Court for Telangana. Grant of bail depends on the facts, sections invoked, stage and court.",
    facts: [
      { label: "Law", value: "BNSS 2023, s.478, s.480, s.482, s.483 (formerly CrPC)" },
      { label: "Where filed", value: "Magistrate, Sessions Court or High Court for Telangana" },
      { label: "Bring", value: "FIR or complaint copy, remand paper, prior orders, surety ID" },
      { label: "Next step", value: "Review papers and current court stage before filing" },
    ],
    sources: [
      { label: "BNSS 2023 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/20099" },
      { label: "High Court for Telangana", url: "https://tshc.gov.in" },
    ],
  },
  "bail-hearing-procedure-hyderabad": {
    question: "What happens at a bail hearing in Hyderabad courts?",
    answer:
      "At a bail hearing, the court verifies filing, notes notice to the prosecution, hears objections and arguments on the FIR and remand record, and either passes an order or adjourns to another date. If bail is granted, release follows compliance with the order: executing the bond and furnishing sureties where the order requires them. Timing and conditions depend on the stage and court.",
    facts: [
      { label: "Law", value: "BNSS 2023, s.478–483 (effective 1 July 2024)" },
      { label: "Typical stages", value: "Filing, notice, prosecution objections, arguments, order" },
      { label: "After order", value: "Bond execution, sureties if the order requires them, condition compliance" },
      { label: "Bring", value: "FIR, remand paper, prior orders, surety ID and address proof" },
    ],
    sources: [
      { label: "BNSS 2023 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/20099" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "criminal-defense": {
    question: "What steps are involved in criminal defense after an FIR or complaint in Hyderabad?",
    answer:
      "Criminal defense begins by reviewing the FIR, complaint, or notice under BNS 2023 and BNSS 2023 (the offence date decides whether the IPC or the BNS applies; the CrPC continues only for proceedings already pending on 1 July 2024), assessing whether bail or anticipatory bail is needed, and tracking remand, charge-sheet, and trial stages. Available steps, including Magistrate hearings, Sessions trials, or High Court quashing, depend on the file and stage.",
    facts: [
      { label: "Law", value: "BNS 2023 and BNSS 2023 (from 1 July 2024)" },
      { label: "Quashing", value: "BNSS 2023, s.528 (formerly CrPC s.482) before High Court" },
      { label: "Forums", value: "Magistrate Court, Sessions Court, High Court for Telangana" },
      { label: "Bring", value: "FIR or complaint, notice or summons, remand paper, prior orders" },
    ],
    sources: [
      { label: "BNSS 2023 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/20099" },
      { label: "BNS 2023 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/20062" },
    ],
  },
  "cyber-crime-complaints": {
    question: "How do I report online fraud or cyber crime in Hyderabad?",
    answer:
      "Report financial cyber fraud immediately by calling helpline 1930 and submitting details at cybercrime.gov.in, while alerting your bank or payment service to help flag disputed transfers. Preserve screenshots, transaction IDs, URLs, and original messages without sharing PINs or OTPs. Police, FIR, notice, or court next steps depend on the records and stage.",
    facts: [
      { label: "Helpline", value: "Call 1930 for financial fraud; 112 in emergencies" },
      { label: "Official portal", value: "cybercrime.gov.in (National Cyber Crime Reporting Portal)" },
      { label: "Applicable laws", value: "Information Technology Act 2000; BNS 2023 and BNSS 2023" },
      { label: "Bring", value: "UTR/transaction IDs, screenshots, URLs, portal acknowledgement" },
    ],
    sources: [
      { label: "National Cyber Crime Reporting Portal", url: "https://cybercrime.gov.in" },
      { label: "BNSS 2023 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/20099" },
    ],
  },
  "cyber-crime-complaint-format": {
    question: "What should a cyber crime complaint format include in India?",
    answer:
      "A cyber crime complaint should state your contact details, a dated chronology, the suspect's phone numbers, email addresses, usernames, URLs or UPI IDs, exact transaction amounts and reference numbers, and numbered screenshots with preserved originals. Never include passwords, PINs, or OTPs. For ongoing financial fraud, call 1930 first rather than delaying for formatting.",
    facts: [
      { label: "Urgent reporting", value: "Call 1930 first; submit online at cybercrime.gov.in" },
      { label: "Core sections", value: "Details, subject, chronology, identifiers, evidence, action taken" },
      { label: "Evidence to keep", value: "Full-screen screenshots, original emails/files, bank alerts" },
      { label: "Never share", value: "Passwords, PINs, or one-time codes (OTPs)" },
    ],
    sources: [
      { label: "National Cyber Crime Reporting Portal", url: "https://cybercrime.gov.in" },
      { label: "India Code", url: "https://www.indiacode.nic.in" },
    ],
  },
  "property-disputes": {
    question: "How are property title and possession disputes addressed in Hyderabad?",
    answer:
      "Addressing a property dispute starts with reviewing the full title chain, encumbrance certificate, municipal or revenue records, and possession status before deciding between a legal notice, civil suit, injunction, partition, or specific performance. Because a single sale deed or revenue entry rarely settles contested title, the forum and remedy depend on the file.",
    facts: [
      { label: "Core remedies", value: "Declaration, possession, partition, injunction, specific performance" },
      { label: "Key statutes", value: "Transfer of Property Act 1882; CPC 1908; Specific Relief Act 1963" },
      { label: "Bring", value: "Sale deeds, link documents, EC, tax receipts, notices" },
      { label: "Forums", value: "Competent Civil Court or High Court for Telangana" },
    ],
    sources: [
      { label: "Code of Civil Procedure 1908 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2191" },
      { label: "Specific Relief Act 1963 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/1583" },
    ],
  },
  "property-dispute-courts-telangana": {
    question: "Which court handles a property dispute in Telangana?",
    answer:
      "Property disputes in Telangana are generally heard by the competent Civil Court determined by property location, relief sought, and pecuniary valuation, while tenancy or revenue-entry objections may follow separate statutory forums. Appeals, revisions, or certain writ questions may reach the High Court for Telangana. Choosing the forum requires reviewing the papers first.",
    facts: [
      { label: "Jurisdiction basis", value: "Property location, relief sought, pecuniary valuation" },
      { label: "Civil procedure", value: "Code of Civil Procedure, 1908" },
      { label: "Higher forum", value: "High Court for the State of Telangana" },
      { label: "Bring", value: "Title deeds, EC, revenue/municipal papers, pleadings, prior orders" },
    ],
    sources: [
      { label: "High Court for Telangana", url: "https://tshc.gov.in" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "consumer-forum-complaints": {
    question: "Where do I file a consumer complaint in Hyderabad and what are the limits?",
    answer:
      "Under the Consumer Protection Act, 2019, complaints are filed based on consideration paid: District Commission up to ₹50 lakh, State Commission above ₹50 lakh up to ₹2 crore, and National Commission above ₹2 crore, within two years of the cause of action (s.69). Online filing is through e-Jagriti, which replaced e-Daakhil from 1 January 2025; eligibility depends on the records.",
    facts: [
      { label: "Law", value: "Consumer Protection Act, 2019 (s.34, s.47, s.58, s.69)" },
      { label: "Monetary limits", value: "District: up to ₹50L; State: ₹50L–₹2Cr; National: above ₹2Cr" },
      { label: "Time limit", value: "2 years from cause of action (delay condonable for sufficient cause)" },
      { label: "Online portal", value: "e-jagriti.gov.in (e-Jagriti)" },
    ],
    sources: [
      { label: "e-Jagriti consumer portal", url: "https://e-jagriti.gov.in" },
      { label: "India Code", url: "https://www.indiacode.nic.in" },
    ],
  },
  "legal-notices": {
    question: "What should I do when sending or receiving a legal notice in Hyderabad?",
    answer:
      "A legal notice is a formal pre-litigation communication stating a claim, legal basis, and response window; ignoring it or replying impulsively can weaken your record. Preserve the notice, envelope, and delivery proof, check the deadline, and gather supporting agreements and payment records first. Whether a notice or reply is needed depends on the file.",
    facts: [
      { label: "First step", value: "Keep the notice, envelope and registered/speed-post receipt" },
      { label: "Common subjects", value: "Cheque dishonour (NI Act s.138), tenancy, contracts, property" },
      { label: "Cheque payment window", value: "15 days from receipt under NI Act s.138" },
      { label: "Bring", value: "Notice, delivery proof, agreement, invoices, payment records" },
    ],
    sources: [
      { label: "Negotiable Instruments Act 1881 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2189" },
      { label: "India Code", url: "https://www.indiacode.nic.in" },
    ],
  },
  "legal-notice-reply-format": {
    question: "How should a legal notice reply be structured?",
    answer:
      "A legal notice reply should identify the notice reference and parties, state on whose instructions it is issued, set out a dated chronology, answer each material allegation paragraph-wise using verified documents, and close with a clear position. Avoid generic Word templates that admit unsupported facts or omit receipts. Exact wording depends on the record.",
    facts: [
      { label: "Core sections", value: "Reference, authority, paragraph-wise reply, chronology, closing" },
      { label: "Preparation", value: "Match every allegation against agreements, receipts and messages" },
      { label: "Dispatch proof", value: "Send via registered post AD or speed post and keep receipt" },
      { label: "Caution", value: "Avoid unreviewed templates that make unintended admissions" },
    ],
    sources: [
      { label: "Code of Civil Procedure 1908 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2191" },
      { label: "India Code", url: "https://www.indiacode.nic.in" },
    ],
  },
  "commercial-contracts": {
    question: "What should be reviewed before signing or disputing a commercial contract?",
    answer:
      "Before signing or disputing a commercial contract, examine scope, payment schedules, taxes, confidentiality, intellectual property ownership, liability limits, termination, and notice or arbitration clauses under the Indian Contract Act, 1872. Keeping the draft beside emails, invoices, and delivery records prevents gaps. If a breach arises, remedies depend on the contract terms and stage.",
    facts: [
      { label: "Core statute", value: "Indian Contract Act, 1872" },
      { label: "Key clauses", value: "Scope, payment, IP ownership, confidentiality, termination, dispute forum" },
      { label: "Dispute routes", value: "Notice, negotiation, arbitration, or civil/commercial suit" },
      { label: "Bring", value: "Draft or signed agreement, schedules, emails, invoices, payment logs" },
    ],
    sources: [
      { label: "India Code", url: "https://www.indiacode.nic.in" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "succession-probate": {
    question: "When is probate, letters of administration, or a succession certificate needed?",
    answer:
      "Probate certifies a will, letters of administration appoint an estate administrator where no executor or will exists, and a succession certificate typically covers debts and securities under the Indian Succession Act, 1925. Which process applies depends on the asset type, personal succession law, family history, and whether any dispute or objection has arisen.",
    facts: [
      { label: "Core statute", value: "Indian Succession Act, 1925 (and applicable personal law)" },
      { label: "Instruments", value: "Probate (will), letters of administration, succession certificate" },
      { label: "Mutation note", value: "Revenue or municipal mutation alone does not settle contested title" },
      { label: "Bring", value: "Death certificate, original will, family tree, asset and bank records" },
    ],
    sources: [
      { label: "India Code", url: "https://www.indiacode.nic.in" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "high-court-matters": {
    question: "When can a matter be taken to the High Court for the State of Telangana?",
    answer:
      "A matter may be placed before the High Court for the State of Telangana through writ petitions under Article 226 of the Constitution, criminal quashing under BNSS s.528 (formerly CrPC s.482), bail under BNSS s.482 or 483, civil or criminal revisions, or appeals. Availability depends on the challenged order, alternative remedies, limitation, and record.",
    facts: [
      { label: "Forum", value: "High Court for the State of Telangana, Hyderabad" },
      { label: "Writ jurisdiction", value: "Constitution of India, Article 226" },
      { label: "Criminal quashing", value: "BNSS 2023, s.528 (formerly CrPC s.482)" },
      { label: "Bring", value: "Impugned order, certified copies, lower-court pleadings, dates" },
    ],
    sources: [
      { label: "High Court for Telangana", url: "https://tshc.gov.in" },
      { label: "BNSS 2023 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/20099" },
    ],
  },
  "family-matrimonial-law": {
    question: "Which law applies to a divorce?",
    answer: "Start with how the marriage was solemnised and registered. Under the Hindu Marriage Act 1955, section 13 covers contested grounds and section 13B covers divorce by mutual consent. The Special Marriage Act 1954 covers civil marriages, including inter-faith marriages under that Act. Other personal laws may apply.",
    facts: [{ label: "Law", value: "HMA 13, 13B" }],
    sources: [{"label": "HMA", "url": "https://www.indiacode.nic.in/bitstream/123456789/1560/1/A1955-25.pdf"}, {"label": "BNSS", "url": "https://www.indiacode.nic.in/bitstream/123456789/20340/1/bnss%2C_2023.pdf"}],
  },
  "banking-financial-matters": {
    question: "What does a SARFAESI demand notice mean?",
    answer: "Where SARFAESI applies to a secured debt classified as a non-performing asset (NPA), subject to section 31 exclusions such as security interests in agricultural land, a section 13(2) demand notice gives 60 days from the notice date to discharge the liability. A borrower may raise objections under section 13(3A), though a rejection at that stage does not itself confer a right to apply to the DRT under section 17. Compare the amount claimed with the loan statement and receipts, noting the date and amount of each missing credit.",
    facts: [{ label: "Demand period", value: "60 days" }],
    sources: [{"label": "RBI CMS", "url": "https://cms.rbi.org.in/"}, {"label": "RB-IOS 2026", "url": "https://www.rbi.org.in/commonman/english/scripts/FAQs.aspx?Id=3407"}, {"label": "SARFAESI", "url": "https://www.indiacode.nic.in/bitstream/123456789/2006/1/A2002-54.pdf"}],
  },
  "fir-registration-quashing": {
    question: "Can I report an offence outside the local station limits?",
    answer: "Yes. Under BNSS 2023 section 173 (formerly CrPC 154), information about a cognizable offence can be given at any police station as a Zero FIR regardless of where it happened. For an electronic report (e-FIR), sign the information within three days.",
    facts: [{ label: "Law", value: "BNSS 173" }],
    sources: [{"label": "BNSS", "url": "https://www.indiacode.nic.in/bitstream/123456789/20340/1/bnss%2C_2023.pdf"}],
  },
  "drafting-court-filing": {
    question: "What is needed to prepare a court filing?",
    answer: "Start with a dated account, the parties' names and addresses, supporting documents and the order sought. For an existing case, include the latest order, case number and next date so the draft addresses the issue actually listed.",
    facts: [{ label: "Portal", value: "eCourts" }],
    sources: [{"label": "eCourts", "url": "https://efiling.ecourts.gov.in/"}, {"label": "Telangana High Court", "url": "https://tshc.gov.in/"}],
  },
  "cheque-dishonour": {
    question: "What are the legal requirements and time limits for a Section 138 cheque bounce case?",
    answer:
      "Under Section 138 of the Negotiable Instruments Act, 1881, the payee must send a written demand notice within 30 days of receiving information from the bank that the cheque was returned unpaid. If the drawer fails to pay within 15 days of receiving that notice, a complaint may be filed within one month under Section 142. Eligibility depends on the documents and dates.",
    facts: [
      { label: "Law", value: "Negotiable Instruments Act, 1881, s.138 and s.142" },
      { label: "Demand notice", value: "Within 30 days of the bank informing the payee of dishonour" },
      { label: "Payment window", value: "15 days from receipt of demand notice" },
      { label: "Complaint filing", value: "Within 1 month after the 15-day period expires (s.142)" },
    ],
    sources: [
      { label: "Negotiable Instruments Act 1881 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2189" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "cheque-bounce-case-procedure-hyderabad": {
    question: "What is the step-by-step procedure for a cheque bounce case in Hyderabad?",
    answer:
      "A cheque bounce case under NI Act s.138 moves from the bank's information of dishonour to a written demand notice within 30 days, a 15-day payment window after receipt, and complaint filing within one month thereafter (s.142). Subsequent Magistrate court stages cover summons, appearance, evidence, and possible compounding or appeal, depending on the record and dates.",
    facts: [
      { label: "Governing Act", value: "Negotiable Instruments Act, 1881, s.138 and s.142" },
      { label: "Statutory timeline", value: "30 days notice → 15 days payment → 1 month to file complaint" },
      { label: "Court stages", value: "Complaint, Magistrate summons, evidence, trial or compounding" },
      { label: "Bring", value: "Original cheque, return memo, notice, postal receipt, invoices" },
    ],
    sources: [
      { label: "Negotiable Instruments Act 1881 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2189" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "tenancy-eviction": {
    question: "How do tenancy termination and eviction proceedings work in Hyderabad?",
    answer:
      "Tenancy and eviction matters start with reviewing the written lease, rent and deposit records, possession status, and serving a valid termination notice (such as under Section 106 of the Transfer of Property Act, 1882, where applicable). Forcible eviction or disconnecting utilities is unlawful; court forum, notice period, and remedies depend on the lease and property.",
    facts: [
      { label: "Key statute", value: "Transfer of Property Act, 1882 (s.106 notice where applicable)" },
      { label: "Due process rule", value: "Possession requires lawful notice and court order, not self-help" },
      { label: "Common claims", value: "Possession, rent arrears, deposit accounting, interim relief" },
      { label: "Bring", value: "Lease agreement, rent receipts, deposit proof, notices, messages" },
    ],
    sources: [
      { label: "India Code", url: "https://www.indiacode.nic.in" },
      { label: "eCourts Services", url: "https://ecourts.gov.in" },
    ],
  },
  "specific-performance": {
    question: "When can I file a suit for specific performance of a contract or sale agreement?",
    answer:
      "A suit for specific performance under the Specific Relief Act, 1963 seeks a court direction requiring a party to perform an agreed obligation, such as executing a sale deed, rather than paying damages alone. The claimant must show an enforceable contract and continuous readiness and willingness to perform; availability depends on the agreement, limitation, and facts.",
    facts: [
      { label: "Governing law", value: "Specific Relief Act, 1963 (as amended in 2018)" },
      { label: "Core requirement", value: "Continuous readiness and willingness to perform obligations" },
      { label: "Interim protection", value: "Application to restrain third-party alienation during suit" },
      { label: "Bring", value: "Original agreement, payment receipts, bank proof, notices, messages" },
    ],
    sources: [
      { label: "Specific Relief Act 1963 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/1583" },
      { label: "Code of Civil Procedure 1908 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2191" },
    ],
  },
  "injunction-interim-relief": {
    question: "How do you obtain a temporary injunction or stay order in a Hyderabad civil court?",
    answer:
      "Temporary injunctions are sought in a civil suit under Order XXXIX Rules 1 and 2 of the Code of Civil Procedure, 1908 to preserve the status quo and prevent dispossession, alienation, or irreparable harm. Courts examine a prima facie case, balance of convenience, and irreparable injury; relief depends on the pleadings, documents, and urgency.",
    facts: [
      { label: "Governing rule", value: "Code of Civil Procedure, 1908, Order XXXIX Rules 1 and 2" },
      { label: "Three-part test", value: "Prima facie case, balance of convenience, irreparable injury" },
      { label: "Related statute", value: "Specific Relief Act, 1963 (perpetual and mandatory injunctions)" },
      { label: "Bring", value: "Title or contract papers, possession proof, photos, notices, pleadings" },
    ],
    sources: [
      { label: "Code of Civil Procedure 1908 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/2191" },
      { label: "Specific Relief Act 1963 · India Code", url: "https://www.indiacode.nic.in/handle/123456789/1583" },
    ],
  },
} as const satisfies Record<string, QuickAnswerEntry>;

export type QuickAnswerSlug = keyof typeof quickAnswers;
