import { setRequestLocale } from "next-intl/server";
import {
  GuideLayout,
  TranslatedGuide,
} from "@/components/sections/TranslatedGuide";
import { RelatedPagesNav } from "@/components/seo/RelatedPagesNav";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { quickAnswers } from "@/content/quick-answers";
import { draftingFilingFaqs } from "@/content/service-faqs";
import { localizedPageMetadata } from "@/lib/localized-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return localizedPageMetadata("draftingFiling", (await params).locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te")
    return <TranslatedGuide id="drafting-court-filing" locale={locale} />;
  return (
    <GuideLayout
      id="drafting-court-filing"
      locale="en"
      copy={{
        intro:
          "Hyderabad legal drafting for plaints, written statements, petitions, affidavits, notices and agreements, with court filing and e-filing support.",
        quick: quickAnswers["drafting-court-filing"],
        sections: [
          {
            heading: "How are pleadings prepared?",
            body: "A plaint sets out the claim and relief sought. A written statement responds to the allegations paragraph by paragraph. For a disputed payment, for example, match each invoice with delivery records and bank entries. Flag gaps and conflicting dates before settling the draft.",
          },
          {
            heading: "What goes into a petition or affidavit?",
            body: "Identify the decision or action in question and the specific request. An application may concern a single issue in a pending case. For an affidavit, distinguish personal knowledge from information drawn from records and check every reference against the numbered attachments before signing.",
          },
          {
            heading: "Where are papers filed in Hyderabad?",
            body: "Filing support covers the City Civil Courts, District Courts and the High Court for the State of Telangana. The subject, location, existing case and relief guide the choice. Check the relevant registry's current instructions for physical submission, eCourts e-filing or the High Court's e-filing system.",
          },
        ],
        faqs: draftingFilingFaqs,
      }}
      sidebar={
        <>
          <div className="pd-cta">
            <h3>Drafts and filing papers</h3>
            <p>
              For an existing matter, the latest order and the draft under
              discussion help identify what remains to be filed.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Contact the firm →
            </SourceAwareContactLink>
          </div>
          <RelatedPagesNav pagePath="/drafting-court-filing" links={[]} />
        </>
      }
    />
  );
}
