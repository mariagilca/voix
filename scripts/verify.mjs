/**
 * Post-build verification: `npm run verify` (after `npm run build`).
 * Prints a results table and exits 1 if any check fails. Warnings do not fail.
 */

import {existsSync, readFileSync, readdirSync, statSync} from 'node:fs';
import {join, relative, sep} from 'node:path';
import {runInNewContext} from 'node:vm';
import {SITE_URL, SITE_NAME, ORG_ID, OG_IMAGE_PATH, SERVICES} from '../src/site.mjs';
import {
  FIXED_PAGES,
  SERVICE_PATHS,
  REMOVED_ROUTES,
} from './routes.mjs';
import {
  BUILD,
  ROOT,
  builtPages,
  fileOfRoute,
  isStub,
  jsonLdBlocks,
  jsonLdNodes,
  linkHrefs,
  metaContent,
  routeOfFile,
  sitemapEntries,
  titleOf,
  typesOf,
  walk,
} from './build-utils.mjs';

if (!existsSync(BUILD)) {
  console.error('verify: build/ not found - run `npm run build` first.');
  process.exit(1);
}

/* ---------------------------------------------------------------- harness -- */

const results = [];
function check(name, fn) {
  const fails = [];
  const warns = [];
  let info = '';
  try {
    info = fn({fail: (m) => fails.push(m), warn: (m) => warns.push(m)}) || '';
  } catch (err) {
    fails.push(`check crashed: ${err.message}`);
  }
  results.push({name, fails, warns, info});
}

const read = (file) => readFileSync(file, 'utf8');
const rel = (file) => relative(BUILD, file).split(sep).join('/');
const urlOf = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

/* --------------------------------------------------------- expected routes -- */

function parseFrontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const fm = {};
  if (!m) return fm;
  for (const row of m[1].split(/\r?\n/)) {
    const kv = row.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (kv) fm[kv[1]] = kv[2].replace(/^['"]|['"]$/g, '').trim();
  }
  return fm;
}

/** Blog post routes from blog/ front matter (slug) or the dated file name. */
function expectedBlogRoutes() {
  const dir = join(ROOT, 'blog');
  const routes = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    let file = null;
    let name = entry;
    if (statSync(full).isDirectory()) {
      file = ['index.md', 'index.mdx'].map((f) => join(full, f)).find(existsSync);
    } else if (/\.mdx?$/.test(entry)) {
      file = full;
      name = entry.replace(/\.mdx?$/, '');
    }
    if (!file) continue;
    const fm = parseFrontMatter(read(file));
    if (fm.draft === 'true' || fm.unlisted === 'true') continue;
    if (fm.slug) {
      routes.push(`/blog/${fm.slug.replace(/^\/+|\/+$/g, '')}`);
    } else {
      const d = name.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
      routes.push(d ? `/blog/${d[1]}/${d[2]}/${d[3]}/${d[4]}` : `/blog/${name}`);
    }
  }
  return routes.filter((r) => !(r in REMOVED_ROUTES));
}

const pages = builtPages();
const docsRoutes = pages.map((p) => p.route).filter((r) => r === '/docs' || r.startsWith('/docs/'));
const blogRoutes = expectedBlogRoutes();

const expected = new Set([
  ...FIXED_PAGES.map((p) => p.path),
  ...SERVICE_PATHS,
  ...blogRoutes,
  ...docsRoutes,
]);

const sitemap = sitemapEntries(SITE_URL) || [];
const sitemapPaths = sitemap.map((e) => e.path).filter(Boolean);

/* ---------------------------------------------------------------- checks -- */

check('forbidden strings in build/', ({fail}) => {
  const needles = [
    'docusaurus-social-card',
    'voix.com',
    '| voix | voix',
    'facebook/docusaurus',
    'markdown-page',
    'voix.studio',
    'portfolio',
    'www.voix.md',
    'Maria Gilca',
    'Gilca',
    'one-person',
  ];
  const textFile = /\.(html|xml|xsl|txt|json|webmanifest|js|css)$/;
  const files = walk(BUILD).filter((f) => textFile.test(f));
  const hits = new Map();
  const hit = (label, file) => hits.set(label, [...(hits.get(label) || []), rel(file)]);
  // Retired paths may appear as redirect sources (404.html script and its
  // chunk), so they are blanked out before searching.
  const retired = Object.keys(REMOVED_ROUTES).sort((a, b) => b.length - a.length);
  for (const file of files) {
    const body = read(file);
    const lower = retired.reduce((text, r) => text.split(r).join(''), body).toLowerCase();
    for (const n of needles) if (lower.includes(n.toLowerCase())) hit(`"${n}"`, file);
    if (file.endsWith('.html')) {
      if (/\b(?:href|src)\s*=\s*"[^"]*TODO_[^"]*"/.test(body)) hit('TODO_ in href/src', file);
      if (jsonLdBlocks(body).some((b) => b.includes('TODO_'))) hit('TODO_ in JSON-LD', file);
    }
  }
  for (const [label, list] of hits) {
    const pagesHit = list.filter((f) => f.endsWith('.html'));
    const sample = (pagesHit.length ? pagesHit : list).slice(0, 6).join(', ');
    fail(`${label} in ${list.length} files (${pagesHit.length} pages), e.g. ${sample}`);
  }
  return `${files.length} files scanned`;
});

check('sitemap = expected route set', ({fail}) => {
  if (!sitemap.length) {
    fail('build/sitemap.xml missing or empty');
    return '';
  }
  const inMap = new Set(sitemapPaths);
  for (const e of sitemap) if (!e.path) fail(`not on ${SITE_URL}: ${e.loc}`);
  for (const p of expected) if (!inMap.has(p)) fail(`missing from sitemap: ${p}`);
  for (const p of inMap) if (!expected.has(p)) fail(`unexpected in sitemap: ${p}`);
  if (inMap.size !== sitemapPaths.length) fail('duplicate sitemap entries');
  return `${sitemapPaths.length} in sitemap, ${expected.size} expected (${blogRoutes.length} posts, ${docsRoutes.length} docs)`;
});

check('sitemap lastmod on every URL', ({fail}) => {
  for (const e of sitemap) if (!e.lastmod) fail(`no lastmod: ${e.loc}`);
  return `${sitemap.length} URLs`;
});

// Per-page SEO checks run on every sitemap page that was built.
const sitemapPages = sitemapPaths
  .map((path) => ({path, file: fileOfRoute(path)}))
  .filter(({file}) => existsSync(file))
  .map((p) => ({...p, html: read(p.file)}));

check('sitemap pages are built', ({fail}) => {
  for (const path of sitemapPaths) if (!existsSync(fileOfRoute(path))) fail(`not built: ${path}`);
  return `${sitemapPages.length}/${sitemapPaths.length}`;
});

check('exactly one <h1>', ({fail}) => {
  for (const {path, html} of sitemapPages) {
    const n = [...html.matchAll(/<h1[\s>]/gi)].length;
    if (n !== 1) fail(`${path}: ${n} <h1>`);
  }
  return `${sitemapPages.length} pages`;
});

check('meta description 50-160 chars', ({fail}) => {
  const seen = new Map();
  for (const {path, html} of sitemapPages) {
    const d = metaContent(html, 'description');
    if (!d) fail(`${path}: none`);
    else if (d.length < 50 || d.length > 160) fail(`${path}: ${d.length} chars`);
    else if (seen.has(d)) fail(`${path}: duplicates ${seen.get(d)}`);
    else seen.set(d, path);
  }
  return `${sitemapPages.length} pages`;
});

check('<title> <= 65 chars (warn > 60)', ({fail, warn}) => {
  for (const {path, html} of sitemapPages) {
    const t = titleOf(html);
    if (!t) fail(`${path}: none`);
    else if (t.length > 65) fail(`${path}: ${t.length} chars "${t}"`);
    else if (t.length > 60) warn(`${path}: ${t.length} chars "${t}"`);
  }
  return `${sitemapPages.length} pages`;
});

check('canonical = SITE_URL + path, no trailing slash', ({fail}) => {
  for (const {path, html} of sitemapPages) {
    const c = linkHrefs(html, 'canonical');
    if (c.length !== 1) fail(`${path}: ${c.length} canonical links`);
    else if (c[0] !== urlOf(path)) fail(`${path}: ${c[0]}`);
  }
  return `${sitemapPages.length} pages`;
});

check('og:image = default card', ({fail}) => {
  const want = `${SITE_URL}${OG_IMAGE_PATH}`;
  if (!existsSync(join(BUILD, OG_IMAGE_PATH.slice(1)))) fail(`${OG_IMAGE_PATH} not in build/`);
  for (const {path, html} of sitemapPages) {
    const og = metaContent(html, 'og:image');
    if (og !== want) fail(`${path}: ${og}`);
  }
  return `${sitemapPages.length} pages`;
});

check('JSON-LD parses', ({fail}) => {
  let blocks = 0;
  for (const {file, route} of pages) {
    for (const body of jsonLdBlocks(read(file))) {
      blocks += 1;
      try {
        JSON.parse(body);
      } catch (err) {
        fail(`${route}: ${err.message}`);
      }
    }
  }
  return `${blocks} blocks on ${pages.length} pages`;
});

check('homepage: Organization + ProfessionalService', ({fail}) => {
  const file = fileOfRoute('/');
  const ok = jsonLdNodes(read(file)).some((n) => {
    const t = typesOf(n);
    return t.includes('Organization') && t.includes('ProfessionalService');
  });
  if (!ok) fail('no node typed [Organization, ProfessionalService]');
  return '';
});

check('service pages: Service node', ({fail}) => {
  let ok = 0;
  for (const s of SERVICES) {
    const path = `/services/${s.slug}`;
    const file = fileOfRoute(path);
    if (!existsSync(file)) {
      fail(`${path}: page not built`);
      continue;
    }
    if (jsonLdNodes(read(file)).some((n) => typesOf(n).includes('Service'))) ok += 1;
    else fail(`${path}: no Service node`);
  }
  return `${ok}/${SERVICES.length}`;
});

check(`blog posts: BlogPosting author is Organization ${SITE_NAME}`, ({fail}) => {
  const isOrg = (x) =>
    x && !Array.isArray(x) && typesOf(x).includes('Organization') && x.name === SITE_NAME && x['@id'] === ORG_ID;
  const posts = sitemapPages.filter((p) => p.path.startsWith('/blog/'));
  for (const {path, html} of posts) {
    const post = jsonLdNodes(html).find((n) => typesOf(n).includes('BlogPosting'));
    if (!post) {
      fail(`${path}: no BlogPosting`);
      continue;
    }
    if (!isOrg(post.author)) fail(`${path}: author ${JSON.stringify(post.author)}`);
    if (!isOrg(post.publisher)) fail(`${path}: publisher ${JSON.stringify(post.publisher)}`);
  }
  return `${posts.length} posts`;
});

check('redirect stubs: retired routes only', ({fail}) => {
  const stubTarget = (file) => {
    if (!existsSync(file)) return null;
    const html = read(file);
    if (!isStub(html)) return undefined;
    return (html.match(/http-equiv="refresh" content="0; url=([^"]+)"/) || [])[1] || null;
  };
  // Live routes: no /route/index.html next to /route.html, stub or otherwise.
  for (const {route} of pages) {
    if (route === '/' || route.endsWith('/')) continue;
    if (existsSync(join(BUILD, route.slice(1), 'index.html'))) fail(`${route}/index.html exists for a live route`);
  }
  // Every stub belongs to a retired route.
  const stubs = walk(BUILD).filter(
    (f) => f.endsWith('.html') && !rel(f).startsWith('assets/') && isStub(read(f)),
  );
  for (const file of stubs) {
    const route = routeOfFile(file).replace(/\/$/, '');
    if (!(route in REMOVED_ROUTES)) fail(`stub for a route that is not retired: ${rel(file)}`);
  }
  // Every retired route has both stubs, pointing at its replacement.
  for (const [from, to] of Object.entries(REMOVED_ROUTES)) {
    if (existsSync(fileOfRoute(from)) && !isStub(read(fileOfRoute(from)))) {
      fail(`${from}: retired but still built`);
      continue;
    }
    for (const file of [fileOfRoute(from), join(BUILD, from.slice(1), 'index.html')]) {
      if (stubTarget(file) !== urlOf(to)) fail(`${from}: ${rel(file)} does not redirect to ${to}`);
    }
  }
  return `${stubs.length} stubs for ${Object.keys(REMOVED_ROUTES).length} retired routes`;
});

check('404.html redirect logic', ({fail}) => {
  const file = join(BUILD, '404.html');
  if (!existsSync(file)) {
    fail('build/404.html missing');
    return '';
  }
  const html = read(file);
  if (!/<meta[^>]+name="robots"[^>]+content="noindex/.test(html)) fail('404.html is not noindex');
  const script = (html.match(/<script[^>]*data-voix-redirect[^>]*>([\s\S]*?)<\/script>/) || [])[1];
  if (!script) {
    fail('no <script data-voix-redirect> in 404.html');
    return '';
  }
  // Run the inline script against sample URLs and check where it sends them.
  const cases = [
    ['/about/', '?a=1', '#x', '/about?a=1#x'],
    ['/docs/planning/', '', '', '/docs/planning'],
    ['/', '', '', null],
    ['/does-not-exist', '', '', null],
    ...Object.entries(REMOVED_ROUTES).flatMap(([from, to]) => [
      [from, '', '', to],
      [`${from}/`, '?q', '', to],
    ]),
  ];
  for (const [pathname, search, hash, want] of cases) {
    let got = null;
    const location = {pathname, search, hash, replace: (u) => (got = u)};
    try {
      runInNewContext(script, {window: {location}});
    } catch (err) {
      fail(`script throws for ${pathname}: ${err.message}`);
      continue;
    }
    if (got !== want) fail(`${pathname}${search}${hash} -> ${got}, expected ${want}`);
  }
  return `${cases.length} URLs simulated`;
});

check('llms.txt links resolve', ({fail}) => {
  const file = join(BUILD, 'llms.txt');
  if (!existsSync(file)) {
    fail('build/llms.txt missing');
    return '';
  }
  const links = [...read(file).matchAll(/\]\((https?:\/\/[^)]+)\)/g)].map((m) => m[1]);
  for (const url of links) {
    if (!url.startsWith(SITE_URL)) fail(`off-site link ${url}`);
    else if (!existsSync(fileOfRoute(url.slice(SITE_URL.length) || '/'))) fail(`not built: ${url}`);
  }
  return `${links.length} links`;
});

check('CNAME and robots.txt', ({fail}) => {
  const host = new URL(SITE_URL).host;
  const cname = existsSync(join(BUILD, 'CNAME')) ? read(join(BUILD, 'CNAME')).trim() : null;
  if (cname !== host) fail(`build/CNAME is ${JSON.stringify(cname)}, expected ${host}`);
  const robots = existsSync(join(BUILD, 'robots.txt')) ? read(join(BUILD, 'robots.txt')) : '';
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) fail('robots.txt Sitemap line is not on SITE_URL');
  return '';
});

/* ---------------------------------------------------------------- report -- */

const status = (r) => (r.fails.length ? 'FAIL' : r.warns.length ? 'WARN' : 'PASS');
const w = Math.max(...results.map((r) => r.name.length));
console.log(`\n${'Check'.padEnd(w)}  Result  Issues  Info`);
console.log(`${'-'.repeat(w)}  ------  ------  ${'-'.repeat(30)}`);
for (const r of results) {
  const issues = r.fails.length || r.warns.length;
  console.log(`${r.name.padEnd(w)}  ${status(r).padEnd(6)}  ${String(issues).padStart(6)}  ${r.info}`);
}

const LIMIT = 25;
for (const r of results.filter((x) => x.fails.length || x.warns.length)) {
  console.log(`\n${status(r)}: ${r.name}`);
  for (const m of r.fails.slice(0, LIMIT)) console.log(`  x ${m}`);
  for (const m of r.warns.slice(0, LIMIT)) console.log(`  ! ${m}`);
  const more = r.fails.length + r.warns.length - Math.min(r.fails.length, LIMIT) - Math.min(r.warns.length, LIMIT);
  if (more > 0) console.log(`  ... and ${more} more`);
}

const failed = results.filter((r) => r.fails.length).length;
console.log(`\n${results.length - failed}/${results.length} checks passed`);
process.exit(failed ? 1 : 0);
