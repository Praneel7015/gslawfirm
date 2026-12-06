import { renderRouteOgImage, routeOgContentType, routeOgSize } from "@/components/seo/RouteOgImage";

export const runtime = "nodejs";
export const size = routeOgSize;
export const contentType = routeOgContentType;

export default function Image() {
  return renderRouteOgImage({ title: 'Cheque bounce case procedure in Hyderabad', path: "cheque-bounce-case-procedure-hyderabad", section: "Guide" });
}
