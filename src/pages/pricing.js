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
  {id: 'are-the-prices-public', label: 'Straight answer'},
];

const HEADER_FACTS = [
  {
    label: 'List prices',
    text: 'Every service line has a published price in US dollars.',
  },
  {
    label: 'EUR',
    text: `EUR on request, at the USD price × ${EUR_PER_USD}.`,
  },
  {
    label: 'Quote',
    text: 'A fixed price in writing after a scoping call.',
  },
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
    term: 'What moves a quote',
    description:
      'Page or ticket count, the source platform and how clean its export is, the number of languages, and the deadline. They set the fixed price up front; nothing is added to it later without your written approval.',
  },
];

const SCOPE_GROUPS = [
  {
    index: '01',
    title: 'Scoping',
    items: [
      'A scoping call and a written scope',
      'A fixed price in USD, EUR on request',
      'A delivery date for each slice',
    ],
  },
  {
    index: '02',
    title: 'The work',
    items: [
      'All writing, conversion, translation or engineering in the scope',
      'Partner linguists for languages beyond Romanian and Russian',
      'The scripts and tooling we use to do the work',
    ],
  },
  {
    index: '03',
    title: 'Review',
    items: [
      'Delivery in slices, reviewed as pull requests',
      'Revisions within the agreed scope',
      'Link, redirect and build checks before launch',
    ],
  },
  {
    index: '04',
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

const ANSWER =
  'Yes. Every service line has a list price in US dollars on this page, because you should know whether a project fits your budget before you spend time on a call. The scoping call only decides where your project sits against that price.';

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
        eyebrow="Pricing"
        title="Published prices for every service line"
        lead="Every service line has a list price in US dollars, published here so you can tell whether a project fits before we talk. A scoping call turns the list price into a fixed quote, and there is no subscription and no per-seat charge."
        facts={HEADER_FACTS}
      />

      <PageRail sections={RAIL} />

        <Section
          id="what-it-costs"
          eyebrow="Project prices"
          title="What it costs"
          lead="The three offers priced per project. Hourly, daily, per-word and retainer rates for the other service lines are in the next section.">
          <div className={styles.tiers}>
            <Card
              emphasis
              index="Service line 01"
              title="Docs-as-code migration">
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
              index="Service line 02"
              title="Support tickets → knowledge base"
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
              index="Service line 03"
              title="AI-ready documentation"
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
          eyebrow="Rates"
          title="Rates for every service line"
          lead="The work priced by the hour, the day, the word or the month, and what moves a project quote."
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
          eyebrow="Delivery scope"
          title="What the fee covers"
          lead="A fixed price buys a finished result, not a block of hours. The quote confirms the scope for each project; these are the parts every fee includes.">
          <Grid cols={2}>
            {SCOPE_GROUPS.map(({index, title, items}) => (
              <Card key={index} index={index} title={title}>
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
          eyebrow="Commercial terms"
          title="Payment and terms"
          lead="Every project runs under a written quote that fixes scope, price and delivery dates before work starts. This is the short version of what it says about money."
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
          eyebrow="Straight answer"
          title="Are the prices really public?"
          lead={ANSWER}>
          <div className={styles.split}>
            <div className={`${styles.prose} ${styles.flush}`}>
              <p>
                A studio that publishes no prices makes you book a call just to
                learn whether it is in range. Publishing them saves both sides
                that call, and it means the number you see here is the number
                the quote starts from.
              </p>
              <p>
                The quote that follows the scoping call is fixed. It starts from
                the list price and goes above it only for things you can see
                written in the scope, such as pages that need rewriting rather
                than converting, or extra languages. Once you accept it, it does
                not move unless you approve a change in writing.
              </p>
              <p>
                If you would rather see the shape of the work before asking for
                a number, the <Link to="/services">services page</Link>{' '}
                describes what is delivered and the <Link to="/faq">FAQ</Link>{' '}
                answers the questions that usually come before a first email.
              </p>
            </div>

            <Card index="Send this" title="What to send to get a fixed quote">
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
        title="Send your docs, get a fixed price"
        lead="Tell us what you have and where it lives. We reply within 1 business day, and the scoping call ends with a written, fixed USD quote.">
        <Button to="/contact">Start with a scoping call</Button>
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
