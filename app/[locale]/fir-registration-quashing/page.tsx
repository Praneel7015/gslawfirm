import { setRequestLocale } from "next-intl/server";
import {
  GuideLayout,
  TranslatedGuide,
} from "@/components/sections/TranslatedGuide";
import { RelatedPagesNav } from "@/components/seo/RelatedPagesNav";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { quickAnswers } from "@/content/quick-answers";
import { firRegistrationFaqs } from "@/content/service-faqs";
import { localizedPageMetadata } from "@/lib/localized-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return localizedPageMetadata("firRegistration", (await params).locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te")
    return <TranslatedGuide id="fir-registration-quashing" locale={locale} />;
  return (
    <GuideLayout
      id="fir-registration-quashing"
      locale="en"
      copy={{
        intro:
          "How to report a cognizable offence in Hyderabad, record a Zero FIR, document police refusal and distinguish High Court quashing from bail.",
        quick: quickAnswers["fir-registration-quashing"],
        sections: [
          {
            heading: "Can police conduct a preliminary enquiry?",
            body: "For offences punishable with three years or more but less than seven years, section 173(3) allows a preliminary enquiry within 14 days with prior permission from an officer of at least Deputy Superintendent rank. This depends on the nature and gravity of the offence. Keep the date and acknowledgement of the initial report.",
          },
          {
            heading: "What if police refuse to register the FIR?",
            body: "Send the substance of the information in writing by post under section 173(4) to the Superintendent of Police or, in commissionerate areas such as Hyderabad, Cyberabad and Malkajgiri, the officer exercising those powers. Retain the signed complaint, enclosures and proof of delivery. If that fails, an application to the Magistrate under section 175(3) (formerly CrPC 156(3)) must include an affidavit showing the earlier section 173(4) step.",
          },
          {
            heading: "How is an FIR challenged?",
            body: "The High Court can consider quashing under BNSS section 528 (formerly CrPC 482). Review the allegations against each person, the sections cited and any subsequent court papers. A petition should identify the precise legal grounds for intervention. A disputed account of events alone does not establish the result.",
          },
        ],
        faqs: firRegistrationFaqs,
      }}
      sidebar={
        <>
          <div className="pd-cta">
            <h3>Police and court records</h3>
            <p>
              The station name, complaint reference, dates and any court orders
              help distinguish the steps already taken.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Contact the firm →
            </SourceAwareContactLink>
          </div>
          <RelatedPagesNav pagePath="/fir-registration-quashing" links={[]} />
        </>
      }
    />
  );
}
