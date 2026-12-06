import { labelForPath, localizedUrl } from "@/lib/localized-content";
import { guideUi } from "@/content/localized-guides";
import type { Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";

import { firm } from "@/content/firm";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, graphSchema } from "@/lib/jsonld";
import { localizedPageMetadata } from "@/lib/localized-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return localizedPageMetadata("privacy", locale);
}

const SECTION_KEYS = ["collect", "use", "retention", "rights", "contact"] as const;

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const ui = guideUi[locale as Locale];
  const t = await getTranslations("privacy");

  const ld = graphSchema([breadcrumbSchema([
    { name: ui.home, url: localizedUrl("/", locale) },
    { name: labelForPath("/privacy", locale), url: localizedUrl("/privacy", locale) },
  ])]);

  return (
    <main id="main">
      <JsonLd data={ld} locale={locale} />
      <section className="legal-hero" aria-labelledby="priv-title">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1 id="priv-title">{t("heading")}</h1>
        <p className="legal-updated">{t("updated")}</p>
        <p className="lede">{t("lede")}</p>
      </section>

      <section className="legal-body" aria-label="Privacy policy sections">
        {SECTION_KEYS.map((k) => (
          <article key={k} className="legal-section">
            <h2>{t(`sections.${k}.heading`)}</h2>
            <p>{t(`sections.${k}.body`)}</p>
          </article>
        ))}
        <p className="legal-footer">
          {firm.name} · {firm.address.city}, {firm.address.region}, India
        </p>
      </section>
    </main>
  );
}
