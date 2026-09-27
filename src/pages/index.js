/**
 * The homepage.
 *
 * The argument, the diff, and routes into everything below. The hero is the
 * only bespoke layout on the site: copy on the left, an illustrative migration
 * diff on the right. Everything after it composes the kit.
 */

import Layout from '@theme/Layout';
import {
  Button,
  ButtonRow,
  CallToAction,
  Card,
  Container,
  DescriptionList,
  Eyebrow,
  Grid,
  List,
  MigrationDiff,
  PageRail,
  Section,
  StructuredData,
} from '@site/src/components/site';
import styles from './index.module.css';

import {
  SITE_URL,
  EMAIL,
  SERVICE_LINES,
  PRICES,
  formatPrice,
  ORG_ID,
} from '@site/src/site.mjs';

const TITLE = 'Docs-as-code migrations and AI-ready documentation';

const DESCRIPTION =
  'Docs-as-code migrations, support-ticket mining, AI-ready docs, localization and release ops. Senior work at EU rates, priced in USD.';

const RAIL = [
  {id: 'the-problem', label: 'the problem'},
  {id: 'services', label: 'services'},
  {id: 'what-you-own', label: 'what you own'},
  {id: 'how-it-works', label: 'how it works'},
  {id: 'common-questions', label: 'questions'},
  {id: 'contact', label: 'start'},
];

const LOCK_IN = [
  {
    term: 'A help center trapped in a platform',
    description:
      'Your articles live in Zendesk Guide or Confluence. You cannot review a change as a pull request, version the docs with the product, or leave without an export that arrives as markup instead of content.',
  },
  {
    term: 'Tickets answering the same questions',
    description:
      'Agents answer the same questions every week because the knowledge base never covered them. The answers already exist, scattered across resolved tickets nobody has time to read as a whole.',
  },
  {
    term: 'A support bot that makes things up',
    description:
      'Your AI assistant retrieves duplicated, outdated or badly split pages and answers with confidence anyway. Most of the fix is in the content it reads, not in the model.',
  },
  {
    term: 'Docs that fail accessibility checks',
    description:
      'A customer asks about WCAG 2.2 AA or ADA, and the docs site has contrast failures, keyboard traps, skipped headings and images with no alt text. Heavy pages make it slow on top of that.',
  },
  {
    term: 'Release notes and translations lagging',
    description:
      'The product ships faster than the changelog. Screenshots show an older UI, versioned docs fall behind, and translated pages trail the English ones by several releases.',
  },
];

const SERVICES = [
  {
    index: '01',
    title: SERVICE_LINES[0].name,
    to: `/services/${SERVICE_LINES[0].primarySlug}`,
    body: `We move help centers and wikis off Zendesk, Confluence, Word or Google Docs into Docusaurus, MkDocs/Zensical or GitBook, with every old URL redirected. ${SERVICE_LINES[0].priceLine}.`,
  },
  {
    index: '02',
    title: SERVICE_LINES[1].name,
    to: `/services/${SERVICE_LINES[1].primarySlug}`,
    body: `We read your resolved Zendesk or Zoho Desk tickets, find the questions customers keep asking, and write the KB and FAQ articles that answer them. ${SERVICE_LINES[1].priceLine}.`,
  },
  {
    index: '03',
    title: SERVICE_LINES[2].name,
    to: `/services/${SERVICE_LINES[2].primarySlug}`,
    body: `We restructure docs so RAG assistants and support bots retrieve the right, current page: chunking, metadata, deduplication and cleanup. ${SERVICE_LINES[2].priceLine}.`,
  },
  {
    index: '04',
    title: SERVICE_LINES[3].name,
    to: `/services/${SERVICE_LINES[3].primarySlug}`,
    body: `Translation, MT post-editing and LQA for any language pair. Romanian and Russian are handled in-house; other languages go to vetted partner linguists. ${SERVICE_LINES[3].priceLine}.`,
  },
  {
    index: '05',
    title: SERVICE_LINES[4].name,
    to: `/services/${SERVICE_LINES[4].primarySlug}`,
    body: `React and Docusaurus components, search, versioning, and WCAG 2.2 AA and ADA remediation on the docs site itself. ${SERVICE_LINES[4].priceLine}.`,
  },
  {
    index: '06',
    title: SERVICE_LINES[5].name,
    to: `/services/${SERVICE_LINES[5].primarySlug}`,
    body: `Changelogs, release notes, versioned docs and screenshot or GIF refreshes, shipped with every release through a review gate. ${SERVICE_LINES[5].priceLine}.`,
  },
  {
    index: '07',
    title: SERVICE_LINES[6].name,
    to: `/services/${SERVICE_LINES[6].primarySlug}`,
    body: `Human rating, evaluation and red-teaming of AI model output, in any language, following your guidelines and your tooling. ${SERVICE_LINES[6].priceLine}.`,
  },
  {
    index: '08',
    title: 'Not sure which one?',
    to: '/contact',
    body: 'Describe the problem instead of picking a service. We reply within 1 business day and tell you which line fits, or that none of them does.',
  },
];

const OWNERSHIP = [
  {
    term: 'The repository',
    description:
      'Your docs ship as Markdown files with frontmatter in your own Git account, next to the config and build scripts that turn them into a site. We work in your repository from the first commit, so there is nothing to hand back at the end.',
  },
  {
    term: 'The build',
    description:
      'The site builds with open-source tooling such as Docusaurus or MkDocs/Zensical, or on GitBook if you choose it. A README says how to run it locally and how it deploys, so any developer on your team can read it and change it.',
  },
  {
    term: 'The content',
    description:
      'On full payment the deliverables are yours: every article, translation, template and redirect map. We keep only our own pre-existing tools and know-how, and we publish nothing about your project without written consent.',
  },
];

const SCOPE = [
  [
    'Docusaurus',
    'MkDocs and Zensical',
    'GitBook',
    'Exports from Zendesk, Confluence, Word and Google Docs',
  ],
  [
    'Any language pair',
    'Romanian and Russian in-house',
    'Other languages via vetted partner linguists',
    'MT post-editing and LQA',
  ],
  [
    'Docs-as-code review gates',
    'WCAG 2.2 AA',
    'Versioned docs',
    'AI-ready structure and metadata',
  ],
];

const STEPS = [
  {
    index: '01',
    title: 'Scoping call',
    body: 'Email us the docs URL and what is going wrong. We reply within 1 business day and book a call at a time that overlaps your morning.',
  },
  {
    index: '02',
    title: 'Fixed USD quote',
    body: 'You get a written scope with a fixed price in USD: what moves, what gets rewritten, what is out of scope, and when each slice ships. EUR on request.',
  },
  {
    index: '03',
    title: 'Build in reviewed slices',
    body: 'We deliver a section or a batch of articles at a time, each one reviewed as a pull request, so problems surface early instead of at launch.',
  },
  {
    index: '04',
    title: 'Handover',
    body: 'You get the repository, the redirect map and a README for running it. Anything we delivered that breaks during the 30-day fix window after delivery, we fix at no charge.',
  },
];

/**
 * The four questions buyers ask first. This is page content only: /faq is
 * the single FAQPage entity on the site, so the homepage renders these without
 * marking them up as a competing one.
 */
const QUESTIONS = [
  {
    q: 'What does it cost?',
    a: `Prices are public. A docs-as-code migration starts at ${formatPrice(PRICES.migration.tiers[0].usd)} for up to ${PRICES.migration.tiers[0].maxPages} pages and ${formatPrice(PRICES.migration.tiers[1].usd)} for up to ${PRICES.migration.tiers[1].maxPages}. Ticket mining starts at ${formatPrice(PRICES.ticketMining.usd)} per ${PRICES.ticketMining.perTickets} tickets, and an AI-readiness audit is ${formatPrice(PRICES.aiReady.auditUsd)}. Every project gets a fixed USD quote after a scoping call.`,
  },
  {
    q: 'Will our time zones overlap?',
    a: 'Yes, for part of your day. We work from Chișinău, which is UTC+2 in winter and UTC+3 in summer, so our afternoon overlaps the US morning. Most of the work happens asynchronously in pull requests, and we reply to email within 1 business day.',
  },
  {
    q: 'Who actually does the work?',
    a: 'A senior documentation lead owns each engagement end to end, from the scoping call to the handover, and stays your single point of contact. Romanian and Russian are handled in-house; other language pairs go to vetted partner linguists.',
  },
  {
    q: 'Will we lose search rankings when we migrate?',
    a: 'Not if the redirects are done properly. Every old URL gets a mapped redirect to its new page, and the map is checked before launch. The guide to moving from Zendesk to Docusaurus without losing SEO walks through how.',
    to: '/blog/zendesk-to-docusaurus-without-losing-seo',
  },
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-US',
      isPartOf: {'@id': `${SITE_URL}/#website`},
      about: {'@id': ORG_ID},
      publisher: {'@id': ORG_ID},
      primaryImageOfPage: {'@id': `${SITE_URL}/#logo`},
      mainEntity: {'@id': `${SITE_URL}/#service-lines`},
      significantLink: [
        `${SITE_URL}/services`,
        `${SITE_URL}/pricing`,
        `${SITE_URL}/process`,
        `${SITE_URL}/faq`,
        `${SITE_URL}/contact`,
      ],
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#service-lines`,
      name: 'voix service lines',
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: SERVICE_LINES.length,
      itemListElement: SERVICE_LINES.map((line) => ({
        '@type': 'ListItem',
        position: line.line,
        name: line.name,
        url: `${SITE_URL}/services/${line.primarySlug}`,
      })),
    },
  ],
};

export default function Home() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />
      <PageRail sections={RAIL} />

      {/* <main> opens at the hero and closes after the CTA: Docusaurus points
          its skip link at main:first-of-type, so anything left outside it sits
          in front of "Skip to main content". The hero is a plain <div>, not a
          <header>, because a top-level <header> claims the `banner` landmark
          that belongs to the site header. */}
      <main>
        <div className={styles.hero}>
          <Container>
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <Eyebrow clay>Senior work, EU rates</Eyebrow>
                <h1 className={styles.heroTitle}>
                  Docs-as-code migrations and AI-ready documentation
                </h1>
                <p className={styles.heroLead}>
                  voix is a documentation studio in Chișinău, Moldova. We move
                  help centers off Zendesk and Confluence into docs-as-code,
                  turn support tickets into knowledge-base articles, and
                  structure docs so AI assistants stop making things up. We also
                  translate and review docs in any language pair, build and fix
                  Docusaurus sites with accessibility included, keep release
                  notes current, and rate multilingual AI output.
                </p>
                <div className={styles.heroActions}>
                  <ButtonRow>
                    <Button to="/contact">Start with a scoping call</Button>
                    <Button to="/pricing" variant="secondary">
                      See the prices
                    </Button>
                  </ButtonRow>
                </div>
              </div>

              <div className={styles.heroDiff}>
                <MigrationDiff caption="One Zendesk article mid-migration: six lines of exported HTML out, Markdown with frontmatter in, with a title, a description and a sidebar position your build can read. Reviewable as a pull request, like any other change." />
              </div>
            </div>
          </Container>
        </div>

        <Section
          id="the-problem"
          tone="paper"
          eyebrow="The problem"
          title="What usually brings a SaaS team to us"
          lead="Nobody hires a documentation studio because the docs are fine. These are the situations that start the conversation, and each one maps to a service line below.">
          <DescriptionList rows={LOCK_IN} />
        </Section>

        <Section
          id="services"
          eyebrow="Services"
          title={`${SERVICE_LINES.length} service lines, all priced in public`}
          lead="Each card links to the page with the scope, the deliverables and the full price. Prices are in USD; EUR is available on request.">
          <Grid cols={2}>
            {SERVICES.map(({index, title, body, to}) => (
              <Card key={index} index={index} title={title} to={to}>
                {body}
              </Card>
            ))}
          </Grid>
          <div className={styles.after}>
            <ButtonRow>
              <Button to="/services" variant="quiet">
                Compare every service line →
              </Button>
              <Button to="/pricing" variant="quiet">
                See the full price list →
              </Button>
            </ButtonRow>
          </div>
        </Section>

        <Section
          id="what-you-own"
          tone="sunk"
          eyebrow="The difference"
          title="What you own after the handover"
          lead="The end state is documentation your team can run without us and without a vendor: Markdown in your Git account, a build you can run locally, and a publishing pipeline your engineers can read and change.">
          <DescriptionList rows={OWNERSHIP} />

          <div className={styles.scope}>
            <Eyebrow>Platforms, languages and standards</Eyebrow>
            <div className={styles.scopeColumns}>
              {SCOPE.map((column) => (
                <List key={column[0]} items={column} />
              ))}
            </div>
          </div>

          <div className={styles.after}>
            <ButtonRow>
              <Button to="/pricing" variant="quiet">
                What each service costs →
              </Button>
              <Button to="/docs" variant="quiet">
                The free docs-as-code handbook →
              </Button>
            </ButtonRow>
          </div>
        </Section>

        <Section
          id="how-it-works"
          eyebrow="Process"
          title="How a project runs"
          lead="Four steps, in order. The quote fixes scope, price and delivery dates before the first file moves, and nothing ships without your review.">
          <Grid cols={4}>
            {STEPS.map(({index, title, body}) => (
              <Card key={index} index={index} title={title}>
                {body}
              </Card>
            ))}
          </Grid>
          <div className={styles.after}>
            <ButtonRow>
              <Button to="/process" variant="quiet">
                The full process, step by step →
              </Button>
            </ButtonRow>
          </div>
        </Section>

        <Section
          id="common-questions"
          tone="paper"
          eyebrow="Questions"
          title="What SaaS teams ask first"
          lead="Short answers to the questions that usually come before a scoping call.">
          <Grid cols={2}>
            {QUESTIONS.map(({q, a, to}) => (
              <Card key={q} title={q} to={to}>
                {a}
              </Card>
            ))}
          </Grid>
          <div className={styles.after}>
            <ButtonRow>
              <Button to="/faq" variant="quiet">
                Every question we get asked →
              </Button>
            </ButtonRow>
          </div>
        </Section>

        <CallToAction
          title="Tell us what is broken in your docs"
          lead="Send the docs URL, roughly how many pages or tickets you have, and where you want to end up. We reply within 1 business day, and the scoping call ends with a fixed USD quote.">
          <Button to="/contact">Start with a scoping call</Button>
          <Button href={`mailto:${EMAIL}`} variant="secondary">
            Email {EMAIL}
          </Button>
        </CallToAction>
      </main>
    </Layout>
  );
}
