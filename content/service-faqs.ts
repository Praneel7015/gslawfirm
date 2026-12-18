export type ServiceFaq = {
  question: string;
  answer: string;
};

export const bailFaqs: readonly ServiceFaq[] = [
  {
    question: "What should I bring for a first bail discussion?",
    answer:
      "Bring any FIR, complaint, notice, remand paper, earlier order, next-date details, and any condition or surety information already available. If papers are missing, note the police station, crime number, court, and current stage.",
  },
  {
    question: "Can this page tell me whether bail will be granted?",
    answer:
      "No. Bail depends on facts, sections invoked, case stage, prior orders, and the court hearing the application. This page explains the documents and stages usually reviewed before advice is given.",
  },
  {
    question: "What can a first conversation cover?",
    answer:
      "It can cover the case stage, available papers, immediate deadline, and whether regular bail, anticipatory bail, condition compliance, or another court step needs to be discussed.",
  },
  {
    question: "Which section covers anticipatory bail under BNSS 2023?",
    answer:
      "Anticipatory bail is governed by Section 482 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS), which replaced Section 438 of the Code of Criminal Procedure (CrPC) from 1 July 2024. An application is filed before a Sessions Court or the High Court for the State of Telangana when a person reasonably apprehends arrest. Availability depends on the allegations, statutory exclusions, and court assessment.",
  },
  {
    question: "Which court hears a regular bail application in Hyderabad?",
    answer:
      "Regular bail under BNSS 2023 Sections 480 or 483 (formerly CrPC 437 or 439) is heard by the jurisdictional Magistrate or Sessions Court for the police station where the crime is registered, or by the High Court for Telangana. For bailable offences, bail is governed by BNSS Section 478. Identifying the right forum requires reading the FIR, remand report, and offence classification.",
  },
  {
    question: "Can I apply for anticipatory bail without an FIR copy?",
    answer:
      "Yes, an anticipatory bail application can be discussed even before a copy of an FIR is obtained if there is a credible, documented apprehension of arrest, such as a police notice, complaint, or enquiry call. However, the Sessions Court or High Court will call for police records or verification before deciding the application, and grant of relief depends on the facts.",
  },
  {
    question: "How long does a bail application take in Hyderabad?",
    answer:
      "There is no fixed timeframe for deciding a bail application in Hyderabad. Hearing and disposal depend on when the petition is filed, court roster availability, notice to the public prosecutor, production of the case diary or remand report, any objections filed, and judicial workload. Courts consider urgent matters based on the stage and papers placed before them.",
  },
] as const;

export const bailHearingProcedureFaqs: readonly ServiceFaq[] = [
  {
    question: "What happens at a bail hearing?",
    answer:
      "The court stage can involve filing, notice, objections, arguments, an order, or another date depending on the papers and forum. The exact step depends on the FIR or complaint, remand stage, sections invoked, prior orders, and what is listed that day.",
  },
  {
    question: "What papers should be ready before a bail hearing?",
    answer:
      "FIR or complaint details, remand papers, notices, prior orders, next-date information, identity and address papers for surety if already discussed, and a short chronology are useful if available.",
  },
  {
    question: "Can this guide say whether bail will be granted?",
    answer:
      "No. Bail depends on the facts, court stage, sections invoked, prior record, objections, conditions, and the court hearing the matter. This guide explains procedure context, not the likely result of a specific case.",
  },
  {
    question: "Which court in Hyderabad handles Sessions bail hearings?",
    answer:
      "Sessions bail applications, whether regular bail under BNSS Section 483 or anticipatory bail under BNSS Section 482, are heard by the Sessions Court having territorial jurisdiction over the concerned police station, or by the High Court for the State of Telangana. Which specific court in Hyderabad or Ranga Reddy jurisdiction applies depends on the police station and offence sections.",
  },
  {
    question: "How long does it take to get released after bail is granted?",
    answer:
      "Release does not happen at the moment bail is pronounced in court. After a bail order is passed, the applicant must comply with it, which usually means executing the bond and, where the order requires them, furnishing sureties for verification, and then waiting for the release warrant to reach the prison authorities. The actual time depends on document readiness, surety verification, and court-office processing.",
  },
  {
    question: "Can a bail hearing proceed without the accused being present in court?",
    answer:
      "Yes, in most regular bail hearings after remand, the advocate appears and argues on behalf of the accused unless the court specifically directs personal production. For anticipatory bail under BNSS Section 482, the applicant is not in custody when the petition is filed, though the court may direct appearance or cooperation with investigation as a condition.",
  },
  {
    question: "What documents are needed for bail surety verification in Hyderabad?",
    answer:
      "Courts generally require the proposed surety's government-issued photo identity card, current address proof, recent photographs, and financial or solvency records, such as property tax receipts, title documents, salary certificates, or fixed-deposit details, depending on the bond amount and conditions set in the bail order. Keeping these papers ready avoids post-order delays.",
  },
] as const;

export const criminalDefenseFaqs: readonly ServiceFaq[] = [
  {
    question: "What details help at the first criminal-defense discussion?",
    answer:
      "The complaint or FIR, notices, sections invoked, court name, next date, prior orders, and a short chronology of what has happened are useful.",
  },
  {
    question: "Is this page legal advice for my case?",
    answer:
      "No. It is general information. Advice depends on reading the papers, hearing the facts, and checking the current court stage.",
  },
  {
    question: "When might High Court steps be discussed?",
    answer:
      "High Court steps may be discussed when the papers raise a question around quashing, revision, appeal, bail, or an order from a lower court. Whether that is appropriate depends on the file.",
  },
  {
    question: "Which criminal law applies in Hyderabad after July 2024: IPC/CrPC or BNS/BNSS?",
    answer:
      "The Bharatiya Nyaya Sanhita, 2023 (BNS) and Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) replaced the IPC and CrPC from 1 July 2024. Which penal code applies depends on when the alleged offence was committed: acts on or after 1 July 2024 fall under BNS, while acts before that date remain governed by the IPC (BNS s.358), even if the FIR is registered later. The procedural code is decided separately under its own transition provisions. An advocate should verify which code governs your file.",
  },
  {
    question: "Which court in Hyderabad hears criminal cases and FIR quashing petitions?",
    answer:
      "Criminal complaints, remand proceedings, and trials are heard by the jurisdictional Magistrate or Sessions Court depending on the offence, while FIR quashing petitions under BNSS Section 528 (formerly CrPC Section 482) can only be filed before the High Court for the State of Telangana. Appeals and revisions also move up to Sessions or the High Court.",
  },
  {
    question: "Can I challenge an FIR without appearing at the police station first?",
    answer:
      "Yes, an aggrieved person may instruct an advocate to evaluate an anticipatory bail application under BNSS Section 482 or an FIR quashing petition under BNSS Section 528 before the High Court without first surrendering at the police station. However, police notices and investigation directions still require legal compliance, and the appropriate step depends on the FIR and stage.",
  },
  {
    question: "How long does a criminal trial take in Hyderabad?",
    answer:
      "Criminal trial duration cannot be predicted in advance. Timelines depend on the pace of investigation, filing of the charge sheet, appearance of all accused, framing of charges, number of prosecution and defence witnesses, court roster congestion, and any interim revisions or High Court stays. Regular tracking of each listing keeps preparation current.",
  },
] as const;

export const cyberCrimeComplaintsFaqs: readonly ServiceFaq[] = [
  {
    question: "What records help for a cyber-crime complaint discussion?",
    answer:
      "Screenshots, links, usernames, phone numbers, email records, transaction IDs, bank messages, complaint acknowledgements, FIR or notice papers, platform responses, and a short chronology are useful if available.",
  },
  {
    question: "Is this a technical cybersecurity or account-recovery service?",
    answer:
      "No. This page is about legal next-step context around complaint papers, FIRs, notices, evidence records and court stages. Technical account recovery or takedown work is outside this page.",
  },
  {
    question:
      "Can this page say whether police action or recovery will happen?",
    answer:
      "No. Police action, recovery, platform response or court relief depends on the facts, records, complaint stage, forum and investigation. The papers have to be read before any next step can be discussed.",
  },
  {
    question: "What is the time limit to report financial cyber fraud in India?",
    answer:
      "Financial cyber fraud should be reported immediately, ideally within minutes or hours, by calling the national helpline 1930 and submitting details on cybercrime.gov.in. Prompt reporting gives banks and payment intermediaries a better chance to mark or hold disputed transfers before funds are withdrawn, though recovery depends on timing, banking channels, and investigation.",
  },
  {
    question: "Which police unit handles cyber crime complaints in Hyderabad?",
    answer:
      "Reports logged through 1930 or cybercrime.gov.in are routed to the jurisdictional cyber crime police station or local police cyber cell based on the complainant's address and transaction trail. In Hyderabad and Cyberabad, dedicated cyber crime units examine digital records, freeze requests, and FIR registration under the Information Technology Act, 2000 and BNS 2023.",
  },
  {
    question: "Can I report a cyber crime online without visiting a police station first?",
    answer:
      "Yes, you can file an initial report online at cybercrime.gov.in or call 1930 for financial fraud without first visiting a police station. However, police verification, recording of statements, submission of original digital devices or records, or follow-up on an FIR or bank-freeze release often requires in-person attendance or advocate representation later.",
  },
  {
    question: "What documents are needed to address a frozen bank account in a cyber case?",
    answer:
      "To discuss a bank account freeze or lien linked to a cyber complaint, gather the bank's freeze notice, transaction reference or UTR numbers, cyber police station details, KYC identity proof, and business invoices or source-of-funds records explaining the disputed credit. The appropriate court or police step depends on whether you are a complainant, third party, or accused.",
  },
] as const;

export const cyberCrimeComplaintFormatFaqs: readonly ServiceFaq[] = [
  {
    question: "Where can a cyber-crime complaint be reported in India?",
    answer:
      "The National Cyber Crime Reporting Portal accepts cyber-crime complaints online at cybercrime.gov.in. For immediate cyber financial fraud reporting, the official portal directs people to call 1930. Contact local police or 112 in an emergency.",
  },
  {
    question: "What details should a cyber crime complaint contain?",
    answer:
      "Include a dated chronology, the relevant phone numbers, email addresses, usernames, profile links, URLs, UPI or account identifiers, transaction IDs, amounts, screenshots, original files, and earlier complaint or acknowledgement numbers.",
  },
  {
    question: "Should passwords, PINs or one-time codes be included?",
    answer:
      "No. Do not put passwords, PINs or one-time codes into a complaint template or send them by message. Use only verified bank, platform, portal and police channels for account-security steps.",
  },
  {
    question: "Is this page a filing-ready complaint template?",
    answer:
      "No. It provides a general structure and evidence checklist. The correct wording and legal next step depend on the event, records, loss, parties, complaint stage, police papers and any later court process.",
  },
  {
    question: "How long does it take to submit a complaint on cybercrime.gov.in?",
    answer:
      "Submitting an online report on cybercrime.gov.in typically takes under an hour once your personal details, dated chronology, suspect identifiers, transaction reference numbers, and screenshots are ready. For ongoing or recent financial fraud, call helpline 1930 first so the transaction alert goes out immediately before you assemble detailed attachments.",
  },
  {
    question: "Can I file a cyber crime complaint without knowing the fraudster's name?",
    answer:
      "Yes, you do not need to know the perpetrator's real identity to file a cyber crime complaint. List every digital identifier available from the incident, including phone numbers, UPI IDs, bank account numbers, email addresses, social-media handles, profile URLs, website links, and transaction reference numbers, so investigators can trace the trail.",
  },
  {
    question: "What documents should accompany a written cyber crime complaint?",
    answer:
      "Attach a one-page dated chronology, uncropped full-screen screenshots showing sender details and timestamps, bank or wallet statements with UTR numbers, original emails with full headers, call logs, and any portal or bank complaint acknowledgements. Keep original digital files unedited on your device and submit working copies.",
  },
  {
    question: "Which helpline or portal should I use first for UPI fraud in Hyderabad?",
    answer:
      "For UPI or online banking fraud in Hyderabad, call the national cyber fraud helpline 1930 immediately, notify your bank through its verified fraud channel, and register the full complaint on cybercrime.gov.in. If there is an immediate physical threat or emergency, contact local police or dial 112 right away.",
  },
] as const;

export const propertyDisputesFaqs: readonly ServiceFaq[] = [
  {
    question: "What property papers are useful for the first discussion?",
    answer:
      "Sale deeds, link documents, settlement or gift deeds, partition papers, encumbrance records, tax receipts, municipal or revenue records, notices, and any case papers are useful if available.",
  },
  {
    question: "Does a property dispute always need a civil suit?",
    answer:
      "Not always. The next step can be a notice, reply, document review, settlement discussion, interim application, suit, appeal, or execution step depending on the documents and current stage.",
  },
  {
    question: "What can be discussed before sharing original documents?",
    answer:
      "You can discuss the property location, relationship between parties, possession, documents available, notices received, court stage, and immediate deadlines. Originals can be handled later if needed.",
  },
  {
    question: "What documents prove ownership in a Hyderabad property dispute?",
    answer:
      "A single registered sale deed is rarely sufficient by itself to prove clear title. Civil courts generally examine a continuous chain of title deeds, commonly tracing 30 years of link documents, along with the Encumbrance Certificate, municipal or revenue records, property tax receipts, approved plans, and evidence of actual physical possession.",
  },
  {
    question: "How long does a civil property dispute take in Hyderabad?",
    answer:
      "There is no standard duration for a property suit in Hyderabad or Telangana. Timelines vary widely depending on summons service, pleadings, interim injunction applications, advocate-commissioner surveys, number of witnesses, document verification, and any revisions or appeals to higher courts. Interim protection is assessed separately from final disposal.",
  },
  {
    question: "Can I file a property dispute without having original sale deeds?",
    answer:
      "Yes, a civil claim can be discussed using certified copies obtained from the Sub-Registrar's office if the originals are lost, destroyed, or held by another party or lender. However, relying on secondary evidence requires proper pleadings and explanation before the court under applicable evidence rules, so inspect what records exist first.",
  },
  {
    question: "Which court in Hyderabad hears property title and partition suits?",
    answer:
      "Suits for declaration of title, partition, possession, or injunction are filed before the competent Civil Court having territorial jurisdiction where the immovable property is situated and pecuniary jurisdiction based on the suit's valuation. Appeals and revisions from civil court orders may move to higher appellate courts or the High Court for Telangana.",
  },
] as const;

export const propertyDisputeCourtsFaqs: readonly ServiceFaq[] = [
  {
    question: "Which court handles a property dispute in Telangana?",
    answer:
      "The forum cannot be chosen from a web page. It depends on the property location, relief sought, valuation, parties, documents, pending orders, and current stage.",
  },
  {
    question: "What papers help before discussing a property court case?",
    answer:
      "Sale deeds, link documents, encumbrance records, revenue or municipal papers, possession records, notices, photographs, pleadings, orders, and next-date details are useful if available.",
  },
  {
    question: "Is every property dispute a civil suit?",
    answer:
      "No. The next step may be a notice, reply, document review, interim application, suit, execution, appeal, revision, or High Court discussion depending on the file and current stage.",
  },
  {
    question: "What determines which Civil Court hears a property suit in Telangana?",
    answer:
      "Jurisdiction depends on three main factors under the Code of Civil Procedure, 1908: where the immovable property is physically situated (territorial jurisdiction), the legal relief sought such as declaration, partition, or injunction (subject-matter jurisdiction), and the statutory valuation of the claim (pecuniary jurisdiction). All three are checked before drafting.",
  },
  {
    question: "Can revenue or mutation records decide property ownership in Telangana?",
    answer:
      "No. Revenue records, mutation entries, or tax assessments are administrative and fiscal records and do not by themselves confer or extinguish legal title when ownership is disputed. Contested questions of title and possession are adjudicated by competent Civil Courts based on registered deeds, link documents, and evidence.",
  },
  {
    question: "How long does an interim injunction hearing take in a Telangana property court?",
    answer:
      "Interim injunction applications under Order XXXIX of the Code of Civil Procedure are taken up based on the urgency shown in the pleadings and court roster. Depending on the facts, the court may issue urgent notice to the opposite side before hearing arguments or consider ad-interim relief in exceptional urgency.",
  },
  {
    question: "What documents should be ready before filing a property suit in Telangana?",
    answer:
      "Organize the registered sale deeds and earlier link documents, an up-to-date Encumbrance Certificate, survey sketch or boundary details, municipal or revenue records, property tax receipts, photographs showing current status or interference, prior legal notices and replies, and any earlier court orders relating to the land or building.",
  },
] as const;

export const consumerForumComplaintsFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers help for a consumer complaint discussion?",
    answer:
      "Bills, receipts, order records, warranty papers, service records, complaint numbers, emails, messages, platform responses, photographs, notices, replies, and any forum papers are useful if available.",
  },
  {
    question: "Does every consumer complaint go before a consumer commission?",
    answer:
      "No. The next step depends on the transaction, documents, limitation, value involved, parties, forum, prior complaint record, and whether another legal route needs to be discussed.",
  },
  {
    question: "Can builder-service issues be discussed on this page?",
    answer:
      "They can be discussed when the papers show a consumer-service relationship, payment record, promised service, delay, defect, notice, reply, or pending forum stage. The correct forum depends on the file.",
  },
  {
    question: "Which consumer commission hears complaints in Hyderabad and what are the limits?",
    answer:
      "Under the Consumer Protection Act, 2019, pecuniary jurisdiction is based on the value of goods or services paid as consideration: the District Commission hears claims up to ₹50 lakh, the State Commission hears claims above ₹50 lakh up to ₹2 crore, and the National Commission hears claims above ₹2 crore.",
  },
  {
    question: "What is the time limit to file a consumer complaint in India?",
    answer:
      "Under Section 69 of the Consumer Protection Act, 2019, a consumer complaint must be filed within two years from the date on which the cause of action arises. A commission may condone delay only if the complainant shows sufficient cause and the commission records its reasons in writing.",
  },
  {
    question: "Can I file a consumer complaint without sending a legal notice first?",
    answer:
      "Sending a formal advocate's legal notice is not always a strict statutory prerequisite, though prior written complaints, emails, or notices to the seller or service provider help document the grievance and refusal to resolve. Whether to issue a notice before filing depends on the transaction, contract terms, and limitation.",
  },
  {
    question: "How can I file a consumer complaint online from Hyderabad?",
    answer:
      "Consumer complaints can be filed online through e-Jagriti (e-jagriti.gov.in), the official platform that replaced e-Daakhil from 1 January 2025, before the appropriate District, State, or National Consumer Disputes Redressal Commission. You will need indexed copies of invoices, payment proofs, warranties, correspondence, and a clear statement of facts and relief claimed.",
  },
] as const;

export const legalNoticesFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers help for a legal-notice discussion?",
    answer:
      "The notice received or proposed, envelope or delivery proof, agreement, property or lease papers, invoices, payment records, messages, photographs, earlier complaints, prior replies, deadline details and current stage are useful if available.",
  },
  {
    question: "Does every civil matter need a legal notice?",
    answer:
      "No. Whether a notice or reply needs to be discussed depends on the facts, documents, contract, statute, limitation, forum and current stage. A notice should not be assumed from this page alone.",
  },
  {
    question: "Can this page provide a reply template?",
    answer:
      "No. A reply depends on the papers, facts, risk, deadline and the record that needs to be created. This page gives general context, not a template or legal advice for a specific matter.",
  },
  {
    question: "What is the time limit to reply to a legal notice?",
    answer:
      "A typical civil legal notice specifies a response window such as 7, 15, or 30 days, though statutory notices carry stricter legal rules. For example, under Section 138 of the Negotiable Instruments Act, 1881, the drawer gets 15 days from receiving the demand notice to pay. Check the receipt date immediately.",
  },
  {
    question: "Can I send a legal notice without an advocate?",
    answer:
      "A party can send a written demand directly in many general civil matters, but formal legal notices, especially statutory notices such as cheque dishonour demands under NI Act Section 138 or lease terminations, are commonly drafted and sent through an advocate so dates, claims, and legal grounds are accurately preserved.",
  },
  {
    question: "What happens if someone ignores a legal notice in Hyderabad?",
    answer:
      "Ignoring a legal notice is not itself a criminal offence, but failing to respond can miss an opportunity to correct wrong facts or settle early and can become part of the court record. In statutory matters like NI Act Section 138, non-payment within 15 days allows the payee to file a complaint.",
  },
  {
    question: "What documents are needed before issuing a legal notice?",
    answer:
      "Before drafting a legal notice, collect the underlying contract, sale agreement, or lease deed, invoices and bank payment statements, prior emails or WhatsApp messages, delivery proofs, and a dated chronology of events. Accurate documentary backing prevents overstated claims that could undermine credibility if litigation follows.",
  },
] as const;

export const legalNoticeReplyFormatFaqs: readonly ServiceFaq[] = [
  {
    question:
      "Can I download a legal notice reply format in Word from this page?",
    answer:
      "No. This page explains a common structure and preparation checklist, but it does not provide a filing-ready Word template. The wording depends on the complete notice, documents, facts, deadline and the record that may be used later.",
  },
  {
    question: "How soon should a legal notice be answered?",
    answer:
      "Read the response date in the notice promptly, but do not treat it as the only time question. Receipt, contract terms, limitation, a statutory step, a pending case and earlier communications may affect the response plan.",
  },
  {
    question: "Should every allegation be denied?",
    answer:
      "No. A reply may admit a supported fact, deny an incorrect allegation, explain incomplete context, ask for a record, or state that a claim is not supported. The documents should guide the position.",
  },
  {
    question: "What should I share for a first reply discussion?",
    answer:
      "Share the complete notice and annexures, delivery proof, a dated chronology, the main agreement or transaction papers, payment records, messages, prior complaints or replies, and any pending court or authority papers.",
  },
  {
    question: "Can I reply to a legal notice without hiring an advocate?",
    answer:
      "While you are legally permitted to reply personally, a written reply becomes part of the permanent evidentiary record if the dispute reaches court. A review of the notice against your agreements and receipts may help identify possible admissions, unsupported denials, or missed statutory issues.",
  },
  {
    question: "How should a legal notice reply be dispatched for valid proof?",
    answer:
      "Send the signed reply by Registered Post with Acknowledgement Due or Speed Post to the sender's advocate and party address shown on the notice. Preserve a signed office copy, the original postal receipt, and downloaded delivery tracking alongside the original notice and envelope.",
  },
  {
    question: "What is the time limit if a notice asks for a reply within 15 days?",
    answer:
      "Count the timeline carefully from the date of actual receipt shown on the postal envelope or tracking record. Importantly, if the notice is under Section 138 of the Negotiable Instruments Act, 1881, those 15 days represent the statutory window to make payment before a criminal complaint can be initiated.",
  },
  {
    question: "What documents should be enclosed with a legal notice reply?",
    answer:
      "Enclosing supporting documents with a reply is optional and strategic rather than automatic. While sharing clear payment receipts or prior written settlements can resolve misunderstandings early, every annexure should be vetted against your chronology so incomplete or unverified records are not disclosed prematurely.",
  },
] as const;

export const specificPerformanceFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers help for a specific-performance discussion?",
    answer:
      "The agreement, payment receipts, bank records, notices, replies, emails or messages, possession or delivery papers, earlier case papers, orders, and next-date details are useful if available.",
  },
  {
    question: "Does every broken agreement lead to specific performance?",
    answer:
      "No. The next step depends on the contract, facts, limitation, conduct of the parties, available remedies, forum and court stage. The papers have to be read first.",
  },
  {
    question:
      "Can interim relief be discussed with a specific-performance matter?",
    answer:
      "It can be discussed when the agreement, possession or delivery context, urgency, documents and current court stage are clear. Whether any interim step is suitable depends on the file.",
  },
  {
    question: "What must a plaintiff prove in a specific performance suit in India?",
    answer:
      "Under the Specific Relief Act, 1963 (as amended in 2018), the party seeking specific performance must establish a valid, enforceable agreement and prove continuous readiness and willingness to perform their own contractual obligations, such as paying the agreed balance consideration within the stipulated terms.",
  },
  {
    question: "Can I file for specific performance without paying the full price upfront?",
    answer:
      "Yes, full payment prior to filing is not required where the sale agreement or contract schedules the balance payment at execution or registration. However, the plaintiff must demonstrate financial capacity and continuous readiness and willingness to pay the agreed balance as directed by the contract or court.",
  },
  {
    question: "Which court in Hyderabad handles specific performance suits for property?",
    answer:
      "A suit for specific performance of an agreement to sell immovable property is filed before the competent Civil Court having territorial jurisdiction where the property is located and pecuniary jurisdiction determined by the agreement's value. Appeals and interim revisions lie before higher appellate courts or the High Court for Telangana.",
  },
  {
    question: "What is the time limit to file a specific performance suit?",
    answer:
      "Limitation for a specific performance suit is governed by the Limitation Act, 1963 and turns on the date fixed for performance in the contract or, if no date is fixed, when the plaintiff has notice that performance is refused. Review the agreement and correspondence promptly so no deadline lapses.",
  },
] as const;

export const injunctionInterimReliefFaqs: readonly ServiceFaq[] = [
  {
    question:
      "What papers help for an injunction or interim-relief discussion?",
    answer:
      "Property or contract papers, notices, replies, photographs, messages, possession details, prior orders, pleadings, affidavits, and next-date details are useful if available.",
  },
  {
    question: "Does every civil dispute support interim relief?",
    answer:
      "No. The next step depends on the facts, documents, possession, urgency, limitation, relief sought, current forum and court stage. The file has to be read first.",
  },
  {
    question: "Can this be discussed before a suit is filed?",
    answer:
      "Yes. A first conversation can cover the papers, what has changed, immediate deadlines, and whether any notice, reply, suit, interim application, or another step needs to be discussed.",
  },
  {
    question: "Which law governs temporary injunctions in Hyderabad civil courts?",
    answer:
      "Temporary injunctions sought during a pending civil suit are governed by Order XXXIX Rules 1 and 2 of the Code of Civil Procedure, 1908, while perpetual and mandatory injunctions are governed by the Specific Relief Act, 1963. Relief depends on the pleadings, documents, and current court stage.",
  },
  {
    question: "What three factors do courts check before granting a temporary injunction?",
    answer:
      "To grant a temporary injunction, Indian civil courts examine whether the applicant shows a prima facie case on the records, whether the balance of convenience favours preserving the status quo, and whether refusing interim restraint would cause irreparable injury that cannot be adequately compensated in money.",
  },
  {
    question: "Can I get an urgent stay or injunction without prior notice to the other side?",
    answer:
      "Under Order XXXIX Rule 3 of the Code of Civil Procedure, 1908, giving notice to the opposite party is the general rule. However, a court may grant an ex parte ad-interim injunction only where it records reasons showing that delay caused by serving notice would defeat the object of the injunction.",
  },
  {
    question: "How long does a temporary injunction remain in force?",
    answer:
      "An ad-interim or temporary injunction remains effective for the duration specified in the court's order, until further orders, or until final disposal of the injunction application or main suit. Either party may apply to vary, discharge, or appeal the order under applicable civil procedure rules.",
  },
] as const;

export const commercialContractsFaqs: readonly ServiceFaq[] = [
  {
    question: "What should I bring for a contract review discussion?",
    answer:
      "Bring the draft contract, earlier versions, emails or messages about the deal, invoices or purchase orders if available, and a short note on what worries you in the document.",
  },
  {
    question: "Can a first conversation happen before a draft exists?",
    answer:
      "Yes. You can discuss the business arrangement, payment terms, delivery obligations, confidentiality, ownership of work, termination, and dispute forum before a draft is prepared.",
  },
  {
    question: "Does every commercial dispute need a court case?",
    answer:
      "Not always. The next step may be a notice, reply, negotiation, settlement document, interim application, suit, arbitration-related step, or appeal depending on the contract and current stage.",
  },
  {
    question: "What makes a commercial contract legally valid in India?",
    answer:
      "Under the Indian Contract Act, 1872, an enforceable commercial contract requires a lawful offer and acceptance, free consent of competent parties, lawful consideration, and a lawful object not declared void by law. Proper execution, signatory authority, and applicable stamp duty also affect whether the document can be relied upon in court.",
  },
  {
    question: "Can an email exchange or unsigned draft be enforced as a contract?",
    answer:
      "Depending on the facts and conduct of the parties, clear written emails, purchase orders, and part performance may sometimes establish binding contractual terms. However, unsigned drafts, missing essential terms, or stamp-duty defects create avoidable evidentiary disputes, so formal execution of the final agreement is far safer.",
  },
  {
    question: "Which court in Hyderabad handles commercial contract disputes?",
    answer:
      "The forum depends on the contract's jurisdiction or arbitration clause, where the cause of action arose or the defendant carries on business, and whether the dispute meets statutory criteria and pecuniary thresholds for Commercial Courts or falls before regular Civil Courts. Review the dispute clause before taking action.",
  },
  {
    question: "What documents should be reviewed before signing a vendor or service agreement?",
    answer:
      "Review the main contract alongside all schedules, statements of work, pricing tables, tax provisions, intellectual property ownership, confidentiality, indemnity, limitation of liability, termination notice periods, and prior negotiation emails. Checking these together prevents contradictions between commercial promises and boilerplate legal clauses.",
  },
] as const;

export const successionProbateFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers are useful for a succession discussion?",
    answer:
      "A will, death certificate, family tree or legal-heir papers, property papers, bank or investment records, notices, and earlier case papers are useful if available.",
  },
  {
    question: "Does every succession matter need probate?",
    answer:
      "No. The next step depends on the document, assets, family members involved, objections, and the forum or authority before which the matter may need to be placed.",
  },
  {
    question: "Can this page decide inheritance shares?",
    answer:
      "No. This page is general information. Shares, objections, family arrangements, and court steps depend on the papers, facts, family history, and applicable law.",
  },
  {
    question: "What is the difference between probate and a succession certificate?",
    answer:
      "Under the Indian Succession Act, 1925, probate is a court-certified copy of a will establishing its validity and the executor's authority. A succession certificate, by contrast, is typically issued for debts and securities (such as bank balances or shares) when there is no probated will governing those assets.",
  },
  {
    question: "Can property be transferred without probate in Telangana?",
    answer:
      "The Repealing and Amending Act, 2025 omitted Section 213 of the Indian Succession Act, so probate is no longer a legal precondition for acting on a will. Banks, housing societies, buyers or registering authorities may still ask for probate or another court order, especially where heirs disagree; review the will and records first.",
  },
  {
    question: "Which court in Hyderabad grants probate or a succession certificate?",
    answer:
      "Probate and letters of administration are sought before the competent District Court, usually where the deceased had a fixed place of abode or where property is situated. A succession certificate is granted by the District Judge where the deceased ordinarily resided at death or, only if there was no fixed place of residence, where any of the property is found (Indian Succession Act, 1925, s.371). Valuation and court-fee rules also apply.",
  },
  {
    question: "What documents are needed for a succession certificate or probate petition?",
    answer:
      "Applicants generally need the death certificate, the original will and witness particulars if a will exists, details of all Class-I or legal heirs, identity and address proofs, and complete schedules of bank accounts, securities, or immovable property. Missing heir details or unclear asset descriptions commonly delay court notices.",
  },
] as const;

export const highCourtMattersFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers help for a High Court discussion?",
    answer:
      "The order under challenge, lower-court or authority papers, pleadings, FIR or complaint if relevant, notices, certified copies, next-date details, and filing deadlines are useful if available.",
  },
  {
    question: "Does every adverse order go to the High Court?",
    answer:
      "No. Whether a High Court step can be discussed depends on the order, forum below, limitation, facts, available remedy, and the question that can properly be raised.",
  },
  {
    question: "When might quashing, revision or writ steps be discussed?",
    answer:
      "They may be discussed when the papers raise a question around jurisdiction, procedure, public-authority action, criminal proceedings, or an order from a lower forum. The file has to be read first.",
  },
  {
    question: "Which cases can be filed directly in the High Court for Telangana?",
    answer:
      "Direct filings before the High Court for the State of Telangana commonly include writ petitions under Article 226 of the Constitution, FIR or criminal proceeding quashing petitions under BNSS Section 528 (formerly CrPC Section 482), and anticipatory or regular bail applications under BNSS Sections 482 or 483. Other matters arrive via appeal or revision.",
  },
  {
    question: "What is the time limit to file a writ petition under Article 226?",
    answer:
      "There is no rigid statutory limitation period prescribed for filing a writ petition under Article 226 of the Constitution. However, writ jurisdiction is discretionary, and the High Court expects litigants to approach promptly; unexplained delay or laches can result in the petition not being entertained.",
  },
  {
    question: "Can I approach the High Court without using lower-court remedies first?",
    answer:
      "In writ matters under Article 226, courts generally expect an applicant to pursue available alternative statutory remedies unless the record shows lack of jurisdiction, breach of natural justice, or exceptional grounds. For criminal quashing under BNSS Section 528 or revisions, admissibility depends on the FIR, stage, and order challenged.",
  },
  {
    question: "What documents are required for an FIR quashing petition in Hyderabad?",
    answer:
      "A quashing petition under BNSS Section 528 (formerly CrPC Section 482) typically requires a legible copy of the FIR, complaint, charge sheet if already filed, relevant contracts or transaction records, any compromise or settlement affidavit if applicable, and a clear dated chronology explaining why the proceedings warrant review.",
  },
] as const;

export const familyMatrimonialFaqs: readonly ServiceFaq[] = [
  { question: "What should spouses discuss before a joint petition?", answer: "List agreed terms for support, belongings and parenting. Mark any unresolved points separately so both spouses can check the draft against the same record." },
  { question: "Can support be sought during divorce proceedings?", answer: "Where the Hindu Marriage Act applies, section 24 deals with interim maintenance and litigation expenses. Section 25 deals with permanent alimony." },
  { question: "Is there a separate provision for a Hindu wife?", answer: "Section 18 of the Hindu Adoptions and Maintenance Act 1956 addresses a Hindu wife's maintenance. Earlier orders and payments matter when considering overlapping claims." },
  { question: "Which financial papers are useful?", answer: "Compare monthly income, rent, school bills and medical expenses with statements showing what each person has already paid. Note irregular expenses separately." },
];

export const bankingFinancialFaqs: readonly ServiceFaq[] = [
  { question: "What should a guarantor check?", answer: "Read the signed guarantee alongside the sanction letter, later changes and demand. Check the account number, amount and capacity in which each person signed." },
  { question: "How can I document recovery harassment?", answer: "Keep a dated log of calls and visits, messages, caller details and complaints to the lender. Track any court notices separately." },
  { question: "Does a returned cheque matter?", answer: "Section 138 of the Negotiable Instruments Act 1881 may apply. Retain the cheque, return memo, demand notice and delivery records with the underlying agreement." },
  { question: "Can a written debt follow a summary procedure?", answer: "CPC Order XXXVII may cover qualifying liquidated money claims on written contracts or specified negotiable instruments. Compare the amount claimed with the signed terms and payments." },
];

export const firRegistrationFaqs: readonly ServiceFaq[] = [
  { question: "Is an online acknowledgement an FIR number?", answer: "Check whether the receipt identifies an FIR, the registering station and crime number. Keep the original submission even if another number is assigned later." },
  { question: "How should the complaint describe events?", answer: "Give the time, place and sequence. Separate what you witnessed from what others told you. Keep original messages and list witnesses." },
  { question: "What if a case was pending on 1 July 2024?", answer: "Section 531 of BNSS preserves the old procedure for covered pending proceedings. Check the investigation or court stage at the transition." },
  { question: "Does a quashing request address arrest risk?", answer: "Bail and anticipatory bail are separate questions. Record any arrest, police notice, hearing date and interim order for independent assessment." },
];

export const draftingFilingFaqs: readonly ServiceFaq[] = [
  { question: "How is a legal notice or reply drafted?", answer: "Compare the agreement, correspondence and payment history. Identify each demand, the facts accepted or disputed and any date stated for a response. Keep proof of delivery." },
  { question: "What should an agreement specify?", answer: "Check the parties' roles, work to be delivered, payment schedule, changes, termination and how notices will be sent. Compare the final text with all schedules." },
  { question: "How should scans be organised?", answer: "Keep originals separately. Check signatures, reverse sides and page order. Use descriptive file names and verify that the index points to the right pages." },
  { question: "What happens after submission?", answer: "Case support includes keeping the acknowledgement, tracking registry objections, preparing corrections and recording the case number and hearing dates when available. Keep a copy of the version actually filed." },
];

export const chequeDishonourFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers help for a cheque-dishonour discussion?",
    answer:
      "The cheque, bank return memo, demand notice, postal or delivery proof, transaction papers, invoices, messages, replies, summons, complaint copy, and next-date details are useful if available.",
  },
  {
    question: "Does this page decide whether a complaint can be filed?",
    answer:
      "No. Filing depends on the cheque, return reason, notice timeline, documents, limitation, and facts. The papers have to be read before a next step can be discussed.",
  },
  {
    question: "Can settlement be discussed in a cheque-dishonour matter?",
    answer:
      "It can be discussed when the parties' positions, payment history, court stage, and documents are clear. Settlement or compounding depends on the matter and cannot be assumed from this page.",
  },
  {
    question: "What is the time limit to send a cheque bounce notice under Section 138?",
    answer:
      "Under Section 138 of the Negotiable Instruments Act, 1881, the payee must send a written demand notice within 30 days of receiving information from the bank that the cheque was returned unpaid. Missing this 30-day notice window generally bars prosecution under Section 138, though civil recovery options may still be examined.",
  },
  {
    question: "How much time does the drawer get to pay after receiving a Section 138 notice?",
    answer:
      "The drawer has 15 days from the date of receiving the written demand notice to pay the cheque amount. If full payment is made within those 15 days, no Section 138 offence is completed; if payment is not made, the cause of action arises to file a complaint within one month under Section 142.",
  },
  {
    question: "Which court in Hyderabad handles Section 138 cheque bounce cases?",
    answer:
      "Section 138 complaints are filed before the competent Judicial Magistrate court having territorial jurisdiction, as provided under Section 142(2) of the Negotiable Instruments Act, 1881: where the cheque was delivered for collection through an account, the court where the payee's bank branch maintaining that account is located; where it was presented directly for payment otherwise than through an account, the court where the drawer's bank branch is located.",
  },
  {
    question: "Can a cheque bounce case be filed without sending a demand notice?",
    answer:
      "No. Issuing a valid written demand notice within 30 days of receiving information from the bank that the cheque was returned unpaid, and allowing the 15-day payment period after receipt to expire are mandatory statutory steps under Section 138 of the Negotiable Instruments Act, 1881. Postal or other proof of dispatch and service helps establish that the notice was served, subject to the presumptions courts apply to correctly addressed notices.",
  },
] as const;

export const chequeBounceProcedureFaqs: readonly ServiceFaq[] = [
  {
    question: "What is the usual sequence in a cheque-bounce case?",
    answer:
      "The sequence is usually read through the cheque, bank return memo, notice, payment-window context, complaint papers if filed, summons, evidence stage, and any settlement, appeal or revision context. The exact next step depends on the dates, documents and current court stage.",
  },
  {
    question: "What papers help before discussing complaint filing or summons?",
    answer:
      "The cheque, bank return memo, demand notice, postal or delivery proof, transaction papers, invoices, messages, replies, complaint copy, summons and next-date details are useful if available.",
  },
  {
    question:
      "Can this guide calculate notice period, limitation or court fees?",
    answer:
      "No. Dates, limitation and court-fee questions depend on the papers, forum, filing stage and current record. The documents have to be read before a specific next step can be discussed.",
  },
  {
    question: "What is the time limit to file a cheque bounce complaint in court?",
    answer:
      "Under Section 142 of the Negotiable Instruments Act, 1881, a Section 138 complaint must be filed within one month from the date the cause of action arises, that is, after the 15-day payment period following receipt of the demand notice expires. Late filing is only entertained if the court accepts sufficient cause for delay.",
  },
  {
    question: "How long does a Section 138 cheque bounce case take in Hyderabad?",
    answer:
      "Case duration cannot be predicted and varies from court to court. Timelines depend on how quickly summons are served on the accused, appearance and bail formalities, plea recording, complainant and defence evidence, cross-examination, interim applications, and whether the parties reach a settlement or compounding.",
  },
  {
    question: "Can I settle or compound a cheque bounce case after filing?",
    answer:
      "Yes, an offence under Section 138 of the Negotiable Instruments Act, 1881 is compoundable under Section 147. Parties may record a mutually agreed settlement or compromise before the Magistrate or appellate court at any stage, subject to applicable court procedures and terms agreed between the parties.",
  },
  {
    question: "What documents are required to file a Section 138 complaint?",
    answer:
      "A complainant must place on record the original dishonoured cheque, the bank's return memo showing the reason and date of dishonour, a copy of the written demand notice, postal dispatch receipts and delivery or tracking proof, and supporting invoices, ledger entries, or agreements showing a legally enforceable debt.",
  },
] as const;

export const tenancyEvictionFaqs: readonly ServiceFaq[] = [
  {
    question: "What papers help for a tenancy or eviction discussion?",
    answer:
      "The lease or tenancy papers, rent receipts, payment records, notices, replies, messages, property papers, photographs, case papers, orders, and next-date details are useful if available.",
  },
  {
    question: "Is this page only for landlords or only for tenants?",
    answer:
      "No. This page is general information for either side of a tenancy or possession dispute. Advice depends on the papers, facts, notices, possession, court stage, and applicable law.",
  },
  {
    question: "Does every tenancy dispute need a court filing?",
    answer:
      "Not always. The next step may be a notice, reply, discussion, interim application, suit, execution, revision, or appeal depending on the documents and current stage.",
  },
  {
    question: "What is the notice period to terminate a month-to-month lease in India?",
    answer:
      "Where the Transfer of Property Act, 1882 applies and no contrary written contract exists, Section 106 generally provides 15 days' written notice for monthly residential or commercial tenancies and 6 months' notice for agricultural or manufacturing leases. However, written lease terms and applicable state rent laws must be checked first.",
  },
  {
    question: "Can a landlord evict a tenant without a court order in Hyderabad?",
    answer:
      "No. Even if a lease term has expired or rent is overdue, a landlord cannot forcibly dispossess a tenant, lock the premises, or disconnect water or electricity without due process of law. Recovery of possession requires valid notice and an order or decree from the competent court or authority.",
  },
  {
    question: "Which court in Hyderabad handles tenancy and eviction disputes?",
    answer:
      "The proper forum, such as a Civil Court or a Rent Controller, depends on the location of the premises, the monthly rent, the lease terms, and whether state rent control legislation or the Transfer of Property Act, 1882 governs the tenancy. Review the lease deed and rent history before filing.",
  },
  {
    question: "Can an eviction or arrears claim proceed without a registered lease agreement?",
    answer:
      "Yes, tenancy and possession disputes can still be pursued using an unregistered lease agreement, rent receipts, bank transfer records, utility bills, and written notices. However, an unregistered lease for a term requiring mandatory registration faces evidentiary restrictions on its terms, so the available record needs careful review.",
  },
] as const;
