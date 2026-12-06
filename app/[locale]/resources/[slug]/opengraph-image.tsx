import { renderRouteOgImage, routeOgContentType, routeOgSize } from "@/components/seo/RouteOgImage";
import { localizedArticles } from "@/content/localized-resources";
import { routing } from "@/i18n/routing";

export const runtime = "nodejs";
export const size = routeOgSize;
export const contentType = routeOgContentType;

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => localizedArticles(locale).map((article) => ({ locale, slug: article.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  // English title on every edition: the image font cannot render te/hi script.
  const article = localizedArticles("en").find((item) => item.slug === slug);
  return renderRouteOgImage({ title: article?.title ?? "Legal guide", path: `resources/${slug}`, section: "Resource", locale });
}
