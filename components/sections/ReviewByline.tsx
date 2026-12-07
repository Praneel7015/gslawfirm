import { SHOW_REVIEWER_BYLINE, founder } from "@/content/founder";
import { routeDates } from "@/content/route-dates";
import { REVIEWED_ROUTES } from "@/lib/reviewed-routes";
import { getTranslations } from "next-intl/server";

/** "Reviewed by … · Last updated …" for English service/guide pages. */
export async function ReviewByline({ route, locale }: { route: string; locale: string }) {
  if (!SHOW_REVIEWER_BYLINE || locale !== "en" || !REVIEWED_ROUTES.has(route)) return null;
  const updatedAt = routeDates[route]?.updatedAt;
  if (!updatedAt) return null;
  const t = await getTranslations({ locale, namespace: "reviewByline" });
  const date = new Date(`${updatedAt}T12:00:00+05:30`).toLocaleDateString("en-IN", {
    year: "numeric", month: "long", day: "numeric", timeZone: "Asia/Kolkata",
  });
  return <p className="review-byline">{t("line", { name: founder.name, date })}</p>;
}
