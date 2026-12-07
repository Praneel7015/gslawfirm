"use client";

import { useEffect } from "react";
import { SITE_URL } from "@/lib/site";

/**
 * Cloudflare Web Analytics beacon. Cookie-less, no consent banner
 * needed. Renders nothing if the token env var is unset (dev mode).
 *
 * Token is sourced from NEXT_PUBLIC_CF_ANALYTICS_TOKEN, grab it from
 * the Cloudflare dashboard (Web Analytics → Manage Site → JS snippet).
 */
export function CloudflareAnalytics() {
  const token = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;
  useEffect(() => {
    if (!token || window.location.hostname !== new URL(SITE_URL).hostname) return;
    let script: HTMLScriptElement | undefined;
    const load = () => {
      script = document.createElement("script");
      script.src = "https://static.cloudflareinsights.com/beacon.min.js";
      script.defer = true;
      script.dataset.cfBeacon = JSON.stringify({ token });
      document.head.append(script);
    };
    const timeoutId = window.setTimeout(load, 2000);
    return () => {
      window.clearTimeout(timeoutId);
      script?.remove();
    };
  }, [token]);
  return null;
}
