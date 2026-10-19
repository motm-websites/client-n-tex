#!/usr/bin/env node
// Generates pseo-sitemap.xml from the HTML files in pseo-pages/.
// No dependencies. Run with: npm run build  (or: node scripts/generate-pseo-sitemap.mjs)

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE_URL = "https://ntex.co.in";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PAGES_DIR = join(ROOT, "pseo-pages");
const OUTPUT = join(ROOT, "pseo-sitemap.xml");

// Optional publish dates recorded by the pSEO publisher, keyed by file name.
function loadIndexDates() {
  const indexPath = join(PAGES_DIR, "index.json");
  const dates = new Map();
  if (!existsSync(indexPath)) return dates;
  try {
    for (const entry of JSON.parse(readFileSync(indexPath, "utf8"))) {
      if (entry?.path && entry?.publishedAt) {
        dates.set(entry.path.split("/").pop(), entry.publishedAt);
      }
    }
  } catch (err) {
    console.warn(`Warning: could not parse pseo-pages/index.json (${err.message})`);
  }
  return dates;
}

function attr(tag, name) {
  const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, "i"));
  return m ? m[1].trim() : null;
}

function findCanonical(html) {
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    if ((attr(tag, "rel") || "").toLowerCase() === "canonical") return attr(tag, "href");
  }
  return null;
}

function isNoindex(html) {
  return (html.match(/<meta\b[^>]*>/gi) || []).some(
    (tag) =>
      /^(robots|googlebot)$/i.test(attr(tag, "name") || "") &&
      /noindex/i.test(attr(tag, "content") || "")
  );
}

function findJsonLdDate(html, key) {
  const m = html.match(new RegExp(`"${key}"\\s*:\\s*"([^"]+)"`));
  return m ? m[1] : null;
}

// Returns a W3C datetime (YYYY-MM-DD) or null if the value isn't a valid date.
function toLastmod(value) {
  if (!value) return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
}

function xmlEscape(s) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const indexDates = loadIndexDates();
const files = existsSync(PAGES_DIR)
  ? readdirSync(PAGES_DIR).filter((f) => f.toLowerCase().endsWith(".html")).sort()
  : [];

const entries = [];
for (const file of files) {
  const html = readFileSync(join(PAGES_DIR, file), "utf8");
  if (isNoindex(html)) {
    console.log(`Skipping ${file} (noindex)`);
    continue;
  }

  const fallback = `${SITE_URL}/pseo-pages/${encodeURI(file)}`;
  let loc = findCanonical(html) || fallback;
  if (!loc.startsWith(SITE_URL + "/")) {
    console.warn(`Warning: ${file} canonical "${loc}" is off-domain; using ${fallback}`);
    loc = fallback;
  }

  const lastmod =
    toLastmod(findJsonLdDate(html, "dateModified")) ||
    toLastmod(findJsonLdDate(html, "datePublished")) ||
    toLastmod(indexDates.get(file));

  entries.push({ loc, lastmod });
}

const body = entries
  .map(
    ({ loc, lastmod }) =>
      `  <url>\n    <loc>${xmlEscape(loc)}</loc>\n` +
      (lastmod ? `    <lastmod>${lastmod}</lastmod>\n` : "") +
      `  </url>`
  )
  .join("\n");

const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n` +
  `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  (body ? body + "\n" : "") +
  `</urlset>\n`;

writeFileSync(OUTPUT, xml);
console.log(`Wrote pseo-sitemap.xml with ${entries.length} URL(s).`);
