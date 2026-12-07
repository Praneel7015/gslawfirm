import { localizedPracticeAreas } from "@/content/localized-practice";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { SourceAwareContactLink } from "@/components/legal/SourceAwareContactLink";
import { Lockup } from "@/components/brand/Lockup";
import { firm } from "@/content/firm";

export async function Footer() {
  const locale = await getLocale();
  const areas = localizedPracticeAreas(locale);
  const t = await getTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-col foot-brand">
          <Lockup />
          <p>{t("blurb")}</p>
        </div>

        <div className="foot-col">
          <h3>{t("columns.practice")}</h3>
          <ul>
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/practice/${a.slug}` as never}>{a.shortName}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <h3>{t("columns.firm")}</h3>
          <ul>
            <li>
              <Link href="/about">{t("links.about")}</Link>
            </li>
            <li>
              <Link href="/continuity-of-counsel">{t("links.approach")}</Link>
            </li>
            <li>
              <SourceAwareContactLink>{t("links.contact")}</SourceAwareContactLink>
            </li>
            <li>
              <Link href="/resources">{t("links.resources")}</Link>
            </li>
            <li>
              <Link href="/legal-statistics-hyderabad">{t("links.statistics")}</Link>
            </li>
            <li>
              <Link href="/disclaimer">{t("links.disclaimer")}</Link>
            </li>
            <li>
              <a href={firm.linkedin} target="_blank" rel="noopener noreferrer">
                {t("links.linkedin")}
              </a>
            </li>
          </ul>
        </div>

        <div className="foot-col">
          <h3>{t("columns.office")}</h3>
          <ul>
            <li>{firm.address.line1}</li>
            <li>{firm.address.line2}</li>
            <li>
              {firm.address.city}, {firm.address.region}{" "}
              {firm.address.postalCode}
            </li>
            <li>
              <a href={`tel:${firm.phoneE164}`}>{firm.phone}</a>
            </li>
            <li>
              <a href={`mailto:${firm.publicEmail}`}>{firm.publicEmail}</a>
            </li>
            <li>
              <a href={firm.googleBusinessProfile} target="_blank" rel="noopener" aria-label={t("googleMaps", { firm: firm.name })}>
                {t("googleMapsLabel")}
              </a>
            </li>
            <li>{t("officeHours")}</li>
          </ul>
        </div>
      </div>

      <div className="foot-bot">
        <div className="foot-disc">{t("disclaim")}</div>
        <div className="foot-credit-line">
          <span>© {year} · {firm.name}</span>
          <span aria-hidden="true">·</span>
          <a className="dev-credit" href="https://praneel.sindhole.com">
            <span>{t("credit")}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
