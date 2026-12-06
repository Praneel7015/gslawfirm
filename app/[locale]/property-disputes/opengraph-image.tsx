import { renderRouteOgImage, routeOgContentType, routeOgSize } from "@/components/seo/RouteOgImage";

export const runtime = "nodejs";
export const size = routeOgSize;
export const contentType = routeOgContentType;

export default function Image() {
  return renderRouteOgImage({ title: 'Property disputes in Hyderabad', path: "property-disputes", section: "Practice" });
}
