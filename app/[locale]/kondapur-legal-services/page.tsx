import { founder } from "@/content/founder";
import { TranslatedGuide } from "@/components/sections/TranslatedGuide";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PracticeIcon } from "@/components/brand/practice-icons";
import { JsonLd } from "@/components/seo/JsonLd";
import { firm } from "@/content/firm";
import { Link } from "@/i18n/routing";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { RelatedPagesNav } from "@/components/seo/RelatedPagesNav";
import { ORG_ID, breadcrumbSchema, graphSchema } from "@/lib/jsonld";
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
  return localizedPageMetadata("kondapurLegalServices", locale);
}

const localSteps = [
  {
    title: "When can I visit?",
    body: `Office hours are ${firm.hoursShort}. Please confirm a time before travelling, as the advocate may be in court. You can also arrange a first conversation by phone or video.`,
  },
  {
    title: "Which languages can I use?",
    body: "You can speak with the advocate in English, Telugu or Hindi. Mention your preferred language when arranging a meeting.",
  },
  {
    title: "What should I include in my first message?",
    body: "Briefly describe the issue and mention any hearing date or deadline. List the papers you have. Please wait for instructions before sharing case files, identity documents or bank details.",
  },
] as const;

const localMatters = [
  "Criminal complaints, FIR review and bail stages",
  "Family and matrimonial matters",
  "Property titles and partition disputes",
  "Tenancy, eviction, rent and possession disputes",
  "Commercial contracts, notices and small-business documents",
  "Succession, probate and inheritance papers",
  "High Court petitions, revisions, appeals and order review",
] as const;

function kondapurLegalServiceSchema(locale: string) {
  const path =
    locale === "en"
      ? "/kondapur-legal-services"
      : `/${locale}/kondapur-legal-services`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#legalservice`,
    name: `${firm.name} - Kondapur legal services`,
    serviceType: "Legal services in Kondapur",
    description:
      "A solo-advocate legal practice in Kondapur, Hyderabad, serving nearby localities for criminal, civil, property, commercial, succession and High Court matters.",
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORG_ID },
    areaServed: firm.areasServed.map((name) => ({
      "@type": "Place",
      name,
    })),
  };
}

export default async function KondapurLegalServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te") return <TranslatedGuide id="kondapur-legal-services" locale={locale} />;

  const localizedLocationUrl =
    locale === "en"
      ? `${SITE_URL}/kondapur-legal-services`
      : `${SITE_URL}/${locale}/kondapur-legal-services`;

  const ld = graphSchema([
    kondapurLegalServiceSchema(locale),
    breadcrumbSchema([
      { name: "Home", url: SITE_URL },
      { name: "Kondapur Legal Services", url: localizedLocationUrl },
    ]),
  ]);

  return (
    <main id="main">
      <JsonLd data={ld} locale={locale} />
      <section
        className="pd-hero location-hero"
        aria-labelledby="kondapur-title"
      >
        <nav className="crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span className="current">Kondapur Legal Services</span>
        </nav>
        <h1 id="kondapur-title">
          {localizedPageHeading("kondapurLegalServices", locale)}
        </h1>
        <p className="lede">
          {firm.name} is the practice of {founder.name}. The office is at{" "}
          {firm.address.full}.
        </p>
        <span className="pd-hero-mark" aria-hidden="true" />
      </section>

      <section className="pd-body location-body">
        <div className="pd-content">
          <p className="lede pd-lede">
            <span className="pd-lede-icon" aria-hidden="true">
              <PracticeIcon slug="civil" size={36} />
            </span>
            <span>
              <a href={firm.mapsUrl}>View the Kondapur office on Google Maps</a>
            </span>
          </p>

          <p>
            For appointments, call <a href={`tel:${firm.phoneE164}`}>{firm.phone}</a>{" "}
            or email <a href={`mailto:${firm.publicEmail}`}>{firm.publicEmail}</a>.
            You can also check{" "}
            <Link href="/about#founder">{founder.name}’s profile and bar enrolment</Link>.
          </p>

          <div className="location-steps" aria-label="Kondapur local context">
            {localSteps.map((step, index) => (
              <article className="location-step" key={step.title}>
                <span className="li-num">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{step.title}</h2>
                <p>{step.body}</p>
              </article>
            ))}
          </div>

          <div className="pd-handle">
            <h2>What matters does the firm handle?</h2>
            <ul>
              {localMatters.map((item, index) => (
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
            className="location-localities"
            aria-labelledby="localities-title"
          >
            <h2 id="localities-title">Areas served from Kondapur</h2>
            <p>
              The firm has one office in Kondapur. If you’re travelling from
              another part of Hyderabad, confirm the location and appointment
              time before setting out.
            </p>
            <ul>
              {firm.areasServed.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </section>

          <p className="pd-footnote">
            This page is general information, not legal advice. Sending a note
            through the site does not create an advocate-client relationship,
            and no outcome can be assumed from the information here.
          </p>
        </div>

        <aside className="pd-side" aria-label="Related actions">
          <div className="pd-cta">
            <h3>Arranging a first meeting</h3>
            <p>
              Let the office know whether you prefer to meet in Kondapur,
              by phone or by video.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Send an enquiry <span aria-hidden="true">→</span>
            </SourceAwareContactLink>
          </div>

          <RelatedPagesNav
            pagePath="/kondapur-legal-services"
            heading="Related pages"
            links={[
              { href: "/practice", label: "Practice Areas" },
              { href: "/criminal-defense", label: "Criminal Defense" },
              { href: "/bail", label: "Bail Matters" },
              { href: "/family-matrimonial-law", label: "Family and Matrimonial Law" },
              { href: "/property-disputes", label: "Property Disputes" },
              { href: "/tenancy-eviction", label: "Tenancy and Eviction" },
              { href: "/cheque-dishonour", label: "Cheque Dishonour" },
              { href: "/commercial-contracts", label: "Commercial Contracts" },
              { href: "/succession-probate", label: "Succession and Probate" },
              { href: "/high-court-matters", label: "High Court Matters" },
              { href: "/contact", label: "Contact the firm", contact: true },
            ]}
          />
        </aside>
      </section>
    </main>
  );
}
