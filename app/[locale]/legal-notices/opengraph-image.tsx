import { renderRouteOgImage, routeOgContentType, routeOgSize } from "@/components/seo/RouteOgImage";

export const runtime = "nodejs";
export const size = routeOgSize;
export const contentType = routeOgContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return renderRouteOgImage({ title: 'Legal notices and replies in Hyderabad', path: "legal-notices", section: "Practice", locale });
}
