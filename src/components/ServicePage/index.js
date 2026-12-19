/**
 * ServicePage: the shared frame for the /services/<slug> landing pages.
 *
 * Each page is an MDX file in src/pages/services/ shaped like this:
 *
 *   <ServicePage slug="…" title="…" faq={[{q, a}]} related={[{to, label}]}>
 *
 *   One intro paragraph. It becomes the lead under the h1.
 *
 *   ## Who it's for
 *   …
 *   ## Pricing
 *
 *   <PriceRow />
 *   …
 *   </ServicePage>
 *
 * Everything that is not page-specific prose comes from here and from
 * src/site.mjs: the price line and the two
 * standing promises as header facts, the FAQ as cards, related reading, the
 * CTA, and the Service, FAQPage and BreadcrumbList JSON-LD.
 *
 * The MDX children are split at every `##` heading and each group becomes a
 * kit <Section>, so a service page keeps the rhythm of the hand-written JS
 * pages instead of reading like a long-form Markdown page.
 *
 * The pages set `wrapperClassName: servicePage`, which makes the MDXPage
 * wrapper in src/theme/MDXPage render a bare <main> instead of the stock
 * container/row/col/article frame. This component therefore renders exactly
 * what a JS page renders inside its <main>, and never opens a <main> itself.
 */

import {Children, createContext, isValidElement, useContext} from 'react';
import Link from '@docusaurus/Link';
import {useMDXComponents} from '@mdx-js/react';
import {INDUSTRIES} from '@site/src/industries.mjs';
import {StandardsTable} from './Sources';
import MDXComponents from '@theme/MDXComponents';
import {
  Button,
  CallToAction,
  Card,
  Grid,
  List,
  PageHeader,
  Section,
  StructuredData,
} from '@site/src/components/site';
import {
  EMAIL,
  ORG_ID,
  PRICES,
  SERVICES,
  SITE_URL,
  eur,
  formatPrice,
} from '@site/src/site.mjs';
import styles from './styles.module.css';

/* ---------------------------------------------------------------- prices -- */

const LINE_ART = ['composition', 'typewriter', 'alphabet', 'atlas', 'flight', 'typewriter', 'dialogue', 'numbers'];

const HOUR = {unitCode: 'HUR', unitText: 'hour'};
const DAY = {unitCode: 'DAY', unitText: 'day'};
const MONTH = {unitCode: 'MON', unitText: 'month'};
const WORD = {unitText: 'word'};

const {
  migration,
  ticketMining,
  aiReady,
  localization,
  docsEngineering,
  accessibility,
  releaseOps,
  aiEvaluation,
} = PRICES;

const lastTier = migration.tiers[migration.tiers.length - 1];

const MIGRATION_ROWS = [
  ...migration.tiers.map((tier) => ({
    label: `Up to ${tier.maxPages} pages`,
    usd: tier.usd,
    from: true,
    maxPages: tier.maxPages,
  })),
  {label: `Above ${lastTier.maxPages} pages`, text: 'Custom quote'},
];

const ENGINEERING_ROWS = [
  {label: 'Hourly', usd: docsEngineering.hourlyUsd, unit: HOUR},
  {label: 'Daily', usd: docsEngineering.dailyUsd, unit: DAY},
];

/**
 * What each page's <PriceRow /> shows and what its Service node offers. Built
 * from PRICES only, so a price change in src/site.mjs reaches the visible row
 * and the JSON-LD in one edit.
 */
const PRICE_ROWS = {
  'documentation-migration': MIGRATION_ROWS,
  'confluence-to-docusaurus': MIGRATION_ROWS,
  'zendesk-to-docusaurus': MIGRATION_ROWS,
  'support-ticket-knowledge-base': [
    {
      label: `Per ${ticketMining.perTickets} tickets`,
      usd: ticketMining.usd,
      from: true,
      per: {value: ticketMining.perTickets, unitText: 'tickets'},
    },
  ],
  'ai-ready-documentation': [
    {label: 'Audit', usd: aiReady.auditUsd},
    {label: 'Implementation', usd: aiReady.implementationFromUsd, from: true},
  ],
  'localization-lqa': [
    {label: 'MT post-editing', usd: localization.perWordUsd, unit: WORD},
    {label: 'Linguistic QA', usd: localization.lqaHourlyUsd, unit: HOUR},
  ],
  'docusaurus-development': ENGINEERING_ROWS,
  'docs-accessibility-audit': [
    {label: 'WCAG 2.2 AA audit', usd: accessibility.auditFromUsd, from: true},
    ...ENGINEERING_ROWS.map((row) => ({
      ...row,
      label: `Remediation, ${row.label.toLowerCase()}`,
    })),
  ],
  'release-notes': [
    {
      label: 'Monthly retainer',
      usd: releaseOps.retainerMonthlyFromUsd,
      from: true,
      unit: MONTH,
    },
  ],
  'multilingual-ai-evaluation': [
    {label: 'Rating, evaluation, red-teaming', usd: aiEvaluation.hourlyUsd, unit: HOUR},
  ],
};

// Hourly and per-word amounts keep their cents in euros; see eur().
const isRate = (row) => row.unit === HOUR || row.unit === WORD;

function usdText(row) {
  const unit = row.unit ? ` / ${row.unit.unitText}` : '';
  return `${row.from ? 'From ' : ''}${formatPrice(row.usd)}${unit}`;
}

function eurText(row) {
  return `about ${formatPrice(eur(row.usd, {rate: isRate(row)}), 'EUR')}`;
}

const SlugContext = createContext(null);

export function IndustryStandards() {
  const slug = useContext(SlugContext);
  return <StandardsTable industry={INDUSTRIES.find((item) => item.slug === slug)} />;
}

/**
 * The price block for the current page. Place it in the MDX under
 * `## Pricing`; it reads the slug from the surrounding <ServicePage>.
 */
export function PriceRow() {
  const rows = PRICE_ROWS[useContext(SlugContext)];
  if (!rows) return null;
  return (
    <dl className={styles.priceRow}>
      {rows.map((row) => (
        <div key={row.label} className={styles.priceItem}>
          <dt className={styles.priceLabel}>{row.label}</dt>
          <dd className={styles.priceValue}>{row.text ?? usdText(row)}</dd>
          {row.usd !== undefined && (
            <dd className={styles.priceEur}>{eurText(row)}</dd>
          )}
        </div>
      ))}
    </dl>
  );
}

/* ---------------------------------------------------------------- schema -- */

function priceSpecification(row) {
  return {
    '@type': row.unit || row.per ? 'UnitPriceSpecification' : 'PriceSpecification',
    [row.from ? 'minPrice' : 'price']: row.usd,
    priceCurrency: 'USD',
    ...(row.unit || {}),
    ...(row.per
      ? {
          referenceQuantity: {
            '@type': 'QuantitativeValue',
            value: row.per.value,
            unitText: row.per.unitText,
          },
        }
      : {}),
    ...(row.maxPages
      ? {
          eligibleQuantity: {
            '@type': 'QuantitativeValue',
            maxValue: row.maxPages,
            unitText: 'pages',
          },
        }
      : {}),
  };
}

function buildSchema({service, title, url, faq}) {
  const offers = (PRICE_ROWS[service.slug] || [])
    .filter((row) => row.usd !== undefined)
    .map((row) => ({
      '@type': 'Offer',
      name: row.label,
      url,
      priceCurrency: 'USD',
      ...(row.from ? {} : {price: row.usd}),
      priceSpecification: priceSpecification(row),
    }));

  const graph = [
    {
      '@type': 'Service',
      '@id': `${url}#service`,
      name: title,
      serviceType: service.name,
      category: service.lineName,
      description: service.short,
      url,
      provider: {'@id': ORG_ID},
      areaServed: service.areaServed || 'United States',
      ...(offers.length > 0 && {offers}),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/`},
        {'@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services`},
        {'@type': 'ListItem', position: 3, name: title, item: url},
      ],
    },
  ];

  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      url,
      mainEntity: faq.map(({q, a}) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: {'@type': 'Answer', text: a},
      })),
    });
  }

  return {'@context': 'https://schema.org', '@graph': graph};
}

/* ------------------------------------------------------------ mdx split -- */

function textOf(node) {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  return isValidElement(node) ? textOf(node.props.children) : '';
}

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * Splits the MDX children into the lead (everything before the first `##`)
 * and one group per `##` heading. MDX renders `##` through the provider's h2
 * component, not a plain 'h2' string, so both are matched.
 */
function splitAtHeadings(children, h2Types) {
  const intro = [];
  const sections = [];
  Children.toArray(children).forEach((node) => {
    if (typeof node === 'string' && !node.trim()) return;
    if (isValidElement(node) && h2Types.includes(node.type)) {
      const {id, children: heading} = node.props;
      sections.push({id: id || slugify(textOf(heading)), title: heading, nodes: []});
    } else if (sections.length) {
      sections[sections.length - 1].nodes.push(node);
    } else {
      intro.push(node);
    }
  });
  return {intro, sections};
}

/* ------------------------------------------------------------------ page -- */

export default function ServicePage({
  slug,
  title,
  lead,
  faq = [],
  related = [],
  ctaTitle = 'Where did you get stuck?',
  ctaLead,
  children,
}) {
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) {
    throw new Error(`ServicePage: no entry in SERVICES for slug "${slug}"`);
  }

  const provided = useMDXComponents();
  const {intro, sections} = splitAtHeadings(children, [
    'h2',
    MDXComponents.h2,
    provided.h2,
  ]);

  const pageTitle = title || service.name;
  const firstRate = PRICE_ROWS[slug]?.[0];
  const unit = firstRate?.per ? ` per ${firstRate.per.value} ${firstRate.per.unitText}` : '';
  const priceLabel = slug === 'ai-ready-documentation' ? 'Documentation audit for AI assistants' : service.name;
  const url = `${SITE_URL}/services/${slug}`;

  return (
    <SlugContext.Provider value={slug}>
      <StructuredData schema={buildSchema({service, title: pageTitle, url, faq})} />

      <PageHeader
        art={service.art || LINE_ART[service.line - 1]}
        title={pageTitle}
        lead={intro.length ? undefined : lead || service.short}>
        {intro.length > 0 && <div className={styles.lead}>{intro}</div>}
        <a href="#pricing" className={styles.cost}>
          {firstRate ? `${priceLabel} · ${usdText(firstRate)}${unit}` : service.priceLine} ↓
        </a>
      </PageHeader>

      {sections.map((section, i) => (
        <Section
          key={section.id}
          id={section.id}
          className={styles.chapter}
          title={section.title}
          ruled={i > 0}>
          <div className={styles.prose}>{section.nodes}</div>
        </Section>
      ))}

      {faq.length > 0 && (
        <Section id="faq" tone="paper" title="Before we start">
          <Grid cols={2}>
            {faq.map(({q, a}) => (
              <Card key={q} title={q}>
                {a}
              </Card>
            ))}
          </Grid>
        </Section>
      )}

      {related.length > 0 && (
        <Section id="related-reading" title="Keep reading">
          <List
            items={related.map(({to, label}) => (
              <Link to={to}>{label}</Link>
            ))}
          />
        </Section>
      )}

      <CallToAction
        title={ctaTitle}
        lead={
          ctaLead ||
          'Email us the page that brought you here. Tell us what your reader was trying to do. We’ll take a look and write back within one business day.'
        }>
        <Button to="/contact">Start a project</Button>
        <Button href={`mailto:${EMAIL}`} variant="secondary">
          Email us
        </Button>
      </CallToAction>
    </SlugContext.Provider>
  );
}
