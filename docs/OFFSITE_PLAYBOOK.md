# Off-site growth playbook: GS Law Firm

Changes to the website help, but local search and AI answers also depend on **what the rest of the web says about the firm**: the Google Business Profile (GBP), consistent listings, reviews, and mentions. This is the checklist for those, in priority order. Everything here follows Bar Council of India Rule 36: informational only, no superlatives, no inducements.

**The canonical NAP (copy exactly, everywhere):**
- **Name:** GS Law Firm
- **Address:** Sri Ramnagar Block C, Kondapur, Gachibowli, Hyderabad, Telangana 500084
- **Phone:** +91 99638 47704
- **Website:** https://gslawfirm.in (change everywhere after a move to gslawfirm.in)
- **Hours:** Mon–Sat 10:00–18:00

---

## 1. Google Business Profile (this week, about 45 min)
Listing: https://www.google.com/maps?cid=5956807036815108452

- [ ] **Primary category:** Law firm.
- [ ] **Additional categories** (the names the India GBP picker uses): Lawyer, Criminal defence lawyer, Family Lawyer, Civil law attorney, Legal services. There is no real estate or property lawyer category in India; property work goes under Services.
- [ ] **Services:** add one service per site page, with the page URL where GBP allows it. [Legal Drafting & Court Filing](https://gslawfirm.in/drafting-court-filing), [FIR Registration & Quashing](https://gslawfirm.in/fir-registration-quashing), [Banking & Financial Matters](https://gslawfirm.in/banking-financial-matters), [Family & Matrimonial Law](https://gslawfirm.in/family-matrimonial-law), Bail and anticipatory bail, Criminal defense, Cheque bounce (NI Act 138), Legal notices and replies, Property disputes, Tenancy and eviction, Succession and probate, Consumer complaints, Cyber crime complaints, Commercial contracts, High Court matters, Mutual consent divorce.
- [ ] **Description** (750 characters max). Keep it to the particulars BCI Rule 36 permits (name, enrolment, qualifications, areas of practice). **Do not put a phone number, street address or URL in the description:** Google rejects descriptions that contain them and can switch off description editing for a while (this happened on 7 Dec 2026). The phone, address and website have their own GBP fields. Adv. Sunitha confirms the final wording before it goes up:
  > GS Law Firm is the office of Adv. Aitha Sunitha, an advocate enrolled with the Bar Council of Telangana, in Sri Ramnagar, Kondapur, Hyderabad. Areas of practice: criminal, civil, property, family, succession, consumer and High Court matters.
- [ ] **Website link:** https://gslawfirm.in. **Appointment link:** https://gslawfirm.in/contact.
- [ ] **Languages and attributes:** English, Telugu and Hindi; "Appointment required"; "Online appointments" if true.
- [ ] **Photos (10 or more, real only):** the office exterior with signage, the interior, Adv. Sunitha (professional photo; use the same one on the website), and the building entrance for findability. Add 1–2 new photos a month.
- [ ] **Q&A:** post and answer these yourself, from the site's FAQs:
  1. "Do you handle anticipatory bail matters?"
  2. "Which languages can consultations be in?"
  3. "Can I consult by phone or video first?"
  4. "What should I bring to a first meeting?"
  5. "Do you handle matters at the High Court for Telangana?"
- [ ] **Review replies:** reply to every review within a week. Keep replies short, polite and generic. **Never confirm that someone was a client, and never mention case details** (confidentiality).

### Weekly GBP posts (8 weeks, about 5 min each, using the "Update" post type)
Each post links to the guide it summarizes. They are informational only.

| Week | Post (≤300 chars) | Link |
|---|---|---|
| 1 | Received a legal notice? Note the date, keep the envelope, and check any deadline it mentions before replying. A short checklist on what to do next. | /resources/what-to-do-after-receiving-legal-notice-hyderabad |
| 2 | Anticipatory bail is sought before arrest under BNSS Section 482 (formerly CrPC 438), in a Sessions Court or the High Court for Telangana. What papers help, explained. | /bail |
| 3 | Cheque returned unpaid? Under NI Act Section 138 the demand notice must go within 30 days of the bank informing you it was unpaid. The full timeline, step by step. | /resources/cheque-bounce-section-138-timeline-hyderabad |
| 4 | Lost money to an online fraud? Call 1930 and report on cybercrime.gov.in as early as possible. What evidence to keep, in order. | /cyber-crime-complaints |
| 5 | Buying property in Hyderabad? Title checks usually cover link documents, the encumbrance certificate and municipal records. A plain-language checklist. | /resources/property-title-verification-hyderabad |
| 6 | Tenancy dispute? Eviction needs lawful notice and, where contested, a court order. What tenants and owners should keep on record. | /tenancy-eviction |
| 7 | Defective product or deficient service? Consumer complaints go to the District, State or National Commission depending on value. How the process works. | /consumer-forum-complaints |
| 8 | Probate, succession certificate or legal heir certificate: which one applies depends on the asset and the situation. An overview. | /succession-probate |

After week 8, continue with the newer guides:

| Week | Post (≤300 chars) | Link |
|---|---|---|
| 9 | Expecting arrest in a matter you believe is false? Anticipatory bail under BNSS Section 482 is sought before arrest. Who can apply, which court, and what papers help. | /resources/anticipatory-bail-bnss-482-hyderabad |
| 10 | Lost money in an online fraud? The first hours matter: call 1930, report on cybercrime.gov.in and alert your bank. A step-by-step checklist. | /resources/online-financial-fraud-what-to-do-hyderabad |
| 11 | Mutual consent divorce under Hindu Marriage Act Section 13B: the separation period, the two motions and when the cooling-off period can be waived. An overview. | /resources/mutual-consent-divorce-hyderabad-family-court |

## 2. Bing, Apple and other AI sources (this week, about 30 min)
ChatGPT search and Copilot draw on **Bing**, and Siri and Apple Maps use **Apple Business Connect**.
- [ ] **Bing Webmaster Tools** (https://www.bing.com/webmasters): sign in, then "Import from Google Search Console". After the next deploy, submit the sitemap and run `npm run seo:indexnow -- --send` (IndexNow is already set up).
- [ ] **Bing Places** (https://www.bingplaces.com): import from GBP.
- [ ] **Apple Business Connect** (https://businessconnect.apple.com): claim the place, using the same NAP, hours and photos.

## 3. Official listings and citations (consistent NAP)
**Do not list the firm on Justdial, Sulekha, Quikr, LawRato, Lawyered, VakilSearch, IndiaMART or similar lead-generation portals.** In *P.N. Vignesh v. Bar Council* (Madras High Court, July 2024) the court held that such platforms sell legal services in breach of BCI Rule 36. The BCI has since sent cease-and-desist notices to them and directed every State Bar Council to take disciplinary action against advocates who seek work through online portals. The Supreme Court declined to stay the order. Check the status of the appeal before revisiting this.

**This covers existing profiles too, not only new ones.** If the firm or Adv. Sunitha already has a profile on any of these portals (including one the portal created on its own from public data), Adv. Sunitha, or whoever manages the firm's accounts on her instruction, should delete or deactivate it. Where the portal offers no self-service option, ask it in writing to remove the listing, and keep a copy of the request.

Safe places to be listed, using the exact NAP above and only Rule 36 particulars (name, address, contact details, enrolment, qualifications, areas of practice). On map listings, the factual fields the platform provides are also fine: office hours, website, and genuine photos of the office and of Adv. Sunitha (as in sections 1 and 2). Do not add ratings badges, testimonials, fee offers or "top lawyer" wording anywhere:
- [ ] Bar Council of Telangana advocate search (official; needs the enrolment number)
- [ ] High Court or district bar association member list, if one is published
- [ ] Bing Places and Apple Business Connect (factual map listings; see section 2)
- [ ] Adv. Sunitha's LinkedIn profile, with the website link (see section 5)

Keep a list of every listing URL. `tin-local mentions` can check them for NAP drift (put them in `sites/gslawfirm.local.toml` → `nap.citation_urls`).

## 4. Reviews (ongoing; ethically)
Google reviews from real clients are the strongest local signal, but BCI rules forbid soliciting work and inducements. The safe practice:
- Only after a matter has concluded, send the same neutral note to every client (never only to those you expect to be happy: Google's policy forbids selective requests and can remove the reviews), for example: *"Thank you for trusting us with your matter. If you wish, you can share your experience on our Google listing: <link>. There is no obligation."*
- No incentives, discounts or pre-written reviews, and never ask for a particular rating.
- Don't post reviews on the website, and don't mark up ratings in structured data. The site deliberately omits `aggregateRating`.

## 5. Expert presence (monthly)
- **LinkedIn** (Adv. Sunitha's profile): one short post a month summarizing a new guide, with a link. This builds the "author" signal that search and AI systems connect to the site's "Reviewed by" byline.
- **Local Q&A:** answering legal questions with general information on Quora, Reddit r/hyderabad or local community groups is fine if it stays informational and doesn't solicit. Link a guide only when it actually answers the question.
- **Press and talks:** RWA or society legal-awareness talks, college talks, and quotes in local news on bail, cyber fraud or property all create the unprompted mentions that AI answers draw on.

## 6. Measure (monthly, about 15 min)
- **Search Console** → Performance: export Queries and Pages as CSV into `tin-local/data/gslawfirm/gsc/`, then run `tin-local search-console --site gslawfirm`.
- **GBP** → Performance: calls, direction requests, website clicks. Note them in a sheet.
- **AI visibility:** `tin-local visibility --site gslawfirm --max-prompts 12`, once a month.
- **Leads:** contact-form enquiries by the site page they were sent from (`source_page`, already tracked). This does not show whether the visitor came from Google, Bing or an AI tool; read that from Search Console, Bing Webmaster Tools and GBP website clicks.
