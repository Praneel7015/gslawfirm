import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { firm } from "@/content/firm";
import { founder } from "@/content/founder";

export async function Founder({ showEnrolmentNumber = false }: { showEnrolmentNumber?: boolean }) {
  const t = await getTranslations("founder");
  return (
    <section className="founder" id="founder">
      <div className="founder-portrait">
        <div className="founder-monogram">
          <div className="mono-meta">
            <span>{t("sole")}</span>
            <span>Hyderabad, IN</span>
          </div>
          <div className="mono-letters" aria-hidden="true">
            {founder.initials}
          </div>
          <div className="mono-tag">{t("portraitTag")}</div>
        </div>
      </div>
      <div className="founder-body">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h2>{founder.name}</h2>
        <div className="creds">{founder.credentials}</div>
        <p>{t("bio.practice", { since: founder.practiceSince })}</p>
        <p>{t("bio.firm", { established: firm.established })}</p>
        <dl className="founder-meta">
          <dt>{t("meta.barCouncil")}</dt>
          <dd>{t("enrolment")}{showEnrolmentNumber && <span> · {founder.enrolmentNumber}</span>}</dd>
          <dt>{t("meta.education")}</dt>
          <dd>{founder.education}</dd>
          <dt>{t("meta.languages")}</dt>
          <dd>{t("languages")}</dd>
          <dt>{t("meta.profile")}</dt>
          <dd>
            {!showEnrolmentNumber && (
              <>
                <Link href="/about#founder">{t("profileLink")}</Link>
                {" · "}
              </>
            )}
            <a href={firm.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
          </dd>
        </dl>
      </div>
    </section>
  );
}
