import { setRequestLocale } from "next-intl/server";
import {
  GuideLayout,
  TranslatedGuide,
} from "@/components/sections/TranslatedGuide";
import { RelatedPagesNav } from "@/components/seo/RelatedPagesNav";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { quickAnswers } from "@/content/quick-answers";
import { familyMatrimonialFaqs } from "@/content/service-faqs";
import { localizedPageMetadata } from "@/lib/localized-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return localizedPageMetadata("familyMatrimonial", (await params).locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te")
    return <TranslatedGuide id="family-matrimonial-law" locale={locale} />;
  return (
    <GuideLayout
      id="family-matrimonial-law"
      locale="en"
      copy={{
        intro:
          "Divorce, maintenance, child custody and domestic violence in Hyderabad. How marriage records, family court orders and financial papers shape the issues.",
        quick: quickAnswers["family-matrimonial-law"],
        sections: [
          {
            heading: "Where and how is maintenance claimed?",
            body: "Under BNSS 2023 section 144 (formerly CrPC 125), an eligible claimant must be unable to maintain themselves. The court considers the other person's means and neglect or refusal to provide support. Where a Family Court exists, it exercises jurisdiction over covered maintenance and matrimonial matters under sections 7 and 8 of the Family Courts Act 1984. Check which Family Court (Hyderabad, Ranga Reddy or Medchal-Malkajgiri) has territorial jurisdiction based on the statutory residence rules.",
          },
          {
            heading: "What if the children live with one parent?",
            body: "The child's welfare is paramount. The Guardians and Wards Act 1890 and, where applicable, the Hindu Minority and Guardianship Act 1956 guide custody and guardianship questions. A proposed arrangement should account for school travel, medical care, holidays and contact with each parent.",
          },
          {
            heading: "How do protection and criminal proceedings differ?",
            body: "The Protection of Women from Domestic Violence Act 2005 provides civil remedies including protection orders before a Magistrate. Cruelty by a husband or his relatives may fall under BNS 2023 sections 85 and 86 for acts on or after 1 July 2024 (while earlier acts remain under IPC section 498A). Dowry allegations may also engage the Dowry Prohibition Act 1961. Record each incident separately with dates and any existing orders.",
          },
        ],
        faqs: familyMatrimonialFaqs,
      }}
      sidebar={
        <>
          <div className="pd-cta">
            <h3>Family proceedings</h3>
            <p>
              A first discussion can cover the existing orders, financial
              arrangements and any immediate concerns about children.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Contact the firm →
            </SourceAwareContactLink>
          </div>
          <RelatedPagesNav pagePath="/family-matrimonial-law" links={[]} />
        </>
      }
    />
  );
}
