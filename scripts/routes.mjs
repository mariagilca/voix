/**
 * The route map: which URLs the site publishes, which ones it retired, and how
 * the sitemap ranks them. Shared by docusaurus.config.js (sitemap filter and
 * priorities), scripts/postbuild.mjs (redirect stubs, llms.txt) and
 * scripts/verify.mjs (expected sitemap), so the three cannot disagree.
 *
 * Paths are slashless (trailingSlash: false); the homepage is '/'.
 */

import {SERVICES} from '../src/site.mjs';

/** Hand-written pages under src/pages, plus the blog and handbook roots. */
export const FIXED_PAGES = [
  {path: '/', label: 'Home', group: 'main'},
  {path: '/services', label: 'Services', group: 'main'},
  {path: '/pricing', label: 'Pricing', group: 'main'},
  {path: '/process', label: 'Process', group: 'main'},
  {path: '/faq', label: 'FAQ', group: 'main'},
  {path: '/case-studies', label: 'Case studies', group: 'main'},
  {path: '/about', label: 'About', group: 'main'},
  {path: '/contact', label: 'Contact', group: 'main'},
  {path: '/blog', label: 'Guides', group: 'main'},
  {path: '/terms', label: 'Terms of service', group: 'legal'},
  {path: '/imprint', label: 'Imprint', group: 'legal'},
  {path: '/confidentiality', label: 'Confidentiality policy', group: 'legal'},
  {path: '/privacy', label: 'Privacy and cookie notice', group: 'legal'},
];

export const SERVICE_PATHS = SERVICES.map((s) => `/services/${s.slug}`);

/** Blog routes that are listings or archives, never posts. */
export const BLOG_RESERVED_SEGMENTS = ['tags', 'authors', 'archive', 'page'];

/**
 * Retired routes and where they now point. Each one gets a redirect stub at
 * both /route.html and /route/index.html, so the old trailing-slash URLs and
 * the slashless form both land somewhere useful. The 404 page
 * (src/theme/NotFound) embeds the same map as a fallback.
 *
 * Live routes never get stubs: an old trailing-slash URL of a live page falls
 * through to 404.html, whose inline script replaces it with the slashless URL.
 * /blog/tags is not retired: Docusaurus builds it while any post has tags. It
 * stays out of the sitemap via BLOG_RESERVED_SEGMENTS.
 */
export const REMOVED_ROUTES = {
  // Portfolio-era posts
  '/blog/voice-first-portfolios': '/blog',
  '/blog/no-license-portfolio-stack': '/blog',
  '/blog/case-study-beats': '/blog',
  '/blog/maintenance-that-works': '/blog',
  '/blog/acting-portfolio-gets-you-cast': '/blog',
  // Portfolio-era tag pages (permalinks from the old blog/tags.yml)
  '/blog/tags/process-notes': '/blog',
  '/blog/tags/pricing-notes': '/blog',
  '/blog/tags/portfolio': '/blog',
  '/blog/tags/maintenance': '/blog',
  '/blog/tags/voice': '/blog',
  '/blog/tags/acting': '/blog',
  // Former author pages; guides are credited to the studio, with no author page
  '/blog/authors/voix': '/about',
  '/blog/authors/voix/page/2': '/about',
  '/blog/authors/maria': '/about',
};

const FIXED_SET = new Set(FIXED_PAGES.map((p) => p.path));
const SERVICE_SET = new Set(SERVICE_PATHS);
const REMOVED_SET = new Set(Object.keys(REMOVED_ROUTES));

/** True for a slashless path that belongs in the sitemap. */
export function isSitemapPath(path) {
  if (FIXED_SET.has(path) || SERVICE_SET.has(path)) return true;
  if (REMOVED_SET.has(path)) return false;
  if (path === '/docs' || path.startsWith('/docs/')) return true;
  const post = path.match(/^\/blog\/([^/]+)$/);
  if (post && !BLOG_RESERVED_SEGMENTS.includes(post[1])) return true;
  // Posts without a slug keep Docusaurus's dated path.
  if (/^\/blog\/\d{4}\/\d{2}\/\d{2}\/[^/]+$/.test(path)) return true;
  return false;
}

const LEGAL = new Set(FIXED_PAGES.filter((p) => p.group === 'legal').map((p) => p.path));

/** Sitemap priority and changefreq for a slashless path. */
export function sitemapRank(path) {
  if (path === '/') return {priority: 1.0, changefreq: 'weekly'};
  if (path === '/services' || path === '/pricing' || SERVICE_SET.has(path)) {
    return {priority: 0.9, changefreq: 'monthly'};
  }
  if (['/process', '/faq', '/case-studies'].includes(path)) {
    return {priority: 0.8, changefreq: 'monthly'};
  }
  if (path === '/blog') return {priority: 0.8, changefreq: 'weekly'};
  if (path === '/about' || path === '/contact' || path === '/docs') {
    return {priority: 0.7, changefreq: 'monthly'};
  }
  if (path.startsWith('/docs/') || path.startsWith('/blog/')) {
    return {priority: 0.6, changefreq: 'monthly'};
  }
  if (LEGAL.has(path)) return {priority: 0.2, changefreq: 'yearly'};
  return {priority: 0.5, changefreq: 'monthly'};
}
