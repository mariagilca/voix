/**
 * Runs after `docusaurus build` (see the "build" script) and only writes into
 * build/, so a build never dirties the working tree.
 *
 *  1. Retired routes (scripts/routes.mjs REMOVED_ROUTES) get a redirect stub at
 *     both <route>.html and <route>/index.html: a noindex page with a
 *     canonical and a 0-second meta refresh to the replacement. Live routes
 *     never get stubs; their old trailing-slash URLs fall through to 404.html,
 *     where src/theme/NotFound replaces them with the slashless URL.
 *  2. build/llms.txt, generated from src/site.mjs and the built pages.
 */

import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {
  SITE_URL,
  EMAIL,
  CITY,
  COUNTRY,
  POSITIONING,
  SERVICES,
} from '../src/site.mjs';
import {FIXED_PAGES, REMOVED_ROUTES} from './routes.mjs';
import {
  BUILD,
  fileOfRoute,
  isStub,
  metaContent,
  sitemapEntries,
  stubHtml,
  titleOf,
} from './build-utils.mjs';

if (!existsSync(BUILD)) {
  console.error('postbuild: build/ not found - run `docusaurus build` first.');
  process.exit(1);
}

const notes = [];

function writeStub(file, target) {
  mkdirSync(dirname(file), {recursive: true});
  writeFileSync(file, stubHtml(target));
}

const isRealPage = (file) => existsSync(file) && !isStub(readFileSync(file, 'utf8'));

/* ---------------------------------------------------- 1. retired routes -- */

let removedStubs = 0;
for (const [from, to] of Object.entries(REMOVED_ROUTES)) {
  if (isRealPage(fileOfRoute(from))) {
    notes.push(`${from} is retired but still built; no redirect written (delete its source)`);
    continue;
  }
  const target = `${SITE_URL}${to}`;
  writeStub(fileOfRoute(from), target);
  writeStub(join(BUILD, from.slice(1), 'index.html'), target);
  removedStubs += 1;
}

/* ------------------------------------------------------------ 2. llms.txt -- */

function pageInfo(route) {
  const file = fileOfRoute(route);
  if (!existsSync(file)) return null;
  const html = readFileSync(file, 'utf8');
  return {
    route,
    title: (titleOf(html) || route).replace(/\s*\|\s*voix\s*$/, ''),
    description: metaContent(html, 'description') || '',
    published: metaContent(html, 'article:published_time') || '',
  };
}

const line = (info, label) =>
  `- [${label || info.title}](${SITE_URL}${info.route === '/' ? '/' : info.route})${
    info.description ? `: ${info.description}` : ''
  }`;

function buildLlmsTxt() {
  const sitemap = sitemapEntries(SITE_URL) || [];
  const inSitemap = sitemap.map((e) => e.path).filter(Boolean);

  const out = [
    '# voix',
    '',
    `> ${POSITIONING}`,
    '',
    `voix is a documentation studio in ${CITY}, ${COUNTRY}. We work remotely with SaaS teams, quote in USD, and reply within 1 business day. Email ${EMAIL}.`,
    '',
    '## Services',
    '',
  ];
  for (const s of SERVICES) {
    const route = `/services/${s.slug}`;
    const built = existsSync(fileOfRoute(route));
    const name = built ? `[${s.name}](${SITE_URL}${route})` : s.name;
    out.push(`- ${name}: ${s.short} Price: ${s.priceLine}.`);
  }

  out.push('', '## Pages', '');
  for (const p of FIXED_PAGES.filter((p) => p.group === 'main' && p.path !== '/blog')) {
    const info = pageInfo(p.path);
    if (info) out.push(line(info, p.path === '/' ? 'voix' : p.label));
  }

  const guides = inSitemap
    .filter((r) => r.startsWith('/blog/'))
    .map(pageInfo)
    .filter(Boolean)
    .sort((a, b) => b.published.localeCompare(a.published) || a.route.localeCompare(b.route));
  const blogIndex = pageInfo('/blog');
  if (blogIndex || guides.length) {
    out.push('', '## Guides', '');
    if (blogIndex) out.push(line(blogIndex, 'All guides'));
    for (const g of guides) out.push(line(g));
  }

  const handbook = inSitemap
    .filter((r) => r === '/docs' || r.startsWith('/docs/'))
    .sort()
    .map(pageInfo)
    .filter(Boolean);
  if (handbook.length) {
    out.push('', '## Handbook', '');
    for (const h of handbook) out.push(line(h));
  }

  out.push('', '## Contact', '', `- Email: ${EMAIL}`);
  const contact = pageInfo('/contact');
  if (contact) out.push(line(contact, 'Contact page'));

  const legal = FIXED_PAGES.filter((p) => p.group === 'legal').map((p) => pageInfo(p.path)).filter(Boolean);
  if (legal.length) {
    out.push('', '## Optional', '');
    for (const l of legal) out.push(line(l));
  }

  return `${out.join('\n')}\n`;
}

writeFileSync(join(BUILD, 'llms.txt'), buildLlmsTxt());

/* --------------------------------------------------------------- report -- */

console.log(`postbuild: ${removedStubs} retired-route redirects, llms.txt written`);
for (const n of notes) console.log(`postbuild: note: ${n}`);
