#!/usr/bin/env node
// Copies the header (<nav id="nav">) and footer (<footer id="footer">) from
// index.html into every page in pseo-pages/, so all pages share one header and
// footer. index.html is the single source of truth — edit it there, then run
// `npm run build`. Safe to run repeatedly.
//
// For each pSEO page this:
//  - replaces its nav/footer with index.html's (including their scripts, which
//    the pSEO publisher strips), or inserts them if missing;
//  - rewrites in-page anchors (#faq) to homepage anchors (/#faq), and
//    "Back to top" to the current page;
//  - inlines partials/site-shell-base.css, the base styles they depend on;
//  - adds index.html's Google Analytics (gtag.js) snippet to <head>, unless
//    the page already loads that measurement ID;
//  - adds index.html's favicon and Apple Touch Icon tags;
//  - cleans repeated homepage links inside the article (see cleanupArticleLinks).

import { readdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PAGES_DIR = join(ROOT, "pseo-pages");

const NAV_RE = /(?:<!-- site-shell:header -->\s*)?<nav id="nav"[\s\S]*?<\/nav>/;
const FOOTER_RE = /(?:<!-- site-shell:footer -->\s*)?<footer id="footer"[\s\S]*?<\/footer>/;
const BASE_STYLE_RE = /<style id="site-shell-base">[\s\S]*?<\/style>\s*/;

const lf = (s) => s.replace(/\r\n/g, "\n");

const index = lf(readFileSync(join(ROOT, "index.html"), "utf8"));
const nav = index.match(NAV_RE)?.[0];
const footer = index.match(FOOTER_RE)?.[0];
if (!nav || !footer) {
  console.error('index.html must contain <nav id="nav">…</nav> and <footer id="footer">…</footer>');
  process.exit(1);
}
const baseCss = lf(readFileSync(join(ROOT, "partials", "site-shell-base.css"), "utf8")).trim();

// Google Analytics: reuse index.html's exact gtag.js snippet.
const GA_RE = /<!-- Google tag \(gtag\.js\) -->\s*<script async src="https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=([A-Z0-9-]+)"><\/script>\s*<script>[\s\S]*?<\/script>/;
const gaMatch = index.match(GA_RE);
if (!gaMatch) {
  console.error("index.html must contain the Google tag (gtag.js) snippet");
  process.exit(1);
}
const [gaSnippet, gaId] = gaMatch;

// Favicon + Apple Touch Icon: reuse index.html's exact <link> tags.
const ICON_RE = /<link\b[^>]*\brel="(?:shortcut icon|icon|apple-touch-icon(?:-precomposed)?)"[^>]*>/gi;
const iconTags = index.match(ICON_RE) ?? [];
if (!iconTags.some((t) => /rel="icon"/i.test(t)) || !iconTags.some((t) => /rel="apple-touch-icon"/i.test(t))) {
  console.error('index.html must contain <link rel="icon"> and <link rel="apple-touch-icon"> tags');
  process.exit(1);
}
const iconBlock = iconTags.join("\n");

// Internal-link cleanup inside the generated article only. The publisher links
// the same phrases to "/" many times per article; per article keep the first
// link of each kind (general / product / contact), point the contact one at
// the homepage form, and turn later repeats into plain text. Only bare
// <a href="/"> links are touched: TOC (#...), /#contact-form CTAs, "Learn more"
// and external links never match. Idempotent: a second run changes nothing.
const ARTICLE_RE = /(<main class="pseo-generated-content[^"]*">)([\s\S]*?)(<\/main>)/;
const HOME_LINK_RE = /<a href="\/">([\s\S]*?)<\/a>/g;
const CONTACT_RE = /\b(contact|discuss|request|consultation)\b/i;
const PRODUCT_RE = /\b(flexographic|printing|packaging|cutting|jute)\b/i;
const visibleText = (h) => h.replace(/<[^>]+>/g, "");

function cleanupArticleLinks(html) {
  const m = html.match(ARTICLE_RE);
  if (!m) return html;
  const seen = new Set();
  const body = m[2].replace(HOME_LINK_RE, (a, inner) => {
    const text = visibleText(inner);
    const kind = CONTACT_RE.test(text) ? "contact" : PRODUCT_RE.test(text) ? "product" : "general";
    if (seen.has(kind)) return inner;
    seen.add(kind);
    return kind === "contact" ? `<a href="/#contact-form">${inner}</a>` : a;
  });
  return html.replace(ARTICLE_RE, () => m[1] + body + m[3]);
}

function forPage(block, pagePath) {
  return block
    .replace(/(<a\b[^>]*\bid="footer-top-link"[^>]*\bhref=")#[^"]*"/, `$1${pagePath}#top"`)
    .replace(/\bhref="#([^"]+)"/g, 'href="/#$1"');
}

const files = existsSync(PAGES_DIR)
  ? readdirSync(PAGES_DIR).filter((f) => f.toLowerCase().endsWith(".html")).sort()
  : [];

let changed = 0;
for (const file of files) {
  const path = join(PAGES_DIR, file);
  const original = readFileSync(path, "utf8");
  const eol = original.includes("\r\n") ? "\r\n" : "\n";
  const pagePath = `/pseo-pages/${file}`;
  let html = lf(original);

  const pageNav = `<!-- site-shell:header -->\n${forPage(nav, pagePath)}`;
  const pageFooter = `<!-- site-shell:footer -->\n${forPage(footer, pagePath)}`;

  html = NAV_RE.test(html)
    ? html.replace(NAV_RE, () => pageNav)
    : html.replace(/<body\b[^>]*>/i, (m) => `${m}\n${pageNav}`);
  html = FOOTER_RE.test(html)
    ? html.replace(FOOTER_RE, () => pageFooter)
    : html.replace(/<\/body>/i, () => `${pageFooter}\n</body>`);

  if (!html.includes(`googletagmanager.com/gtag/js?id=${gaId}`)) {
    html = html.replace(/<head\b[^>]*>/i, (m) => `${m}\n${gaSnippet}`);
  }

  // Strip any existing icon tags first so re-runs never duplicate them.
  html = html.replace(new RegExp(`[ \\t]*${ICON_RE.source}[ \\t]*\\n?`, "gi"), "");
  html = html.replace(BASE_STYLE_RE, "");
  html = html.replace(/<\/head>/i, () => `${iconBlock}\n<style id="site-shell-base">\n${baseCss}\n</style>\n</head>`);

  const cleaned = cleanupArticleLinks(html);
  if (visibleText(cleaned) !== visibleText(html)) {
    console.error(`Link cleanup would change visible text in ${file}; aborting build.`);
    process.exit(1);
  }
  html = cleaned;

  // Descriptive text for the publisher's generic end-of-article CTA (same link, same styling).
  // &#8209; is a non-breaking hyphen so "N-TEX" never splits across lines on phones.
  html = html.replace(
    /(<a class="pseo-cta-button" href="\/#contact-form">)(?:Learn more|Discuss Your Requirements with N-TEX)(<\/a>)/,
    "$1Discuss Your Requirements with N&#8209;TEX$2"
  );

  html = html.replace(/\n/g, eol);
  if (html !== original) {
    writeFileSync(path, html);
    changed++;
    console.log(`Synced header/footer: ${file}`);
  }
}
console.log(`Site shell: ${changed} of ${files.length} pSEO page(s) updated.`);
