import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {
  Button,
  ButtonRow,
  Card,
  DescriptionList,
  Grid,
  List,
  PageHeader,
  PageRail,
  Section,
  CallToAction,
  StructuredData,
} from '@site/src/components/site';
import styles from './pricing.module.css';

import {
  SITE_URL as SITE,
  EMAIL,
  SERVICES,
  PRICES,
  EUR_PER_USD,
  eur,
  formatPrice,
  ORG_ID,
} from '@site/src/site.mjs';

const PAGE = `${SITE}/pricing`;

const TITLE = `Pricing: docs-as-code migrations from ${formatPrice(PRICES.migration.tiers[0].usd)}`;

const DESCRIPTION = `Published USD prices: docs-as-code migrations from ${formatPrice(PRICES.migration.tiers[0].usd)}, ticket-to-KB from ${formatPrice(PRICES.ticketMining.usd)}, AI-ready audits ${formatPrice(PRICES.aiReady.auditUsd)}, localization ${formatPrice(PRICES.localization.perWordUsd)}/word, Docusaurus ${formatPrice(PRICES.docsEngineering.hourlyUsd)}/hr.`;

const RAIL = [
  {id: 'what-it-costs', label: 'What it costs'},
  {id: 'rates', label: 'Rates'},
  {id: 'what-the-fee-covers', label: 'What the fee covers'},
  {id: 'payment-and-terms', label: 'Payment and terms'},
  {id: 'are-the-prices-public', label: 'Quotes'},
];

const QUOTE_DRIVERS = [
  {
    term: 'Docusaurus development',
    description: `${formatPrice(PRICES.docsEngineering.hourlyUsd)} per hour or ${formatPrice(PRICES.docsEngineering.dailyUsd)} per day, for components, search, versioning, performance and fixes on the docs site.`,
  },
  {
    term: 'WCAG 2.2 AA audit',
    description: `From ${formatPrice(PRICES.accessibility.auditFromUsd)}, depending on the size of the site. You get a prioritized, developer-ready fix list; remediation is billed at the development rate.`,
  },
  {
    term: 'Release ops',
    description: `Retainer from ${formatPrice(PRICES.releaseOps.retainerMonthlyFromUsd)} per month: release notes, changelogs, versioned docs and screenshot or GIF refreshes for every release.`,
  },
  {
    term: 'Localization and LQA',
    description: `${formatPrice(PRICES.localization.perWordUsd)} per word for translation or MT post-editing, ${formatPrice(PRICES.localization.lqaHourlyUsd)} per hour for LQA. Any language pair; Romanian and Russian in-house, others via vetted partner linguists.`,
  },
  {
    term: 'Multilingual AI data',
    description: `${formatPrice(PRICES.aiEvaluation.hourlyUsd)} per hour for rating, evaluation and red-teaming of model output, in any language.`,
  },
  {
    term: 'Technical manuals',
    description: (
      <>
        We quote a fixed fee for <Link to="/services/aviation-documentation">aircraft work cards</Link>,{' '}
        <Link to="/services/engineering-documentation">machinery manuals</Link> and{' '}
        <Link to="/services/medical-device-documentation">medical device instructions</Link>.
        We count the product variants, source revisions and review rounds, then agree which standards and editions to use.
      </>
    ),
  },
  {
    term: 'DORA documentation',
    description: (
      <>
        We quote a fixed fee for the <Link to="/services/dora-documentation#services-and-sources">policies and procedures you choose</Link>. Tell us which drafts exist, how many providers or entities they cover and who needs to review them.
      </>
    ),
  },
  {
    term: 'What moves a quote',
    description:
      'Page or ticket count, the source platform and how clean its export is, the number of languages, and the deadline. They set the fixed price up front; nothing is added to it later without your written approval.',
  },
];

const SCOPE_GROUPS = [
  {
    title: 'Scoping',
    items: [
      'A scoping call and a written scope',
      'A fixed price in USD, EUR on request',
      'A delivery date for each slice',
    ],
  },
  {
    title: 'The work',
    items: [
      'All writing, conversion, translation or engineering in the scope',
      'Partner linguists for languages beyond Romanian and Russian',
      'The scripts and tooling we use to do the work',
    ],
  },
  {
    title: 'Review',
    items: [
      'Delivery in slices, reviewed as pull requests',
      'Revisions within the agreed scope',
      'Link, redirect and build checks before launch',
    ],
  },
  {
    title: 'Handover',
    items: [
      'The repository, the content and the redirect map',
      'A README for building and publishing',
      'A 30-day fix window after delivery',
    ],
  },
];

const TERMS = [
  {
    term: 'Fixed-price projects',
    description:
      'Invoiced in slices, as each part of the agreed scope is delivered and reviewed.',
  },
  {
    term: 'Hourly, daily and retainers',
    description:
      'Invoiced monthly. Hours and days are logged against the written scope they belong to.',
  },
  {
    term: 'Fix window',
    description:
      'Defects in what we delivered are fixed at no charge during the 30-day fix window after delivery.',
  },
  {
    term: 'Response time',
    description:
      'We reply to email within 1 business day, before the project starts and while it runs.',
  },
  {
    term: 'Currency',
    description: `Prices are quoted in USD. EUR is available on request at the USD price × ${EUR_PER_USD}, and the currency in the quote is the currency on the invoice.`,
  },
  {
    term: 'Taxes and changes',
    description:
      'All prices exclude taxes. Anything outside the agreed scope needs written approval before it is built, so the price never moves quietly.',
  },
];

const FIRST_EMAIL = [
  'A link to your current docs or help center, or an export if it sits behind a login',
  'A rough page count, or a ticket count for knowledge-base work',
  'The source platform: Zendesk, Confluence, Word, Google Docs or something else',
  'The target platform, if you have one in mind: Docusaurus, MkDocs/Zensical or GitBook',
  'The languages you publish in today and the ones you want to add',
  'Any deadline the project has to meet',
];

/* ---------------------------------------------------------------- schema -- */

const serviceName = (slug) => SERVICES.find((s) => s.slug === slug).name;

/**
 * One Offer per published price, built from PRICES so the markup and the
 * visible numbers cannot drift apart. `from` prices use minPrice.
 */
function offer({name, slug, anchor, spec}) {
  return {
    '@type': 'Offer',
    name,
    url: `${PAGE}#${anchor}`,
    priceCurrency: 'USD',
    priceSpecification: {priceCurrency: 'USD', ...spec},
    availability: 'https://schema.org/InStock',
    seller: {'@id': ORG_ID},
    itemOffered: {
      '@type': 'Service',
      name: serviceName(slug),
      url: `${SITE}/services/${slug}`,
      provider: {'@id': ORG_ID},
    },
  };
}

const OFFERS = [
  ...PRICES.migration.tiers.map((tier) =>
    offer({
      name: `Docs-as-code migration, up to ${tier.maxPages} pages`,
      slug: 'documentation-migration',
      anchor: 'what-it-costs',
      spec: {'@type': 'PriceSpecification', minPrice: tier.usd},
    }),
  ),
  offer({
    name: `Support tickets to knowledge base, per ${PRICES.ticketMining.perTickets} tickets`,
    slug: 'support-ticket-knowledge-base',
    anchor: 'what-it-costs',
    spec: {
      '@type': 'UnitPriceSpecification',
      minPrice: PRICES.ticketMining.usd,
      referenceQuantity: {
        '@type': 'QuantitativeValue',
        value: PRICES.ticketMining.perTickets,
        unitText: 'tickets',
      },
    },
  }),
  offer({
    name: 'AI-ready documentation audit',
    slug: 'ai-ready-documentation',
    anchor: 'what-it-costs',
    spec: {'@type': 'PriceSpecification', price: PRICES.aiReady.auditUsd},
  }),
  offer({
    name: 'AI-ready documentation implementation',
    slug: 'ai-ready-documentation',
    anchor: 'what-it-costs',
    spec: {'@type': 'PriceSpecification', minPrice: PRICES.aiReady.implementationFromUsd},
  }),
  offer({
    name: 'Docusaurus development, hourly',
    slug: 'docusaurus-development',
    anchor: 'rates',
    spec: {
      '@type': 'UnitPriceSpecification',
      price: PRICES.docsEngineering.hourlyUsd,
      unitCode: 'HUR',
      unitText: 'hour',
    },
  }),
  offer({
    name: 'Docusaurus development, daily',
    slug: 'docusaurus-development',
    anchor: 'rates',
    spec: {
      '@type': 'UnitPriceSpecification',
      price: PRICES.docsEngineering.dailyUsd,
      unitCode: 'DAY',
      unitText: 'day',
    },
  }),
  offer({
    name: 'WCAG 2.2 AA docs accessibility audit',
    slug: 'docs-accessibility-audit',
    anchor: 'rates',
    spec: {'@type': 'PriceSpecification', minPrice: PRICES.accessibility.auditFromUsd},
  }),
  offer({
    name: 'Release ops retainer',
    slug: 'release-notes',
    anchor: 'rates',
    spec: {
      '@type': 'UnitPriceSpecification',
      minPrice: PRICES.releaseOps.retainerMonthlyFromUsd,
      unitCode: 'MON',
      unitText: 'month',
    },
  }),
  offer({
    name: 'Translation and MT post-editing, per word',
    slug: 'localization-lqa',
    anchor: 'rates',
    spec: {
      '@type': 'UnitPriceSpecification',
      price: PRICES.localization.perWordUsd,
      unitText: 'word',
    },
  }),
  offer({
    name: 'Language quality assurance (LQA), hourly',
    slug: 'localization-lqa',
    anchor: 'rates',
    spec: {
      '@type': 'UnitPriceSpecification',
      price: PRICES.localization.lqaHourlyUsd,
      unitCode: 'HUR',
      unitText: 'hour',
    },
  }),
  offer({
    name: 'Multilingual AI rating, evaluation and red-teaming, hourly',
    slug: 'multilingual-ai-evaluation',
    anchor: 'rates',
    spec: {
      '@type': 'UnitPriceSpecification',
      price: PRICES.aiEvaluation.hourlyUsd,
      unitCode: 'HUR',
      unitText: 'hour',
    },
  }),
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${PAGE}#webpage`,
      url: PAGE,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: {'@id': `${SITE}/#website`},
      about: {'@id': ORG_ID},
      mainEntity: {'@id': `${PAGE}#price-list`},
      inLanguage: 'en-US',
    },
    {
      '@type': 'OfferCatalog',
      '@id': `${PAGE}#price-list`,
      name: 'voix price list (USD)',
      url: PAGE,
      numberOfItems: OFFERS.length,
      itemListElement: OFFERS,
    },
    // No FAQPage node here: /faq is the single FAQPage on the site, so this
    // page keeps the visible question and answer without a second claim to it.
  ],
};

export default function PricingPage() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />

      {/* <main> opens before the h1 and closes after the CTA: Docusaurus's
          skip link targets main:first-of-type, so anything above it is
          unreachable by that link. */}
      <main>
      <PageHeader
        art="numbers"
        title="What it costs"
        lead="We publish our prices here so you can work out whether you have the budget for a job before you write to us. We quote in US dollars, or in euros if you prefer."
      />

      <PageRail sections={RAIL} />

        <Section
          id="what-it-costs"
          title="Fixed-price projects"
          lead="For a migration, we count the pages you want to keep. If you have 160 pages and decide to retire 20 of them, we quote for 140. The euro figures below are estimates.">
          <div className={styles.tiers}>
            <Card
              emphasis
              title="Moving your docs into Git">
              <p className={styles.price}>
                From {formatPrice(PRICES.migration.tiers[0].usd)}
              </p>
              <p className={styles.tierText}>
                {formatPrice(PRICES.migration.tiers[0].usd)} for up to{' '}
                {PRICES.migration.tiers[0].maxPages} pages,{' '}
                {formatPrice(PRICES.migration.tiers[1].usd)} for up to{' '}
                {PRICES.migration.tiers[1].maxPages} pages, and larger sets
                priced individually after the scoping call. Off Zendesk,
                Confluence, Word or Google Docs into Docusaurus, MkDocs/Zensical
                or GitBook, with every old URL redirected.
              </p>
              <ButtonRow className={styles.tierAction}>
                <Button variant="quiet" to="/services/documentation-migration">
                  See the migration scope
                </Button>
              </ButtonRow>
            </Card>

            <Card
              title="Help articles from support tickets"
              to="/services/support-ticket-knowledge-base"
              quiet>
              <p className={styles.price}>
                From {formatPrice(PRICES.ticketMining.usd)}
              </p>
              <p className={styles.tierText}>
                Per {PRICES.ticketMining.perTickets} resolved Zendesk or Zoho
                Desk tickets, grouped by the question behind them and written up
                as KB and FAQ articles.
              </p>
            </Card>

            <Card
              title="Docs for AI assistants"
              to="/services/ai-ready-documentation"
              quiet>
              <p className={styles.price}>
                {formatPrice(PRICES.aiReady.auditUsd)} audit
              </p>
              <p className={styles.tierText}>
                Implementation from{' '}
                {formatPrice(PRICES.aiReady.implementationFromUsd)}. The audit
                finds the content problems behind your support bot&rsquo;s wrong
                answers; implementation fixes them.
              </p>
            </Card>
          </div>

          <p className={styles.note}>
            Prices are in US dollars and exclude taxes. EUR prices are available
            on request, converted at {EUR_PER_USD} euro per dollar and rounded:
            a {formatPrice(PRICES.migration.tiers[0].usd)} migration is{' '}
            {formatPrice(eur(PRICES.migration.tiers[0].usd), 'EUR')}. The
            currency agreed in the quote is the currency on the invoice.
          </p>
        </Section>

        <Section
          id="rates"
          title="Rates and project quotes"
          lead="Some work is easy to count in hours or words. For a policy, we’d like to know how many teams need to agree on what it says."
          tone="paper"
          narrow>
          <DescriptionList rows={QUOTE_DRIVERS} />
          <div className={styles.prose}>
            <p>
              Every service line has its own page with the scope and the
              deliverables, and the{' '}
              <Link to="/services">services overview</Link> links to all of
              them. If your case does not fit a row, the{' '}
              <Link to="/faq">FAQ</Link> covers the edge cases that come up
              most.
            </p>
          </div>
        </Section>

        <Section
          id="what-the-fee-covers"
          title="What the fee covers"
          lead="Your quote includes the work we agree to, from the first read to the checks after launch.">
          <Grid cols={2}>
            {SCOPE_GROUPS.map(({title, items}) => (
              <Card key={title} title={title}>
                <List items={items} />
              </Card>
            ))}
          </Grid>
          <div className={styles.prose}>
            <p>
              Each service line is described on the{' '}
              <Link to="/services">services page</Link>, including what we do
              not take on. Anything not written into the quote is out of scope
              until you approve it in writing, which is what keeps a fixed
              price fixed.
            </p>
          </div>
        </Section>

        <Section
          id="payment-and-terms"
          title="Payment and terms"
          lead="Before we start, we write down the price, the dates, what we’ll deliver and what would cost extra."
          tone="sunk"
          narrow>
          <DescriptionList rows={TERMS} />
          <div className={styles.prose}>
            <p>
              This is a summary, not the agreement, and it adds nothing to it.
              Late payment, the limits on liability and the governing law are
              set out in full in the terms of service. How your material is
              handled while the work runs, who can see it and what happens when
              you ask for it back, is covered separately in the confidentiality
              policy.
            </p>
          </div>
          <ButtonRow className={styles.actions}>
            <Button variant="secondary" to="/terms">
              Read the terms of service
            </Button>
            <Button variant="quiet" to="/confidentiality">
              Confidentiality policy
            </Button>
          </ButtonRow>
        </Section>

        <Section
          id="are-the-prices-public"
          title="How we reach a quote"
          lead="Two guides might have the same page count. One exports as plain text. The other has a custom calculator on every page.">
          <div className={styles.split}>
            <div className={`${styles.prose} ${styles.flush}`}>
              <p>
                We open a few pages with you and check what can come across
                intact. Your quote starts with a list price. If we need to
                rebuild those calculators or rewrite the examples, you’ll see
                that work priced separately.
              </p>
              <p>
                Once you accept, the price stays fixed unless you approve a
                change in writing. You can check <Link to="/services">what’s
                included</Link> or read <Link to="/faq">common questions</Link>.
              </p>
            </div>

            <Card title="What to send">
              <List items={FIRST_EMAIL} />
              <ButtonRow className={styles.tierAction}>
                <Button variant="primary" href={`mailto:${EMAIL}`}>
                  Email {EMAIL}
                </Button>
              </ButtonRow>
            </Card>
          </div>
        </Section>

      <CallToAction
        id="contact"
        title="How many pages?"
        lead="A rough count is fine. Send a link with it and we’ll write back within one business day to arrange a call.">
        <Button to="/contact">Write to us</Button>
        <Button variant="secondary" to="/services">
          See all services
        </Button>
        <Button variant="quiet" to="/faq">
          Read the FAQ
        </Button>
      </CallToAction>
      </main>
    </Layout>
  );
}
