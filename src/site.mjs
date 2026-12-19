/**
 * Single source of truth for the business facts the site repeats: origin,
 * contact, positioning, prices and the service catalog.
 *
 * Plain ESM with no imports and no JSX, so the same file loads in three places:
 *   - docusaurus.config.js   import {...} from './src/site.mjs'
 *   - React pages/components import {...} from '@site/src/site.mjs'
 *   - Node scripts           import {...} from '../src/site.mjs'
 *
 * To move the site to another domain, change SITE_URL here, static/CNAME and
 * the absolute URLs in blog/authors.yml.
 */

import {INDUSTRIES} from './industries.mjs';

export const SITE_URL = 'https://voix.md';
export const SITE_NAME = 'voix';
export const EMAIL = 'mariag@voix.md';
// Byline for guides, the handbook and metadata. Always the studio itself;
// kept as a separate export for compatibility.
export const AUTHOR = 'voix';
export const CITY = 'Chișinău';
export const COUNTRY = 'Moldova';
export const COUNTRY_CODE = 'MD';

export const POSITIONING =
  'We write and translate technical documentation from our studio in Chișinău, Moldova.';

export const OG_IMAGE_PATH = '/img/og-default.png';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/**
 * The organization as a JSON-LD reference, for author and publisher fields
 * (BlogPosting, TechArticle, page schema). The full node lives in the
 * site-wide @graph in docusaurus.config.js.
 */
export const ORGANIZATION_REF = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
};

/**
 * Structured USD prices. Numbers only; display strings are built from these so
 * a price change is one edit.
 */
export const PRICES = {
  migration: {
    tiers: [
      {maxPages: 150, usd: 4500},
      {maxPages: 500, usd: 9500},
    ],
    aboveLastTier: 'custom',
  },
  ticketMining: {usd: 1800, perTickets: 500},
  aiReady: {auditUsd: 2500, implementationFromUsd: 6000},
  localization: {perWordUsd: 0.05, lqaHourlyUsd: 45},
  docsEngineering: {hourlyUsd: 75, dailyUsd: 560},
  accessibility: {auditFromUsd: 1900},
  releaseOps: {retainerMonthlyFromUsd: 900},
  aiEvaluation: {hourlyUsd: 35},
};

export const EUR_PER_USD = 0.92;

/**
 * USD -> EUR for secondary display. The converted amount is rounded to the
 * nearest 50 when it is above 1,000 and to the nearest 10 otherwise. Hourly
 * and per-word rates keep two decimals: pass {rate: true}.
 *
 *   eur(4500) -> 4150    eur(900) -> 830    eur(75, {rate: true}) -> 69
 */
export function eur(usd, {rate = false} = {}) {
  const value = usd * EUR_PER_USD;
  if (rate) return Math.round(value * 100) / 100;
  if (value > 1000) return Math.round(value / 50) * 50;
  return Math.round(value / 10) * 10;
}

/** "$4,500", "$0.05", "€4,150", "€41.40". */
export function formatPrice(amount, currency = 'USD') {
  const symbol = currency === 'EUR' ? '€' : '$';
  const decimals = Number.isInteger(amount) ? 0 : 2;
  return (
    symbol +
    amount.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    })
  );
}

const usd = (n) => formatPrice(n, 'USD');
const [tierS, tierM] = PRICES.migration.tiers;

const MIGRATION_PRICE = `From ${usd(tierS.usd)} (up to ${tierS.maxPages} pages), ${usd(tierM.usd)} (up to ${tierM.maxPages} pages), custom above`;

/**
 * The service lines. `primarySlug` is the page an Offer links to.
 * Only lines with a published rate supply a price specification.
 */
export const SERVICE_LINES = [
  {
    line: 1,
    name: 'Moving your docs into Git',
    slugs: ['documentation-migration', 'confluence-to-docusaurus', 'zendesk-to-docusaurus'],
    primarySlug: 'documentation-migration',
    priceLine: MIGRATION_PRICE,
    offer: {kind: 'from', minPrice: tierS.usd},
  },
  {
    line: 2,
    name: 'Help articles from support tickets',
    slugs: ['support-ticket-knowledge-base'],
    primarySlug: 'support-ticket-knowledge-base',
    priceLine: `From ${usd(PRICES.ticketMining.usd)} per ${PRICES.ticketMining.perTickets} tickets`,
    offer: {kind: 'from', minPrice: PRICES.ticketMining.usd},
  },
  {
    line: 3,
    name: 'Docs for AI assistants',
    slugs: ['ai-ready-documentation'],
    primarySlug: 'ai-ready-documentation',
    priceLine: `${usd(PRICES.aiReady.auditUsd)} audit. Implementation from ${usd(PRICES.aiReady.implementationFromUsd)}`,
    offer: {kind: 'from', minPrice: PRICES.aiReady.auditUsd},
  },
  {
    line: 4,
    name: 'Translation and language review',
    slugs: ['localization-lqa'],
    primarySlug: 'localization-lqa',
    priceLine: `${usd(PRICES.localization.perWordUsd)} per word. Language review at ${usd(PRICES.localization.lqaHourlyUsd)}/hour`,
    offer: {kind: 'rate', price: PRICES.localization.perWordUsd, unitText: 'word'},
  },
  {
    line: 5,
    name: 'Site development and accessibility',
    slugs: ['docusaurus-development', 'docs-accessibility-audit'],
    primarySlug: 'docusaurus-development',
    priceLine: `${usd(PRICES.docsEngineering.hourlyUsd)}/hour or ${usd(PRICES.docsEngineering.dailyUsd)}/day. Accessibility audit from ${usd(PRICES.accessibility.auditFromUsd)}`,
    offer: {kind: 'rate', price: PRICES.docsEngineering.hourlyUsd, unitCode: 'HUR', unitText: 'hour'},
  },
  {
    line: 6,
    name: 'Release notes',
    slugs: ['release-notes'],
    primarySlug: 'release-notes',
    priceLine: `Retainer from ${usd(PRICES.releaseOps.retainerMonthlyFromUsd)}/month`,
    offer: {kind: 'from', minPrice: PRICES.releaseOps.retainerMonthlyFromUsd, unitText: 'month'},
  },
  {
    line: 7,
    name: 'Multilingual AI evaluation',
    slugs: ['multilingual-ai-evaluation'],
    primarySlug: 'multilingual-ai-evaluation',
    priceLine: `${usd(PRICES.aiEvaluation.hourlyUsd)}/hour`,
    offer: {kind: 'rate', price: PRICES.aiEvaluation.hourlyUsd, unitCode: 'HUR', unitText: 'hour'},
  },
  {
    line: 8,
    name: 'DORA policies and procedures',
    slugs: ['dora-documentation'],
    primarySlug: 'dora-documentation',
    priceLine: 'Fixed quote by project',
  },
  ...INDUSTRIES.map(({line, name, slug, short}) => ({
    line, name, short,
    industry: true,
    slugs: [slug],
    primarySlug: slug,
    priceLine: 'Fixed quote by project',
  })),
];

const lineName = (n) => SERVICE_LINES.find((l) => l.line === n).name;

/** Service pages, served at /services/<slug>. */
export const SERVICES = [
  {
    slug: 'documentation-migration',
    name: 'Documentation migration',
    line: 1,
    lineName: lineName(1),
    short: 'Move product docs off a proprietary platform into Markdown in Git, with every old URL redirected.',
    priceLine: MIGRATION_PRICE,
  },
  {
    slug: 'confluence-to-docusaurus',
    name: 'Confluence to Docusaurus migration',
    line: 1,
    lineName: lineName(1),
    short: 'Convert Confluence spaces into a Docusaurus site in Git, with macros, attachments and links rebuilt.',
    priceLine: MIGRATION_PRICE,
  },
  {
    slug: 'zendesk-to-docusaurus',
    name: 'Zendesk to Docusaurus migration',
    line: 1,
    lineName: lineName(1),
    short: 'Move a Zendesk Guide help center to Docusaurus without losing article URLs or search rankings.',
    priceLine: MIGRATION_PRICE,
  },
  {
    slug: 'support-ticket-knowledge-base',
    name: 'Support tickets to knowledge base',
    line: 2,
    lineName: lineName(2),
    short: 'Mine resolved support tickets for the questions customers really ask and turn them into KB and FAQ articles.',
    priceLine: SERVICE_LINES[1].priceLine,
  },
  {
    slug: 'ai-ready-documentation',
    name: 'AI-ready documentation',
    line: 3,
    lineName: lineName(3),
    short: 'Restructure docs so support bots and AI search retrieve correct, current answers instead of guessing.',
    priceLine: SERVICE_LINES[2].priceLine,
  },
  {
    slug: 'localization-lqa',
    name: 'Translation and language review',
    line: 4,
    lineName: lineName(4),
    short: 'Translation and LQA for docs and UI in any language pair: Romanian and Russian in-house, others via vetted partners.',
    priceLine: SERVICE_LINES[3].priceLine,
  },
  {
    slug: 'docusaurus-development',
    name: 'Docusaurus development',
    line: 5,
    lineName: lineName(5),
    short: 'Build, extend and maintain Docusaurus docs sites: theming, search, versioning, CI and performance.',
    priceLine: `${usd(PRICES.docsEngineering.hourlyUsd)}/hour or ${usd(PRICES.docsEngineering.dailyUsd)}/day`,
  },
  {
    slug: 'docs-accessibility-audit',
    name: 'Docs accessibility audit',
    line: 5,
    lineName: lineName(5),
    short: 'Audit a documentation site against WCAG 2.2 AA and get a prioritized, developer-ready fix list.',
    priceLine: `WCAG 2.2 AA audit from ${usd(PRICES.accessibility.auditFromUsd)}`,
  },
  {
    slug: 'release-notes',
    name: 'Release notes',
    line: 6,
    lineName: lineName(6),
    short: 'Release notes and changelogs written and shipped every release, with a review gate before publishing.',
    priceLine: SERVICE_LINES[5].priceLine,
  },
  {
    slug: 'multilingual-ai-evaluation',
    name: 'Multilingual AI evaluation',
    line: 7,
    lineName: lineName(7),
    short: 'Human rating, evaluation and red-teaming of multilingual AI model output, billed by the hour.',
    priceLine: SERVICE_LINES[6].priceLine,
  },
  {
    slug: 'dora-documentation',
    name: 'DORA documentation for Luxembourg',
    line: 8,
    lineName: lineName(8),
    short: 'We write ICT risk policies, incident reporting procedures, register instructions and exit plans for Luxembourg financial teams, with links to EU and CSSF sources.',
    priceLine: SERVICE_LINES[7].priceLine,
    areaServed: 'Luxembourg',
  },
  ...INDUSTRIES.map(({line, slug, name, short, art}) => ({
    line, slug, name, short, art,
    lineName: name,
    priceLine: SERVICE_LINES.find((entry) => entry.line === line).priceLine,
    areaServed: 'Worldwide, remote',
  })),
];

/** Topics for knowsAbout and meta keywords. */
export const KNOWS_ABOUT = [
  ...SERVICE_LINES.map((l) => l.name),
  'Docusaurus',
  'Confluence migration',
  'Zendesk Guide migration',
  'Knowledge base design',
  'Retrieval-augmented generation content',
  'WCAG 2.2 accessibility',
  'Release notes',
  'AI model evaluation',
];
