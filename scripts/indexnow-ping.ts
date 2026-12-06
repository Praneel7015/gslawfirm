import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { SITE_URL } from "../lib/site";

/**
 * Submit every sitemap URL to IndexNow (Bing, Yandex, and others).
 * Dry run by default: prints the payload. Add `--send` to submit.
 * The host comes from NEXT_PUBLIC_SITE_URL, so set it explicitly after a
 * domain move (see docs/DOMAIN_MIGRATION.md).
 *
 * Wrapped in main() rather than using top-level await: package.json has no
 * "type": "module", so tsx compiles this file as CommonJS.
 */
const key = "2d19240e4ad803c4701835867f248455";

async function main() {
  const host = new URL(SITE_URL).host;
  const keyLocation = `${SITE_URL}/${key}.txt`;

  const response = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!response.ok) throw new Error(`Could not fetch sitemap: ${response.status}`);
  const xml = await response.text();
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  if (urlList.length === 0) throw new Error("Sitemap contains no URL entries.");
  const keyFile = await readFile(resolve(process.cwd(), "public", `${key}.txt`), "utf8");
  if (keyFile.trim() !== key) throw new Error("IndexNow key file does not match the script key.");
  const payload = { host, key, keyLocation, urlList };

  if (!process.argv.includes("--send")) {
    console.log(JSON.stringify(payload, null, 2));
    console.log(`Dry run for host ${host}. Add --send to submit.`);
    return;
  }
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow returned ${result.status} for ${urlList.length} URLs on ${host}`);
  if (!result.ok) process.exitCode = 1;
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
