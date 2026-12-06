import { ReviewByline } from "@/components/sections/ReviewByline";
import { organizationRef } from "@/lib/jsonld";
import { QuickAnswer } from "@/components/sections/QuickAnswer";
import { quickAnswers } from "@/content/quick-answers";
import { TranslatedGuide } from "@/components/sections/TranslatedGuide";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PracticeIcon } from "@/components/brand/practice-icons";
import { JsonLd } from "@/components/seo/JsonLd";
import { firm } from "@/content/firm";
import { commercialContractsFaqs } from "@/content/service-faqs";
import { Link } from "@/i18n/routing";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { ContactActions } from "@/components/legal/ContactActions";
import { RelatedPagesNav } from "@/components/seo/RelatedPagesNav";
import { breadcrumbSchema, faqPageSchema, graphSchema } from "@/lib/jsonld";
import {
  localizedPageHeading,
  localizedPageMetadata,
} from "@/lib/localized-metadata";
import { SITE_URL } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return localizedPageMetadata("commercialContracts", locale);
}

const contractStages = [
  {
    title: "Drafting and review before signing",
    body:
      "The first reading usually starts with the purpose of the agreement, the parties, payment terms, delivery or service obligations, confidentiality, ownership of work, termination, dispute clauses, and what has already been exchanged in writing.",
  },
  {
    title: "Founder, shareholder and work arrangements",
    body:
      "Founder, shareholder, employment, contractor, NDA, and IP assignment documents need careful reading because small clauses can affect control, payment, responsibility, and later disputes.",
  },
  {
    title: "Notices and commercial-dispute steps",
    body:
      "When a business relationship has already broken down, the next step may be a notice, reply, settlement discussion, interim application, civil suit, arbitration-related step, revision, or appeal depending on the document and stage.",
  },
] as const;

const handled = [
  "Vendor and service agreements",
  "Employment and contractor contracts",
  "Founder and shareholder documents",
  "NDAs and IP assignment documents",
  "Commercial notices, replies and settlement steps",
  "Commercial-dispute filings and court-stage questions",
] as const;

function commercialContractsServiceSchema(locale: string) {
  const path =
    locale === "en" ? "/commercial-contracts" : `/${locale}/commercial-contracts`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    inLanguage: locale,
    serviceType: "Commercial contracts",
    name: "Commercial contracts in Hyderabad",
    description:
      "Information on vendor agreements, service contracts, employment and contractor documents, founder and shareholder papers, NDAs, IP assignments, notices and commercial-dispute steps in Hyderabad.",
    url: `${SITE_URL}${path}`,
    provider: organizationRef(),
    areaServed: firm.areasServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Commercial-contract matters handled",
      itemListElement: handled.map((name, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
    inLanguage: locale,
          name,
        },
      })),
    },
  };
}

export default async function CommercialContractsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te") return <TranslatedGuide id="commercial-contracts" locale={locale} />;

  const localizedContractsUrl =
    locale === "en"
      ? `${SITE_URL}/commercial-contracts`
      : `${SITE_URL}/${locale}/commercial-contracts`;

  const ld = graphSchema([
    commercialContractsServiceSchema(locale),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Practice", url: `${SITE_URL}/practice` },
      { name: "Commercial Contracts", url: localizedContractsUrl },
    ]),
    faqPageSchema(commercialContractsFaqs),
  ]);

  return (
    <main id="main">
      <JsonLd data={ld} locale={locale} />
      <section
        className="pd-hero commercial-hero"
        aria-labelledby="commercial-title"
      >
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/practice">Practice</Link>
          <span aria-hidden="true">/</span>
          <span className="current">Commercial Contracts</span>
        </nav>
        <h1 id="commercial-title">
          {localizedPageHeading("commercialContracts", locale)}
        </h1>
        <p className="lede">
          Drafting and review of vendor, service, employment and founder
          agreements in Kondapur, Hyderabad. Understand the terms before
          signing, changing an agreement or responding to a breach.
        </p>
        <ReviewByline route="commercial-contracts" locale={locale} />
        <ContactActions />
        <span className="pd-hero-mark" aria-hidden="true" />
      </section>

      <section className="pd-body commercial-body">
        <div className="pd-content">
          <QuickAnswer entry={quickAnswers["commercial-contracts"]} />
          <p className="lede pd-lede">
            <span className="pd-lede-icon" aria-hidden="true">
              <PracticeIcon slug="corporate" size={36} />
            </span>
            <span>
              Commercial documents are easier to work through when the business
              position is clear before the clauses are edited. The useful first
              step is to understand the document, the relationship, the money,
              the deadline, and the next practical risk.
            </span>
          </p>

          <p>
            GS Law Firm is a solo-advocate practice in Kondapur, Hyderabad. The
            same advocate who reads the document is the one who discusses the
            next step, so the commercial context stays with one counsel.
          </p>

          <div
            className="commercial-steps"
            aria-label="Commercial-contract stages"
          >
            {contractStages.map((stage, index) => (
              <article className="commercial-step" key={stage.title}>
                <span className="li-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{stage.title}</h2>
                <p>{stage.body}</p>
              </article>
            ))}
          </div>

          <div className="pd-handle">
            <h2>What this page covers</h2>
            <ul>
              {handled.map((item, index) => (
                <li key={item}>
                  <span className="li-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <section
            className="service-faq"
            aria-labelledby="contract-preparation-title"
          >
            <h2 id="contract-preparation-title">What to prepare for a contract review</h2>
            <ul className="consultation-checklist">
              <li>The current draft and any signed version, schedules or amendments.</li>
              <li>The parties, your role and what the agreement needs to achieve.</li>
              <li>Payment terms, delivery dates and the proposed signing or reply deadline.</li>
              <li>Relevant correspondence and any notice already received.</li>
            </ul>
            <p>
              Start your enquiry with the document type and deadline. Confirm
              the scope, fees and how to share documents with the advocate
              before sending confidential papers. Review cannot guarantee a
              particular commercial outcome or remove every risk.
            </p>
          </section>

          <section
            className="service-faq"
            aria-labelledby="commercial-faq-title"
          >
            <h2 id="commercial-faq-title">Common questions</h2>
            <div className="service-faq-list">
              {commercialContractsFaqs.map((item) => (
                <article className="service-faq-item" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </section>

          <p className="pd-footnote">
            This page is general information, not legal advice. Commercial
            contract and dispute work depends on the document, the business
            context, prior communications, deadlines, and the forum or court
            before which the matter may be placed.
          </p>
        </div>

        <aside className="pd-side" aria-label="Related actions">
          <div className="pd-cta">
            <h3>Discuss a commercial document in confidence.</h3>
            <p>
              Share the document type, business relationship, deadline, and
              whether the matter is before signing, after breach, or already in
              dispute. A first conversation helps decide whether this firm is
              the right fit for the matter.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Request a consultation <span aria-hidden="true">→</span>
            </SourceAwareContactLink>
          </div>

          <RelatedPagesNav
            pagePath="/commercial-contracts"
            heading="Related practice areas"
            links={[
              { href: "/cheque-bounce-case-procedure-hyderabad", label: "Cheque Bounce Procedure" },
              { href: "/cheque-dishonour", label: "Cheque Dishonour" },
              { href: "/specific-performance", label: "Specific Performance" },
              { href: "/legal-notices", label: "Legal Notices" },
              { href: "/succession-probate", label: "Succession and Probate" },
              { href: "/practice/corporate", label: "Corporate & Commercial" },
              { href: "/practice/civil", label: "Civil & Property Disputes" },
              { href: "/practice/high-court", label: "High Court Matters" },
              { href: "/contact", label: "Contact the firm", contact: true },
            ]}
          />
        </aside>
      </section>
    </main>
  );
}
