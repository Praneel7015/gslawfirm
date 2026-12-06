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
import { propertyDisputesFaqs } from "@/content/service-faqs";
import { Link } from "@/i18n/routing";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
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
  return localizedPageMetadata("propertyDisputes", locale);
}

const propertyStages = [
  {
    title: "Title and document review",
    body:
      "The first reading usually starts with sale deeds, link documents, gift or settlement deeds, encumbrance records, revenue papers, municipal records, notices, and any prior case papers. The aim is to understand what the papers say before a notice, reply, suit, or interim application is prepared.",
  },
  {
    title: "Partition, inheritance and possession",
    body:
      "Family property disputes often turn on shares, possession, boundaries, prior arrangements, and whether a partition, declaration, injunction, or succession-linked step is needed. The papers and family history need to be read together.",
  },
  {
    title: "Tenancy, injunction and civil-court steps",
    body:
      "Tenancy, eviction, possession, specific performance, and injunction matters can move through notices, pleadings, interim relief, evidence, execution, revision, or appeal. The next step depends on the stage and the court before which the matter is listed.",
  },
] as const;

const handled = [
  "Property and title disputes",
  "Partition and inheritance suits",
  "Tenancy, eviction and possession matters",
  "Injunctions and interim relief",
  "Specific performance and property-related contracts",
  "Civil revision, appeal and execution-stage questions",
] as const;

function propertyDisputesServiceSchema(locale: string) {
  const path =
    locale === "en" ? "/property-disputes" : `/${locale}/property-disputes`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    inLanguage: locale,
    serviceType: "Property disputes",
    name: "Property disputes in Hyderabad",
    description:
      "Information on title disputes, partition, tenancy, injunctions and civil-court steps in Hyderabad.",
    url: `${SITE_URL}${path}`,
    provider: organizationRef(),
    areaServed: firm.areasServed.map((name) => ({
      "@type": "Place",
      name,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Property-dispute matters handled",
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

export default async function PropertyDisputesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te") return <TranslatedGuide id="property-disputes" locale={locale} />;

  const localizedPropertyUrl =
    locale === "en"
      ? `${SITE_URL}/property-disputes`
      : `${SITE_URL}/${locale}/property-disputes`;

  const ld = graphSchema([
    propertyDisputesServiceSchema(locale),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Practice", url: `${SITE_URL}/practice` },
      { name: "Property Disputes", url: localizedPropertyUrl },
    ]),
    faqPageSchema(propertyDisputesFaqs),
  ]);

  return (
    <main id="main">
      <JsonLd data={ld} locale={locale} />
      <section className="pd-hero property-hero" aria-labelledby="property-title">
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/practice">Practice</Link>
          <span aria-hidden="true">/</span>
          <span className="current">Property Disputes</span>
        </nav>
        <h1 id="property-title">
          {localizedPageHeading("propertyDisputes", locale)}
        </h1>
        <p className="lede">
          Title papers, partition, tenancy, injunctions and civil-court steps,
          read carefully before the next notice, filing or hearing.
        </p>
        <ReviewByline route="property-disputes" locale={locale} />
        <span className="pd-hero-mark" aria-hidden="true" />
      </section>

      <section className="pd-body property-body">
        <div className="pd-content">
          <QuickAnswer entry={quickAnswers["property-disputes"]} />
          <p className="lede pd-lede">
            <span className="pd-lede-icon" aria-hidden="true">
              <PracticeIcon slug="civil" size={36} />
            </span>
            <span>
              Property disputes often turn on papers that were signed years
              earlier. The useful first step is to understand the documents,
              possession, parties, court stage, and any immediate deadline.
            </span>
          </p>

          <p>
            GS Law Firm is a solo-advocate practice in Kondapur, Hyderabad. The
            same advocate who reads the papers is the one who appears for the
            matter, so the facts and documents stay with one counsel.
          </p>

          <div className="property-steps" aria-label="Property-dispute stages">
            {propertyStages.map((stage, index) => (
              <article className="property-step" key={stage.title}>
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
            aria-labelledby="property-faq-title"
          >
            <h2 id="property-faq-title">Common questions</h2>
            <div className="service-faq-list">
              {propertyDisputesFaqs.map((item) => (
                <article className="service-faq-item" key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </article>
              ))}
            </div>
          </section>

          <p className="pd-footnote">
            This page is general information, not legal advice. Property matters
            depend on the documents, possession, limitation, prior proceedings,
            and the court before which the matter is listed.
          </p>
        </div>

        <aside className="pd-side" aria-label="Related actions">
          <div className="pd-cta">
            <h3>Discuss a property matter in confidence.</h3>
            <p>
              Share the property location, papers available, notice or case
              stage, next date, and what has already happened. A first
              conversation helps decide whether this firm is the right fit for
              the matter.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Request a consultation <span aria-hidden="true">→</span>
            </SourceAwareContactLink>
          </div>

          <RelatedPagesNav
            pagePath="/property-disputes"
            heading="Related practice areas"
            links={[
              { href: "/property-dispute-courts-telangana", label: "Property Dispute Court Guide" },
              { href: "/tenancy-eviction", label: "Tenancy and Eviction" },
              { href: "/specific-performance", label: "Specific Performance" },
              { href: "/legal-notices", label: "Legal Notices" },
              { href: "/injunction-interim-relief", label: "Injunction and Interim Relief" },
              { href: "/practice/civil", label: "Civil & Property Disputes" },
              { href: "/practice/will-succession", label: "Wills, Trusts & Succession" },
              { href: "/practice/high-court", label: "High Court Matters" },
              { href: "/continuity-of-counsel", label: "Continuity of Counsel" },
              { href: "/contact", label: "Contact the firm", contact: true },
            ]}
          />
        </aside>
      </section>
    </main>
  );
}
