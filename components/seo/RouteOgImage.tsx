import { ImageResponse } from "next/og";
import { firm } from "@/content/firm";
import { SITE_URL } from "@/lib/site";

export const routeOgSize = { width: 1200, height: 630 };
export const routeOgContentType = "image/png";

/**
 * Social card for a route. Text is always English: the bundled image font
 * has no Telugu or Devanagari glyphs, so lib/seo.ts uses English alt text.
 * The printed address is the page's own (locale-prefixed) URL.
 */
export function renderRouteOgImage({ title, path, section, locale = "en" }: { title: string; path: string; section: string; locale?: string }) {
  const address = `${new URL(SITE_URL).host}${locale === "en" ? "" : `/${locale}`}/${path}`;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a0a0a", color: "#fff", padding: "80px", fontFamily: "Helvetica, Arial, sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, color: "rgba(255,255,255,0.55)", fontSize: 18, letterSpacing: 4, textTransform: "uppercase" }}>
        <span style={{ display: "block", width: 56, height: 1, background: "rgba(255,255,255,0.5)" }} />
        <span>{firm.name} · {section}</span>
      </div>
      <div style={{ display: "flex", fontSize: 82, lineHeight: 1.02, letterSpacing: -2, fontWeight: 300, maxWidth: 1020 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ display: "flex", height: 2, width: 80, background: "#6B0F1A" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 22, color: "rgba(255,255,255,0.7)", letterSpacing: 2 }}>
          <span>{address}</span><span>Adv. Aitha Sunitha</span>
        </div>
      </div>
    </div>, routeOgSize,
  );
}
