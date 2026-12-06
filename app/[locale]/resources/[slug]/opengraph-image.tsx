import { renderRouteOgImage, routeOgContentType, routeOgSize } from "@/components/seo/RouteOgImage";
import { localizedArticles } from "@/content/localized-resources";
import { routing } from "@/i18n/routing";

export const runtime = "nodejs";
export const size = routeOgSize;
export const contentType = routeOgContentType;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => localizedArticles(locale).map((article) => ({ locale, slug: article.slug })));
}

export default function Image({ params }: { params: { locale: string; slug: string } }) {
  const article = localizedArticles(params.locale).find((item) => item.slug === params.slug);
  return renderRouteOgImage({ title: article?.title ?? "Legal guide", path: `resources/${params.slug}`, section: "Resource" });
}
