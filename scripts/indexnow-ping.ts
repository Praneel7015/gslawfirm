import { readFile } from "node:fs/promises";
import { SITE_URL } from "../lib/site";

const key = "2d19240e4ad803c4701835867f248455";
const host = new URL(SITE_URL).host;
const keyLocation = `${SITE_URL}/${key}.txt`;

const response = await fetch(`${SITE_URL}/sitemap.xml`);
if (!response.ok) throw new Error(`Could not fetch sitemap: ${response.status}`);
const xml = await response.text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urlList.length === 0) throw new Error("Sitemap contains no URL entries.");
const keyFile = await readFile(new URL(`../public/${key}.txt`, import.meta.url), "utf8");
if (keyFile.trim() !== key) throw new Error("IndexNow key file does not match the script key.");
const payload = { host, key, keyLocation, urlList };

if (!process.argv.includes("--send")) {
  console.log(JSON.stringify(payload, null, 2));
} else {
  const result = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow returned ${result.status}`);
  if (!result.ok) process.exitCode = 1;
}
