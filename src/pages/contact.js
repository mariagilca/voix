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

const DESCRIPTION = `Send the team in ${CITY} a page from your help center and tell us where readers get stuck. We’ll reply within one business day.`;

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
    description: 'We do project work in English. We also speak Romanian and Russian.',
  },
  {
    term: 'Legal',
    description: (
      <>
        See the <Link to="/imprint">imprint</Link> and our{' '}
        <Link to="/confidentiality">confidentiality policy</Link>.
      </>
    ),
  },
];

const NEXT_STEPS = [
  {
    term: 'Scoping call',
    description:
      'We can talk by phone or carry on by email. We’ll ask what needs to move, who can check it and when you need it live.',
  },
  {
    term: 'Fixed USD quote',
    description:
      'We’ll set out what we can do, how much it will cost and when we can deliver it. There’s no charge before you accept the quote.',
  },
  {
    term: 'Start',
    description:
      'Once you accept in writing, we start on the agreed date and send you the first batch for review.',
  },
];

const ROUTES = [
  {
    to: '/pricing',
    title: 'What it costs',
    body: 'Our prices in US dollars, with approximate equivalents in euros.',
  },
  {
    to: '/services',
    title: 'What we do',
    body: 'Technical manuals, software guides, translation and documentation sites.',
  },
  {
    to: '/docs',
    title: 'The migration handbook',
    body: 'Our guide to moving a manual, including how to decide whether it’s worth moving at all.',
  },
  {
    to: '/faq',
    title: 'Common questions',
    body: 'What happens to old links, who sees your files and how we work across time zones.',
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
        areaServed: ['US', 'LU'],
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
          art="post"
          title="Write to us."
          lead="The person who reads your email is the person you’ll work with. You’re welcome to write in English, Romanian or Russian. We’ll reply within one business day.">
          <ButtonRow>
            <Button href={MAILTO}>Email {EMAIL}</Button>
            <Button to="/pricing" variant="secondary">
              See pricing first
            </Button>
          </ButtonRow>
        </PageHeader>

        <Section
          id="details"
          title="How to reach us"
          lead="A public link or a short description of the document is enough. If you have a standard in mind, include its name and edition. Please leave patient data, incident records and confidential files out of your email.">
          <Grid cols={2}>
            <div>
              <DescriptionList rows={DETAILS} />
            </div>
            <Card title="What happens next">
              <DescriptionList rows={NEXT_STEPS} stacked />
            </Card>
          </Grid>
        </Section>

        <Section
          id="before-you-write"
          tone="paper"
          title="Further reading">
          <Grid cols={2}>
            {ROUTES.map(({to, title, body}) => (
              <Card key={to} to={to} title={title}>
                {body}
              </Card>
            ))}
          </Grid>
        </Section>

        <CallToAction
          id="email"
          title="About a project"
          lead="If you know roughly how many pages you have and when you need them, that’s helpful. If you’re still working it out, we can start there.">
          <Button href={MAILTO}>Email {EMAIL}</Button>
          <Button to="/process" variant="secondary">
            How a migration runs
          </Button>
        </CallToAction>
      </main>
    </Layout>
  );
}
