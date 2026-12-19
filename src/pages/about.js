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
import styles from './about.module.css';

import {
  SITE_URL,
  EMAIL,
  CITY,
  COUNTRY,
  SERVICE_LINES,
  ORG_ID,
  WEBSITE_ID,
} from '@site/src/site.mjs';

const PAGE = `${SITE_URL}/about`;
const LOCATION = `${CITY}, ${COUNTRY}`;

const TITLE = 'About voix';
const DESCRIPTION = `We’re voix, a technical writing studio in ${LOCATION}. We write manuals, translate interfaces and build the sites where people find them.`;

const RAIL = [
  {id: 'what-is-voix', label: 'Words'},
  {id: 'what-we-do', label: 'What we do'},
  {id: 'how-we-work', label: 'How we work'},
  {id: 'languages-and-tools', label: 'Languages and tools'},
  {id: 'where-we-are', label: 'Where we are'},
];

const STUDIO_ROWS = [
  {term: 'Name', description: 'voix'},
  {term: 'What', description: 'A documentation studio.'},
  {term: 'Based', description: LOCATION},
  {
    term: 'Works with',
    description:
      'Software teams, aircraft maintenance organisations, equipment and device manufacturers, and financial firms.',
  },
  {
    term: 'Languages',
    description:
      'English, Romanian and Russian. We work with other linguists for additional languages.',
  },
  {
    term: 'Writes',
    description: (
      <Link to="/blog">Notes from the studio</Link>
    ),
  },
  {
    term: 'Contact',
    description: <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>,
  },
];

/** The service lines in our own words, keyed by line number from src/site.mjs. */
const LINE_WORDS = {
  1: 'We move manuals and help centers into Git. We’re interested in what the move makes possible, particularly having a change to the instructions reviewed alongside the change to the software.',
  2: 'We read the correspondence between a support team and its customers. It’s a good way to find out which questions a manual ought to answer and what people call things.',
  3: 'We investigate the passages a support assistant quotes. We edit the documentation and repeat the original questions to see what difference it made.',
  4: 'We translate interfaces and manuals. Having the two in front of us at the same time saves a good deal of guesswork.',
  5: 'We build documentation sites with Docusaurus and review existing ones for accessibility. The search box and the table of contents get a good deal of our attention.',
  6: 'We try out new versions of software, describe what has changed and bring the manual and its illustrations up to date.',
  7: 'We compare answers in different languages. Much of the value of a review is in the explanation that accompanies the score.',
  8: 'We sit down with IT, risk and compliance teams in Luxembourg to write DORA procedures. We keep the source of each instruction beside it so the next editor can check our work.',
};

const PRINCIPLES = [
  {
    title: 'What we agree to',
    body: 'We write down what we’ll do, what it will cost and when you can expect it. If we discover more work, we’ll ask you about it and agree a price before going ahead.',
  },
  {
    title: 'Working in writing',
    body: 'We use email, issues and pull requests. A useful side effect is that the person who comes along in six months can find out why a decision was made.',
  },
  {
    title: 'The first few pages',
    body: 'We like to show you a small piece of the work early. It’s a good time to discover we’ve misunderstood something. We wait for your approval before going further.',
  },
  {
    title: 'After delivery',
    body: 'For 30 days we’ll correct anything we got wrong in the agreed work at no charge. If you’d like us to stay on and look after subsequent releases, we can arrange that separately.',
  },
  {
    title: 'Whose manual is it?',
    body: 'We work in your repository from the first edit. Once you’ve paid in full, the work we produced for you is yours. We keep our existing tools and know-how.',
  },
  {
    title: 'When to leave things alone',
    body: 'A new site is a fairly expensive way to fix a badly named section in a manual. If we think the smaller job will do, we’ll say so.',
  },
];

const LANGUAGE_ROWS = [
  {term: 'English', description: 'Our working language for scopes, docs, reviews and calls.'},
  {term: 'Romanian', description: 'We translate, edit and review the language in the studio.'},
  {term: 'Russian', description: 'We translate, edit and review the language in the studio.'},
  {
    term: 'Any other pair',
    description:
      'We work with partner linguists. We brief them, keep the glossary and review the finished files with you.',
  },
];

const TOOLS = [
  'Docusaurus: sites, React components, theming, search, versioning and i18n.',
  'MkDocs, Material for MkDocs and Zensical.',
  'GitBook.',
  'Git, GitHub and GitHub Actions for review, checks and publishing.',
  'Zendesk and Zoho Desk exports, for migrations and ticket mining.',
  'Confluence, Word and Google Docs, as migration sources.',
  'Machine translation post-editing tools, with a glossary per project.',
];

const CONTACT_ROWS = [
  {
    term: 'Email',
    description: <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>,
  },
  {term: 'Based', description: LOCATION},
  {
    term: 'Time zone',
    description:
      'Eastern European Time. Our afternoon overlaps the US East Coast morning.',
  },
  {term: 'Replies', description: 'Within 1 business day.'},
  {
    term: 'Legal details',
    description: (
      <>
        See the <Link to="/imprint">imprint</Link> and our{' '}
        <Link to="/terms">terms of service</Link>.
      </>
    ),
  },
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': `${PAGE}#webpage`,
      url: PAGE,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: {'@id': WEBSITE_ID},
      about: {'@id': ORG_ID},
      mainEntity: {'@id': ORG_ID},
      inLanguage: 'en-US',
    },
  ],
};

export default function AboutPage() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />
      <PageRail sections={RAIL} />

      <main>
        <PageHeader
          art="atlas"
          title="We’re voix."
          lead={`We’re a documentation studio in ${LOCATION}. We work in English, Romanian and Russian. We’re interested in the small difficulties people have with words, even when everybody speaks the same language.`}
        />

        <Section id="what-is-voix" title="Take “workspace”">
          <div className={styles.split}>
            <div className={`${styles.prose} ${styles.flush}`}>
              <p>
                An engineer calls it an organization. In the software it’s a
                workspace. The person writing to support wants to know how to
                invite somebody to their team.
              </p>
              <p>
                A perfectly sensible editorial rule is to use the same word for
                the same thing throughout. In this case we’d happily break it.
              </p>
              <p>
                We’d call the page “Invite someone to your team”, so that the
                person looking for it has a sporting chance of finding it.
                In the instructions we’d say “Open Workspace”, because that’s
                what the menu says. In the API reference we’d keep
                “organization”.
              </p>
              <p>
                We’d also have a word with the people who named the menu.
                A writer is sometimes in a good position to suggest a small
                change to the software.
              </p>
              <p>
                You can follow a move in our <Link to="/process">process guide</Link> or
                read the <Link to="/case-studies">illustrative case studies</Link>.
                We keep client work <Link to="/confidentiality">private</Link> unless
                we have written permission to share it.
              </p>
            </div>

            <Card title="voix at a glance">
              {/* Stacked: this card is the narrow track of .split, so a term
                  column beside a description leaves neither room to read. */}
              <DescriptionList rows={STUDIO_ROWS} stacked />
            </Card>
          </div>
        </Section>

        <Section
          id="what-we-do"
          title="Our work"
          lead="We write and translate technical documentation. We also take a professional interest in what becomes of it after it’s published."
          tone="paper">
          <Grid cols={2}>
            {SERVICE_LINES.map((line) => (
              <Card
                key={line.line}
                to={`/services/${line.primarySlug}`}
                title={line.name}>
                <p className={styles.cardText}>{line.short ?? LINE_WORDS[line.line]}</p>
              </Card>
            ))}
          </Grid>

          <div className={styles.prose}>
            <p>
              Our <Link to="/pricing">prices</Link> are in US dollars. You can
              also ask us for a quote in euros.
            </p>
          </div>
        </Section>

        <Section
          id="how-we-work"
          title="How we work"
          lead="The person who reads your first email will still be there when you publish.">
          <Grid cols={2}>
            {PRINCIPLES.map(({title, body}) => (
              <Card key={title} title={title}>
                <p className={styles.cardText}>{body}</p>
              </Card>
            ))}
          </Grid>

          <div className={styles.prose}>
            <p>
              We explain payment and ownership in our <Link to="/terms">terms</Link>.
              For details on your files and personal data, read our{' '}
              <Link to="/confidentiality">confidentiality policy</Link> and{' '}
              <Link to="/privacy">privacy notice</Link>. You can also follow
              a <Link to="/process">migration</Link> or browse the <Link to="/faq">FAQ</Link>.
            </p>
          </div>
        </Section>

        <Section
          id="languages-and-tools"
          title="Languages and tools"
          lead="We write in English, handle Romanian and Russian here in the studio and work with partner linguists for other languages."
          tone="paper">
          <div className={styles.split}>
            <div className={styles.flush}>
              <DescriptionList rows={LANGUAGE_ROWS} />
            </div>

            <Card title="Tools we work in">
              <List items={TOOLS} />
            </Card>
          </div>
        </Section>

        <Section
          id="where-we-are"
          title="From Chișinău"
          lead={`Our afternoon in ${LOCATION} is morning in New York.`}
          tone="sunk">
          <div className={styles.split}>
            <div className={`${styles.prose} ${styles.flush}`}>
              <p>
                That gives us time to talk through a tricky release together.
                If you’re still asleep when we finish a batch of pages, you’ll
                find a preview and a note about the decisions we need from you
                when you get in.
              </p>
            </div>

            <Card title="How to reach us">
              {/* Stacked for the same reason as the studio card above. */}
              <DescriptionList rows={CONTACT_ROWS} stacked />
              <ButtonRow className={styles.cardAction}>
                <Button variant="quiet" href={`mailto:${EMAIL}`}>
                  Email us
                </Button>
              </ButtonRow>
            </Card>
          </div>
        </Section>

        <CallToAction
          id="contact"
          title="Correspondence"
          lead="We welcome questions about documentation, including the ones that come down to a single word. We’ll reply within one business day.">
          <Button href={`mailto:${EMAIL}`}>Email {EMAIL}</Button>
          <Button variant="secondary" to="/services">
            See all services
          </Button>
          <Button variant="quiet" to="/pricing">
            Pricing
          </Button>
        </CallToAction>
      </main>
    </Layout>
  );
}
