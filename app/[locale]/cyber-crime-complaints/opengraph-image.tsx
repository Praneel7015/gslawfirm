import { renderRouteOgImage, routeOgContentType, routeOgSize } from "@/components/seo/RouteOgImage";

export const runtime = "nodejs";
export const size = routeOgSize;
export const contentType = routeOgContentType;

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return renderRouteOgImage({ title: 'Cyber crime complaints in Hyderabad', path: "cyber-crime-complaints", section: "Practice", locale });
}
