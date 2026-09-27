import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {
  Button,
  ButtonRow,
  CallToAction,
  Card,
  DescriptionList,
  Grid,
  PageHeader,
  Section,
  StructuredData,
} from '@site/src/components/site';

import {
  SITE_URL,
  EMAIL,
  CITY,
  COUNTRY,
  ORG_ID,
  WEBSITE_ID,
} from '@site/src/site.mjs';

const PAGE_URL = `${SITE_URL}/contact`;
const MAILTO = `mailto:${EMAIL}`;

const DESCRIPTION = `Email voix in ${CITY} about a docs-as-code migration, AI-ready docs, localization or docs-site work. Reply within 1 business day.`;

const DETAILS = [
  {
    term: 'Email',
    description: <Link href={MAILTO}>{EMAIL}</Link>,
  },
  {term: 'Location', description: `${CITY}, ${COUNTRY}`},
  {
    term: 'Time zone',
    description:
      'Eastern European Time. Our afternoon overlaps the US East Coast morning, which is when we book live calls.',
  },
  {term: 'Replies', description: 'Within 1 business day, in writing.'},
  {
    term: 'Languages',
    description: 'English for all project work; Romanian and Russian as well.',
  },
  {
    term: 'Legal',
    description: (
      <>
        Provider details are on the <Link to="/imprint">imprint</Link>; how your
        material is handled is in the{' '}
        <Link to="/confidentiality">confidentiality policy</Link>.
      </>
    ),
  },
];

const NEXT_STEPS = [
  {
    term: 'Scoping call',
    description:
      'A short call, or a written exchange if you prefer, to confirm what moves, where it goes, what we need from you and where the review gates sit.',
  },
  {
    term: 'Fixed USD quote',
    description:
      'A written scope with a fixed price in USD, based on the published prices, naming the deliverables, the timeline and what is out of scope. Nothing is billed before you accept it.',
  },
  {
    term: 'Start',
    description:
      'Once you accept the quote in writing, work starts on the date it names, and the first deliverable comes to you at its review gate.',
  },
];

const ROUTES = [
  {
    to: '/pricing',
    index: 'Pricing',
    title: 'What it costs',
    body: 'Published USD prices for every service line, with EUR equivalents, so you know the order of magnitude before you write.',
  },
  {
    to: '/services',
    index: 'Services',
    title: 'What we do',
    body: 'Docs-as-code migrations, ticket mining, AI-ready content, localization, docs-site engineering, release ops and AI data work.',
  },
  {
    to: '/docs',
    index: 'Handbook',
    title: 'The migration handbook',
    body: 'The method in the open: inventory, architecture, conversion, redirects, review gates and governance, whether or not you hire us.',
  },
  {
    to: '/faq',
    index: 'FAQ',
    title: 'Common questions',
    body: 'Pricing, SEO during a migration, customer data in ticket exports, languages, accessibility and how we work with remote teams.',
  },
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: 'Contact voix',
      description: DESCRIPTION,
      isPartOf: {'@id': WEBSITE_ID},
      mainEntity: {'@id': ORG_ID},
      inLanguage: 'en-US',
    },
    {
      // Adds a contact point to the Organization declared site-wide in
      // docusaurus.config.js; the shared @id merges the two nodes.
      '@type': 'Organization',
      '@id': ORG_ID,
      contactPoint: {
        '@type': 'ContactPoint',
        email: EMAIL,
        contactType: 'sales',
        availableLanguage: ['en', 'ro', 'ru'],
        areaServed: 'US',
      },
    },
  ],
};

export default function ContactPage() {
  return (
    <Layout title="Contact" description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />

      <main>
        <PageHeader
          eyebrow="Contact"
          title="Contact"
          lead="Email us your docs URL, the rough page count, the platform the docs live on now and the one you want, the languages involved and any deadline. We reply within 1 business day.">
          <ButtonRow>
            <Button href={MAILTO}>Email {EMAIL}</Button>
            <Button to="/pricing" variant="secondary">
              See pricing first
            </Button>
          </ButtonRow>
        </PageHeader>

        <Section
          id="details"
          eyebrow="Details"
          title="How to reach us"
          lead={`voix is a documentation studio in ${CITY}, ${COUNTRY}. Your email goes straight to the documentation lead who will scope and deliver the work, not to a sales queue.`}>
          <Grid cols={2}>
            <div>
              <DescriptionList rows={DETAILS} />
            </div>
            <Card index="Next" title="What happens next">
              <DescriptionList rows={NEXT_STEPS} stacked />
            </Card>
          </Grid>
        </Section>

        <Section
          id="before-you-write"
          tone="paper"
          eyebrow="Before you write"
          title="Useful before the first email"
          lead="None of this is required. It just means the first reply can be a scope rather than a round of questions.">
          <Grid cols={2}>
            {ROUTES.map(({to, index, title, body}) => (
              <Card key={to} to={to} index={index} title={title}>
                {body}
              </Card>
            ))}
          </Grid>
        </Section>

        <CallToAction
          id="email"
          title="Send the details"
          lead="Docs URL, page count, source and target platform, languages and deadline. A reply comes within 1 business day.">
          <Button href={MAILTO}>Email {EMAIL}</Button>
          <Button to="/process" variant="secondary">
            How a migration runs
          </Button>
        </CallToAction>
      </main>
    </Layout>
  );
}
