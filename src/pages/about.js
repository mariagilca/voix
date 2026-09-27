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
const DESCRIPTION = `voix is a documentation studio in ${LOCATION}: docs-as-code migrations, AI-ready docs and localization for SaaS teams, at EU rates.`;

/** Spells a small count derived from a real array ("seven"), digits above ten. */
const countWord = (n) =>
  ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ??
  String(n);
const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);
const LINE_COUNT = countWord(SERVICE_LINES.length);

const RAIL = [
  {id: 'what-is-voix', label: 'What voix is'},
  {id: 'what-we-do', label: 'What we do'},
  {id: 'how-we-work', label: 'How we work'},
  {id: 'languages-and-tools', label: 'Languages and tools'},
  {id: 'where-we-are', label: 'Where we are'},
];

const HEADER_FACTS = [
  {
    label: 'What',
    text: 'A documentation studio for SaaS teams: migrations, support content, AI-ready docs, localization and docs engineering.',
  },
  {
    label: 'Where',
    text: `${LOCATION}. We work remotely with SaaS teams, in writing first.`,
  },
  {
    label: 'How',
    text: 'Written scopes, fixed USD quotes, review gates and a reply within 1 business day.',
  },
];

const STUDIO_ROWS = [
  {term: 'Name', description: 'voix'},
  {term: 'What', description: 'A documentation studio.'},
  {term: 'Based', description: LOCATION},
  {
    term: 'Works with',
    description:
      'Heads of support, docs leads, engineering leads and leadership teams at SaaS companies.',
  },
  {
    term: 'Languages',
    description:
      'English as the working language; Romanian and Russian in-house; other pairs through partner linguists.',
  },
  {
    term: 'Writes',
    description: (
      <Link to="/blog">Guides on migrations, support content and AI-ready docs</Link>
    ),
  },
  {
    term: 'Contact',
    description: <Link href={`mailto:${EMAIL}`}>{EMAIL}</Link>,
  },
];

/** The service lines in our own words, keyed by line number from src/site.mjs. */
const LINE_WORDS = {
  1: 'We move product docs off Zendesk Guide, Confluence, Word or Google Docs into Markdown in Git, published with Docusaurus, MkDocs/Zensical or GitBook, and we redirect every old URL so bookmarks and search traffic survive the move.',
  2: 'We read your resolved Zendesk or Zoho Desk tickets, group them by the question the customer was really asking, and write the knowledge base and FAQ articles that answer it before the next ticket is opened.',
  3: 'We restructure docs so a support bot or AI assistant retrieves one clear, current answer: consistent chunks, useful metadata, duplicates merged and stale pages retired, so it stops guessing.',
  4: 'We localize docs and UI in any language pair and run LQA on the result. Romanian and Russian are handled in-house; other languages go to vetted partner linguists while we keep the glossary and the review.',
  5: 'We build and fix docs sites: React and Docusaurus components, search, versioning and CI, plus accessibility remediation against WCAG 2.2 AA for teams that need to meet ADA expectations.',
  6: 'We keep docs in step with your releases: changelogs, release notes, versioned docs and refreshed screenshots and GIFs, shipped every release through a review gate.',
  7: 'We rate, evaluate and red-team AI model output in any language, with the same attention to meaning and tone that translation review needs.',
};

const PRINCIPLES = [
  {
    index: '01',
    title: 'Written scope, fixed quote',
    body: 'Every project starts with a written scope and a fixed USD quote: what we deliver, what we need from you, and what is out of scope. If something new comes up, we write it down with its price, and nothing changes until you approve it.',
  },
  {
    index: '02',
    title: 'Async by default',
    body: 'Most of the work is written and reviewed in pull requests, issues and email, so being in another time zone costs you nothing. We reply within 1 business day, and we book live calls for kickoff, reviews and handoff in your morning.',
  },
  {
    index: '03',
    title: 'Review gates, not surprises',
    body: 'Each phase ends in something you can open and check: an inventory, a structure, a converted batch, a translated set. The next phase starts only when you approve it, so you see the work while it is still cheap to change.',
  },
  {
    index: '04',
    title: 'A 30-day fix window',
    body: 'For 30 days after delivery, anything we delivered that does not work as scoped gets fixed at no charge. If you want ongoing help after that, the release-ops retainer covers it. If you do not, you owe nothing further.',
  },
  {
    index: '05',
    title: 'You own everything',
    body: 'Your docs live in your Git organization from the first commit, in open formats (Markdown, frontmatter, a sidebar file) built by open-source tools. You can change hosts, tools or studios without asking us.',
  },
  {
    index: '06',
    title: 'Saying no, in writing',
    body: 'If a request would make your docs harder to maintain, or belongs in a tool you already pay for, we tell you that instead of quoting for it. The cheapest page is often the one nobody has to write.',
  },
];

const LANGUAGE_ROWS = [
  {term: 'English', description: 'Our working language for scopes, docs, reviews and calls.'},
  {term: 'Romanian', description: 'In-house: translation, editing and LQA.'},
  {term: 'Russian', description: 'In-house: translation, editing and LQA.'},
  {
    term: 'Any other pair',
    description:
      'Through vetted partner linguists. We manage the project, the glossary and the LQA, so you still have one contact.',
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
        Provider details are on the <Link to="/imprint">imprint</Link>; the
        commercial agreement is in the{' '}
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
          eyebrow="About"
          title="About voix"
          lead={`voix is a documentation studio in ${LOCATION}. We migrate help centers to docs-as-code, structure documentation for AI assistants and localize it, with senior work at EU rates.`}
          facts={HEADER_FACTS}
        />

        <Section
          id="what-is-voix"
          eyebrow="The studio"
          title="What is voix?"
          lead={`voix is a documentation studio in ${LOCATION}. We work with software teams on the layer between writing and engineering: where documentation lives, how it ships, and how people and machines read it.`}>
          <div className={styles.split}>
            <div className={`${styles.prose} ${styles.flush}`}>
              <p>
                Most of our work sits in the gap between two jobs. A technical
                writer knows how to explain the product; a platform engineer
                knows how to build and ship a site. Nobody owns the layer in
                between: what counts as a page, where it lives, who reviews it,
                how it reaches production, and what a support bot or a
                translator does with it afterwards. That layer is what software
                teams hire us for.
              </p>
              <p>
                The positions on this site are ours. Documentation belongs in
                the same repository as the product it describes. Reviewing a
                docs change should look like reviewing a code change. A platform
                you cannot leave is a platform you do not own. And content
                written for people is now also read by machines, so structure is
                no longer a nice-to-have.
              </p>
              <p>
                There is no client list here and no logo strip. We do not
                publish a client&rsquo;s name or work without written consent,
                as the{' '}
                <Link to="/confidentiality">confidentiality policy</Link> says,
                so the proof on offer is the method, written down in enough
                detail to argue with. The <Link to="/services">services page</Link>{' '}
                says what each line delivers, the{' '}
                <Link to="/pricing">pricing page</Link> says what it costs, the{' '}
                <Link to="/process">process page</Link> shows how a migration
                runs, the <Link to="/case-studies">case studies</Link> are
                labeled composites, and the <Link to="/blog">guides</Link> show
                our reasoning before you pay for any of it.
              </p>
            </div>

            <Card index="Studio" title="voix at a glance">
              {/* Stacked: this card is the narrow track of .split, so a term
                  column beside a description leaves neither room to read. */}
              <DescriptionList rows={STUDIO_ROWS} stacked />
            </Card>
          </div>
        </Section>

        <Section
          id="what-we-do"
          eyebrow="Service lines"
          title="What we do"
          lead={`We offer ${LINE_COUNT} kinds of work. They share one idea: documentation is a product asset that should be structured, versioned and owned by the team that ships the product. Each card opens the service page with the scope and the price.`}
          tone="paper">
          <Grid cols={2}>
            {SERVICE_LINES.map((line) => (
              <Card
                key={line.line}
                to={`/services/${line.primarySlug}`}
                index={`Line 0${line.line}`}
                title={line.name}>
                <p className={styles.cardText}>{LINE_WORDS[line.line]}</p>
              </Card>
            ))}
          </Grid>

          <div className={styles.prose}>
            <p>
              Every line has a published USD price on the{' '}
              <Link to="/pricing">pricing page</Link>, so you know the order of
              magnitude before you write to us. The flagship is the migration,
              and the others often follow from it: once docs are in Git, mining
              tickets for missing articles, structuring content for an AI
              assistant, translating it and shipping it every release all become
              ordinary pull requests.
            </p>
          </div>
        </Section>

        <Section
          id="how-we-work"
          eyebrow="Principles"
          title="How we work"
          lead={`${capitalize(countWord(PRINCIPLES.length))} rules decide how a project runs. Each one costs us something, which is the only reason to believe they are real.`}>
          <Grid cols={2}>
            {PRINCIPLES.map(({index, title, body}) => (
              <Card key={index} index={index} title={title}>
                <p className={styles.cardText}>{body}</p>
              </Card>
            ))}
          </Grid>

          <div className={styles.prose}>
            <p>
              These are principles, not the agreement. The{' '}
              <Link to="/terms">terms of service</Link> set out payment,
              defects, ownership and liability in full, the{' '}
              <Link to="/confidentiality">confidentiality policy</Link> covers
              how your material is handled during and after the work, and the{' '}
              <Link to="/privacy">privacy notice</Link> covers personal data.
            </p>
            <p>
              If you want the same principles as steps rather than positions,
              the <Link to="/process">process page</Link> puts a migration in
              order and says what we need from you at each review gate, and the{' '}
              <Link to="/faq">FAQ</Link> answers the questions that usually come
              before a first email.
            </p>
          </div>
        </Section>

        <Section
          id="languages-and-tools"
          eyebrow="Languages and tools"
          title="Which languages and tools do we work in?"
          lead="English is our working language. Romanian and Russian are in-house, and partner linguists cover other pairs. The tools below are the ones we actually work in, not a wall of logos."
          tone="paper">
          <div className={styles.split}>
            <div className={styles.flush}>
              <DescriptionList rows={LANGUAGE_ROWS} />
            </div>

            <Card index="Toolkit" title="Tools we work in">
              <List items={TOOLS} />
            </Card>
          </div>
        </Section>

        <Section
          id="where-we-are"
          eyebrow="Location and contact"
          title="Where is voix based?"
          lead={`In ${LOCATION}. We work remotely: in writing most of the time, on a call when a call is faster.`}
          tone="sunk">
          <div className={styles.split}>
            <div className={`${styles.prose} ${styles.flush}`}>
              <p>
                Moldova runs on Eastern European Time, so our afternoon overlaps
                the US East Coast morning. That is enough for a kickoff, a review
                or a handoff call. Everything else moves in pull requests and
                email, which read the same whether the reviewer is next door or
                an ocean away.
              </p>
              <p>
                Senior work at EU rates is not a promise to cut corners. It is
                what working from {CITY} makes possible: the same review gates,
                the same written scope and the same care, at a price published
                in USD and fixed before the work starts.
              </p>
              <p>
                The first step is an email. Tell us where your docs live,
                roughly how many pages there are, and what forced the question.
                You get a reply within 1 business day, and either a scoping call
                or a straight answer about why we are not the right fit. The{' '}
                <Link to="/contact">contact page</Link> lists what to include.
              </p>
            </div>

            <Card index="Contact" title="How to reach us">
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
          title="Tell us about your docs"
          lead="Send your docs URL and what you want to change, and you get a reply within 1 business day.">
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
