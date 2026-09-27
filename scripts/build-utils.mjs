/**
 * Helpers shared by scripts/postbuild.mjs and scripts/verify.mjs for reading
 * the static output in build/.
 */

import {readdirSync, readFileSync, statSync, existsSync} from 'node:fs';
import {dirname, join, relative, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const BUILD = join(ROOT, 'build');

/** Marks the redirect stubs postbuild writes, so they are never mistaken for pages. */
export const STUB_MARKER = '<!-- voix:redirect -->';

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** A static redirect page: meta refresh, canonical and noindex, plus a plain link. */
export function stubHtml(url) {
  const u = escapeAttr(url);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
${STUB_MARKER}
<title>Moved to ${u}</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="${u}">
<meta http-equiv="refresh" content="0; url=${u}">
</head>
<body>
<p>This page has moved to <a href="${u}">${u}</a>.</p>
</body>
</html>
`;
}

/** Every file under dir, as absolute paths. */
export function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full, acc);
    else acc.push(full);
  }
  return acc;
}

/** build/about.html -> /about, build/index.html -> /, build/docs/index.html -> /docs/ */
export function routeOfFile(file) {
  const rel = relative(BUILD, file).split(sep).join('/');
  if (rel === 'index.html') return '/';
  if (rel.endsWith('/index.html')) return `/${rel.slice(0, -'index.html'.length)}`;
  return `/${rel.replace(/\.html$/, '')}`;
}

/** The file that serves a slashless route. */
export function fileOfRoute(route) {
  return route === '/' ? join(BUILD, 'index.html') : join(BUILD, `${route.slice(1)}.html`);
}

export const isStub = (html) => html.includes(STUB_MARKER);

/**
 * Real pages Docusaurus emitted: every .html outside assets/, minus 404.html
 * and the redirect stubs.
 */
export function builtPages() {
  return walk(BUILD)
    .filter((f) => f.endsWith('.html'))
    .filter((f) => !relative(BUILD, f).startsWith(`assets${sep}`))
    .filter((f) => relative(BUILD, f) !== '404.html')
    .filter((f) => !isStub(readFileSync(f, 'utf8')))
    .map((file) => ({file, route: routeOfFile(file)}));
}

/** Attribute values arrive HTML-escaped; measure and compare decoded text. */
export const decode = (s) =>
  s
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&quot;|&#34;/g, '"')
    .replace(/&#x2F;/g, '/')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');

function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z:-]+)\s*=\s*"([^"]*)"/g)) out[m[1].toLowerCase()] = m[2];
  return out;
}

/** <meta name|property=key content> (first match), decoded. */
export function metaContent(html, key) {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if (a.name === key || a.property === key) return a.content == null ? null : decode(a.content);
  }
  return null;
}

/** All <link rel=rel href> values. */
export function linkHrefs(html, rel) {
  const out = [];
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const a = attrs(m[0]);
    if (a.rel === rel && a.href != null) out.push(decode(a.href));
  }
  return out;
}

export function titleOf(html) {
  const m = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  return m ? decode(m[1]).trim() : null;
}

/** Raw bodies of every JSON-LD script block. */
export function jsonLdBlocks(html) {
  return [...html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(
    (m) => m[1],
  );
}

/** Top-level nodes of parsed JSON-LD (the object itself, or its @graph). */
export function jsonLdNodes(html) {
  const nodes = [];
  for (const body of jsonLdBlocks(html)) {
    try {
      const parsed = JSON.parse(body);
      for (const item of Array.isArray(parsed) ? parsed : [parsed]) {
        nodes.push(...(item['@graph'] || [item]));
      }
    } catch {
      // Parse errors are reported by verify's own check.
    }
  }
  return nodes;
}

export const typesOf = (node) => [].concat(node?.['@type'] || []);

/** Locs from build/sitemap.xml, as slashless paths ('/' for the homepage). */
export function sitemapEntries(siteUrl) {
  const path = join(BUILD, 'sitemap.xml');
  if (!existsSync(path)) return null;
  const xml = readFileSync(path, 'utf8');
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => {
    const loc = (m[1].match(/<loc>([^<]+)<\/loc>/) || [])[1] || '';
    const lastmod = (m[1].match(/<lastmod>([^<]+)<\/lastmod>/) || [])[1] || null;
    const path = loc.startsWith(siteUrl) ? loc.slice(siteUrl.length) || '/' : null;
    return {loc, lastmod, path};
  });
}
