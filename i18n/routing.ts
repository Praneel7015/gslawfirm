import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["en", "te", "hi"] as const,
  defaultLocale: "en",
  localeCookie: {
    maxAge: 60 * 60 * 24 * 365,
  },
  // English is served at /, /about, /contact etc.
  // Telugu and Hindi get a prefix: /te/about, /hi/contact.
  localePrefix: "as-needed",
  // Never auto-redirect by Accept-Language or the NEXT_LOCALE cookie.
  // Search and AI crawlers (and shared links) must always get the URL they
  // asked for: /criminal-defense stays English even for te/hi browsers.
  // Visitors switch language explicitly via the language switcher.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
