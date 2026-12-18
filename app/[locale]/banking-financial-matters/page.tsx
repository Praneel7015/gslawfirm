import { setRequestLocale } from "next-intl/server";
import {
  GuideLayout,
  TranslatedGuide,
} from "@/components/sections/TranslatedGuide";
import { RelatedPagesNav } from "@/components/seo/RelatedPagesNav";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { quickAnswers } from "@/content/quick-answers";
import { bankingFinancialFaqs } from "@/content/service-faqs";
import { localizedPageMetadata } from "@/lib/localized-metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  return localizedPageMetadata("bankingFinancial", (await params).locale);
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (locale === "hi" || locale === "te")
    return <TranslatedGuide id="banking-financial-matters" locale={locale} />;
  return (
    <GuideLayout
      id="banking-financial-matters"
      locale="en"
      copy={{
        intro:
          "Hyderabad banking disputes involving loan recovery, guarantors, SARFAESI notices, cheque bounce, unauthorised payments and RBI complaints.",
        quick: quickAnswers["banking-financial-matters"],
        sections: [
          {
            heading: "When does the tribunal deadline start?",
            body: "Where SARFAESI applies, an application under section 17 challenging a measure under section 13(4) goes to the jurisdictional Debts Recovery Tribunal within 45 days of that measure. Keep possession papers separate from the earlier demand. For bank recovery proceedings under the Recovery of Debts and Bankruptcy Act 1993 (which applies to qualifying debts of Rs. 20 lakh or more), check the case number and jurisdiction, including which tribunal is hearing it (for example, DRT-1 or DRT-2 in Hyderabad).",
          },
          {
            heading: "When can I approach the RBI Ombudsman?",
            body: "Complain to the bank in writing first. Under the Reserve Bank - Integrated Ombudsman Scheme, 2026 (RB-IOS 2026), effective 1 July 2026, eligible complaints can go to cms.rbi.org.in if the reply is unsatisfactory or there is no reply within 30 days (or the longer period set by applicable RBI, NPCI or card network guidelines). File within 90 days of the end of that period or the bank's last communication, whichever is later. Keep the acknowledgement and reply together.",
          },
          {
            heading: "What if I did not authorise a transfer?",
            body: "Report it to the bank immediately. Under RBI's 6 July 2017 circular, a third-party breach involving fault by neither bank nor customer attracts zero customer liability if reported within three working days of receiving the bank's communication. Keep the alert and reporting time. Different facts can change liability.",
          },
        ],
        faqs: bankingFinancialFaqs,
      }}
      sidebar={
        <>
          <div className="pd-cta">
            <h3>Banking documents</h3>
            <p>
              The type of notice, date of the latest action and account history
              help identify the issue.
            </p>
            <SourceAwareContactLink className="pd-cta-link">
              Contact the firm →
            </SourceAwareContactLink>
          </div>
          <RelatedPagesNav pagePath="/banking-financial-matters" links={[]} />
        </>
      }
    />
  );
}
