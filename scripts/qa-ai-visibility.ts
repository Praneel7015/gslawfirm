/**
 * QA: AI-visibility signals.
 *
 * Validates that the site emits the signals AI search engines and
 * LLM crawlers use for discovery and citation.
 */

import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { legalServiceSchema, personSchema, websiteSchema } from "../lib/jsonld";
import { founder } from "../content/founder";
import { firm } from "../content/firm";
import robots from "../app/robots";
import sitemap from "../app/sitemap";
import { articleSchema } from "../lib/jsonld";
import { resourceArticles } from "../content/resources";

const ROOT = process.cwd();

// ── llms.txt files exist and are non-empty ─────────────────────────

const llmsTxtPath = join(ROOT, "public/llms.txt");
const llmsFullTxtPath = join(ROOT, "public/llms-full.txt");

if (!existsSync(llmsTxtPath)) {
  throw new Error("Missing public/llms.txt for AI discovery.");
}
if (readFileSync(llmsTxtPath, "utf8").trim().length < 100) {
  throw new Error("public/llms.txt appears too short to be useful.");
}

if (!existsSync(llmsFullTxtPath)) {
  throw new Error("Missing public/llms-full.txt for extended AI discovery.");
}
if (readFileSync(llmsFullTxtPath, "utf8").trim().length < 500) {
  throw new Error("public/llms-full.txt appears too short to be useful.");
}

// ── Homepage JSON-LD graph includes required schema types ──────────

const legalService = legalServiceSchema();
const person = personSchema();
const website = websiteSchema();

if (legalService["@type"] !== "LegalService") {
  throw new Error("legalServiceSchema must emit @type LegalService.");
}
if (person["@type"] !== "Person") {
  throw new Error("personSchema must emit @type Person.");
}
if (!person.memberOf || !person.hasCredential) {
  throw new Error("Person schema must include memberOf and hasCredential.");
}
if (website["@type"] !== "WebSite") {
  throw new Error("websiteSchema must emit @type WebSite.");
}
if (articleSchema(resourceArticles[0]!, "en").inLanguage !== "en") {
  throw new Error("Article schema must include inLanguage.");
}

assert.equal(legalService.foundingDate, String(firm.established));
assert.ok(String(person.description).includes(String(founder.practiceSince)));
for (const path of [llmsTxtPath, llmsFullTxtPath]) {
  const guide = readFileSync(path, "utf8");
  assert.ok(guide.includes(`Practising law since: ${founder.practiceSince}`));
  assert.ok(guide.includes(`GS Law Firm established: ${firm.established}`));
}

const aiAgents = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot", "CCBot", "DuckAssistBot", "Meta-ExternalAgent", "Meta-ExternalFetcher", "MistralAI-User", "Amazonbot", "GoogleOther", "Google-CloudVertexBot", "YouBot"];
const robotsRules = robots().rules;
for (const agent of aiAgents) {
  const rule = (Array.isArray(robotsRules) ? robotsRules : [robotsRules]).find((item) => item.userAgent === agent);
  if (!rule || !rule.disallow?.includes("/api/")) throw new Error(`robots.txt is missing an API-disallow rule for ${agent}.`);
}

const appRoot = join(ROOT, "app/[locale]");
const servicePageFiles = ["bail", "bail-hearing-procedure-hyderabad", "criminal-defense", "cyber-crime-complaints", "cyber-crime-complaint-format", "property-disputes", "property-dispute-courts-telangana", "consumer-forum-complaints", "legal-notices", "legal-notice-reply-format", "commercial-contracts", "succession-probate", "high-court-matters", "family-matrimonial-law", "banking-financial-matters", "fir-registration-quashing", "drafting-court-filing", "cheque-dishonour", "cheque-bounce-case-procedure-hyderabad", "tenancy-eviction", "specific-performance", "injunction-interim-relief", "continuity-of-counsel", "kondapur-legal-services"];
for (const route of servicePageFiles) {
  const source = readFileSync(join(appRoot, route, "page.tsx"), "utf8");
  if (/provider:\s*\{[^}]*"@type"\s*:\s*"LegalService"/s.test(source)) {
    throw new Error(`Inline LegalService provider remains in ${route}; use the organization @id reference.`);
  }
}

const indexNowScript = readFileSync(join(ROOT, "scripts/indexnow-ping.ts"), "utf8");
const keyMatch = indexNowScript.match(/const key = "([a-f0-9]{32})"/);
if (!keyMatch || readFileSync(join(ROOT, `public/${keyMatch[1]}.txt`), "utf8").trim() !== keyMatch[1]) {
  throw new Error("IndexNow key file does not match the key in scripts/indexnow-ping.ts.");
}

// A person's profile and aliases must not identify the practice or the site.
assert.deepEqual(legalService.sameAs, [firm.googleBusinessProfile]);
assert.deepEqual(person.sameAs, [firm.linkedin]);
assert.deepEqual(legalService.founder, { "@id": person["@id"] });
assert.deepEqual(website.publisher, { "@id": legalService["@id"] });
const personalNames = [person.name, ...(person.alternateName as string[])];
for (const node of [legalService, website]) {
  assert.equal(node.name, firm.name);
  assert.ok(Array.isArray(node.alternateName));
  assert.ok(node.alternateName.every((name) => !personalNames.includes(name)));
}

// ── firm.areasServed has local coverage ─────────────────────────────

if (firm.areasServed.length < 5) {
  throw new Error(
    `Expected at least 5 areas served for local SEO, found ${firm.areasServed.length}.`,
  );
}

// ── No automatic locale redirects (crawlers must get the URL they asked for) ──

const routingSource = readFileSync(join(ROOT, "i18n/routing.ts"), "utf8");
if (!/localeDetection:\s*false/.test(routingSource)) {
  throw new Error(
    "i18n/routing.ts must set localeDetection: false so Accept-Language or the NEXT_LOCALE cookie never 307-redirects English URLs.",
  );
}

// The static guide always links to production, even in a preview build.

const llmsContent = readFileSync(llmsTxtPath, "utf8");
const destinations = new Set(sitemap().map(({ url }) => new URL(url).pathname));
for (const path of ["/sitemap.xml", "/robots.txt", "/llms-full.txt"]) destinations.add(path);
const linkedPaths = new Set<string>();
for (const [, href] of llmsContent.matchAll(/\[[^\]\n]+\]\(([^)\s]+)\)/g)) {
  const url = new URL(href!);
  assert.equal(url.origin, "https://gslawfirm.in", `Unexpected llms.txt host in ${href}`);
  assert.ok(destinations.has(url.pathname), `Unknown llms.txt destination: ${href}`);
  linkedPaths.add(url.pathname);
}
const guidePaths = resourceArticles.map(({ slug }) => `/resources/${slug}`);
for (const path of ["/", "/about", "/contact", "/te", "/hi", "/llms-full.txt", ...guidePaths]) {
  assert.ok(linkedPaths.has(path), `Missing Markdown link to ${path} in llms.txt`);
}

console.log(
  "AI-visibility signals passed: llms.txt + llms-full.txt present, " +
    "homepage JSON-LD includes LegalService + Person + WebSite, " +
    "separate practice and advocate profiles, " +
    `${firm.areasServed.length} areas served.`,
);
