# Domain migration runbook

**Status (17 Dec 2026):** moved to `gslawfirm.in`. DNS is on Vercel (ns1/ns2.vercel-dns.com, registrar Spaceship). `www.gslawfirm.in` and `sunitha.sindhole.com` 308-redirect to the apex at the Vercel project level, keeping paths. `sunitha.sindhole.com` stays in Cloudflare DNS (zone sindhole.com) with its CNAME to Vercel, and email for `sunitha@sindhole.com` (Cloudflare Email Routing) and lead mail via Resend from `sunitha.sindhole.com` are unchanged. Turnstile allows both hosts (`TURNSTILE_HOSTNAMES`). gslawfirm.in publishes SPF `-all` and DMARC `p=reject` because it sends no mail; replace them if a mailbox is added. The IndexNow key file is served on the new host unchanged.

Use this when moving the site from `sunitha.sindhole.com` to a new apex domain.

## Before the move

1. Set `NEXT_PUBLIC_SITE_URL` to the new `https://` apex domain in every deployment environment. `lib/site.ts` reads this value; do not hard-code the new host elsewhere.
2. Configure host-level permanent 301 redirects at Vercel or Cloudflare from the old hostname to the new hostname. Preserve the full path and query string, including locale prefixes, resource slugs, and files. Keep the old domain and TLS active.
3. Verify the destination, canonical URLs, sitemap, robots file, `llms.txt`, `llms-full.txt`, and representative localized URLs before changing search properties.

## Search and directory updates

4. In Google Search Console, verify both properties and submit a Change of Address from the old property to the new one.
5. In Bing Webmaster Tools, verify the new site and submit the Site Move request from the old site.
6. Update the website field in the Google Business Profile to the new apex URL.
7. Update directory citations and profiles that list the old website. Keep the firm name, address, and phone consistent while changing the URL.
8. Regenerate or update `public/llms.txt` and `public/llms-full.txt` so all listed links use the new domain.
9. Generate a fresh 32-character hexadecimal IndexNow key, put it in a matching `public/<key>.txt` file, and update the constant in `scripts/indexnow-ping.ts`. Run it with the new domain set explicitly, because the script reads `NEXT_PUBLIC_SITE_URL` and a local shell may not have it: `NEXT_PUBLIC_SITE_URL=https://gslawfirm.in npm run seo:indexnow`. Check that `host` and `keyLocation` in the dry-run payload show the new domain, then add `-- --send` to the same command only when deliberately submitting.

## Post-move checklist

- Confirm old-host URLs return one 301 to the equivalent new-host URL, without redirect chains or dropped paths.
- Check HTTPS, canonical and hreflang tags on English, Telugu, and Hindi pages.
- Fetch the new `robots.txt`, sitemap, `llms.txt`, and `llms-full.txt`; confirm their links use the new host.
- Add and verify the new Search Console and Bing properties, submit the sitemap, and confirm the move requests are accepted.
- Confirm the GBP website link and priority directory citations resolve to the new domain.
- Check analytics, contact forms, email links, social links, and IndexNow key verification.
- Monitor indexing, crawl errors, and redirects on both domains during the transition; retain the old domain redirects.
