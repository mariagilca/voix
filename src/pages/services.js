import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import IndustryLinks from '@site/src/components/IndustryLinks';
import {
  Button,
  Card,
  CallToAction,
  DescriptionList,
  Grid,
  List,
  PageHeader,
  PageRail,
  Section,
  StructuredData,
} from '@site/src/components/site';
import styles from './services.module.css';

import {
  SITE_URL as SITE,
  SERVICE_LINES,
  ORG_ID,
} from '@site/src/site.mjs';

const TITLE = 'Technical writing and documentation services';

const DESCRIPTION =
  'We write manuals for aircraft, machinery, medical devices and software. Browse the standards for each field and our DORA services for Luxembourg.';

/* ------------------------------------------------------------ page index -- */

const RAIL = [
  {id: 'industry-standards', label: 'Industry standards'},
  {id: 'docs-as-code-migrations', label: 'Migrations'},
  {id: 'support-ticket-mining', label: 'Ticket mining'},
  {id: 'ai-ready-content', label: 'Bot answers'},
  {id: 'localization-lqa', label: 'Localization'},
  {id: 'docs-site-engineering', label: 'Docs sites'},
  {id: 'release-ops', label: 'Release ops'},
  {id: 'multilingual-ai-data', label: 'AI data'},
  {id: 'dora-documentation', label: 'DORA'},
  {id: 'delivery-scope', label: 'Scope'},
  {id: 'out-of-scope', label: 'Out of scope'},
  {id: 'guides', label: 'Guides'},
  {id: 'delivery-timing', label: 'Timing'},
  {id: 'contact', label: 'Start'},
];

/* ---------------------------------------------------- the service lines -- */

const SERVICES = [
  {
    id: 'docs-as-code-migrations',
    line: SERVICE_LINES[0],
    title: SERVICE_LINES[0].name,
    lead: 'We particularly like the part of a migration when all the pages are laid out in front of us. It’s often the first time anybody has seen the manual as a whole.',
    body: (
      <>
        <p>We pick a sample and trace the links people already use. Our account of a <Link to="/services/documentation-migration">documentation migration</Link> follows one article all the way into Git.</p>
        <p>Moving from <Link to="/services/confluence-to-docusaurus">Confluence</Link> or <Link to="/services/zendesk-to-docusaurus">Zendesk</Link>? Compare <Link to="/blog/docusaurus-vs-mkdocs-vs-gitbook-help-centers">publishing platforms</Link> and take the <Link to="/blog/documentation-migration-checklist">migration checklist</Link> with you.</p>
      </>
    ),
    gets: [
      'An inventory recording which pages to move, merge, rewrite or retire',
      'Markdown files with frontmatter in your Git repository, on the platform you chose',
      'A redirect map covering every public URL that changes',
      'Navigation, search and versioning configured on the new site',
      'Link and redirect checks run before launch',
      'A README that says how to build, preview and publish',
    ],
  },
  {
    id: 'support-ticket-mining',
    line: SERVICE_LINES[1],
    title: SERVICE_LINES[1].name,
    lead: 'The support desk has one considerable advantage over the author of a manual. A reader who doesn’t understand an answer can write back and say so.',
    body: (
      <>
        <p>We read resolved tickets, group the questions by what the customer was trying to do and test the replies in the product. Then we write the <Link to="/services/support-ticket-knowledge-base">help articles</Link> in the words people searched for.</p>
        <p><Link to="/blog/support-tickets-to-knowledge-base-method">How to read a backlog</Link></p>
      </>
    ),
    gets: [
      'Tickets grouped by the question behind them, ranked by how often each comes up',
      'New help articles and answers to frequently asked questions',
      'Rewrites of existing articles that answer the wrong question',
      'A list of changes we’d suggest to the product team',
      'Articles delivered as Markdown or entered into your help center, your choice',
    ],
  },
  {
    id: 'ai-ready-content',
    line: SERVICE_LINES[2],
    title: SERVICE_LINES[2].name,
    lead: 'An answer can be correct for one version of a product and quite wrong for another. We look at the passage the assistant actually received. Did it include the version number?',
    body: (
      <>
        <p>We follow the answer into the source material. Sometimes the fix is as small as putting the version number beside the instructions. We <Link to="/services/ai-ready-documentation">test the question again</Link> after each edit.</p>
        <p><Link to="/blog/why-your-support-bot-hallucinates">Where the wrong answer came from</Link></p>
      </>
    ),
    gets: [
      'A review of the passages your assistant uses to answer real questions',
      'A prioritized list of the content problems behind wrong answers',
      'Duplicate and contradictory pages merged or retired',
      'Headings and sections that make sense when read in isolation',
      'Frontmatter metadata for product, version and audience',
      'Text alternatives for answers currently locked in images',
    ],
  },
  {
    id: 'localization-lqa',
    line: SERVICE_LINES[3],
    title: SERVICE_LINES[3].name,
    lead: 'A translator presented with the word “Order” alone has a fair question to ask. Is somebody buying something, or arranging a list?',
    body: (
      <>
        <p>Often a glance at the screen will settle the matter. We <Link to="/services/localization-lqa">translate and review</Link> Romanian and Russian in the studio and work with linguists for other languages.</p>
      </>
    ),
    gets: [
      'Translation or MT post-editing in any language pair',
      'Romanian and Russian in the studio, other languages with partner linguists',
      'A glossary and style notes for each target language',
      'A language review with examples and suggested corrections',
      'Files delivered in your repository’s i18n structure',
    ],
  },
  {
    id: 'docs-site-engineering',
    line: SERVICE_LINES[4],
    title: SERVICE_LINES[4].name,
    lead: 'There’s a simple test we like to try on a documentation site. Start at an article, switch to another version of the software and see whether you can still find the article.',
    body: (
      <>
        <p>We build the version switcher, search and navigation in <Link to="/services/docusaurus-development">Docusaurus</Link>. An <Link to="/services/docs-accessibility-audit">accessibility audit</Link> checks whether everyone can use them.</p>
        <p><Link to="/blog/docusaurus-accessibility-wcag-issues">Accessibility issues to check first</Link></p>
      </>
    ),
    gets: [
      'Custom React and Docusaurus components, theming and plugins',
      'Search setup and tuning',
      'Versioned docs and a release workflow that matches your product',
      'A WCAG 2.2 AA audit with a prioritized, developer-ready fix list',
      'Accessibility remediation in your codebase, reviewed as pull requests',
      'Build performance and page-weight fixes',
    ],
  },
  {
    id: 'release-ops',
    line: SERVICE_LINES[5],
    title: SERVICE_LINES[5].name,
    lead: 'We’re especially fond of a release note that tells us we can stop doing something. Perhaps the workaround we’ve used every Friday for a year is finally unnecessary.',
    body: (
      <>
        <p>We read the changes with the engineers, try the new version and write the <Link to="/services/release-notes">release notes</Link>. We also find the page that recommended the workaround and bring it up to date.</p>
        <p><Link to="/blog/saas-release-notes-template-review-gate">Our release notes template</Link></p>
      </>
    ),
    gets: [
      'Release notes and changelog entries drafted for every release',
      'Your approval before each release',
      'Screenshot and GIF refreshes for the UI that changed',
      'A matching edition of the documentation for each release',
      'A template your team can keep using if the retainer ends',
    ],
  },
  {
    id: 'multilingual-ai-data',
    line: SERVICE_LINES[6],
    title: SERVICE_LINES[6].name,
    lead: 'People who speak the same language can disagree about how polite a reply is. For someone developing an assistant, the reasons for that disagreement can be more useful than the score.',
    body: (
      <>
        <p>We ask reviewers to underline the exact words they would change and say why. Our <Link to="/services/multilingual-ai-evaluation">multilingual evaluations</Link> pair each score with a reason your team can use.</p>
      </>
    ),
    gets: [
      'Rating and ranking of model responses against your rubric',
      'Evaluation of accuracy, fluency and instruction-following per language',
      'Red-teaming prompts that probe safety and policy in each language',
      'Written notes on recurring failure patterns',
      'Work in your annotation tool, to your guidelines',
    ],
  },
  {
    id: 'dora-documentation',
    line: SERVICE_LINES[7],
    title: SERVICE_LINES[7].name,
    lead: 'Suppose a contract gives you thirty days to collect your data. How long would it take to move it? That’s a question we’d like to ask before we write your exit plan.',
    body: (
      <>
        <p>We write <Link to="/services/dora-documentation">DORA documentation</Link> for financial teams in Luxembourg. Your colleagues in IT and procurement explain how they work. Your legal and compliance teams confirm which rules apply.</p>
        <p><Link to="/services/dora-documentation#services-and-sources">See the documents and their EU, CSSF and framework sources</Link></p>
      </>
    ),
    gets: [
      'A table connecting the rules you identify to the documents you use',
      'ICT risk policies and instructions for maintaining the register of information',
      'An incident procedure covering classification, escalation and reporting',
      'A third-party exit policy for the board and a plan your team can test',
    ],
  },
];

/* -------------------------------------------------------- delivery scope -- */

const SCOPE_GROUPS = [
  {
    title: 'Platforms',
    items: [
      'Docusaurus',
      'MkDocs and Zensical',
      'GitBook',
      'Sources: Zendesk Guide, Zoho Desk, Confluence, Word and Google Docs',
    ],
  },
  {
    title: 'Content types',
    items: [
      'Help center and knowledge-base articles',
      'FAQ and troubleshooting pages',
      'Product guides and API references',
      'Release notes and changelogs',
      'ICT risk policies, operating procedures and responsibility matrices',
      'Aircraft work cards, machinery handbooks and medical device instructions',
    ],
  },
  {
    title: 'Languages',
    items: [
      'Any language pair',
      'Romanian and Russian in-house',
      'Other languages via vetted partner linguists',
      'MT post-editing and LQA',
    ],
  },
  {
    title: 'Engineering',
    items: [
      'React and Docusaurus components',
      'Search and versioned docs',
      'WCAG 2.2 AA audits and remediation',
      'CI checks for links, redirects and frontmatter',
    ],
  },
];

/* --------------------------------------------------------- what we don't -- */

const BOUNDARIES = [
  {
    term: 'Regulatory decisions',
    description:
      'Your specialists choose the applicable rules and editions, verify the technical content and approve each document. We don’t give legal opinions, perform risk assessments or certify compliance.',
  },
  {
    term: 'Hosting and on-call',
    description:
      'We do not host your docs site or carry a pager for it. The site runs on your infrastructure or your platform account, and your team owns its uptime.',
  },
  {
    term: 'Marketing copy',
    description:
      'We do not write landing pages, launch campaigns or sales copy. We explain how software works and help people use it.',
  },
  {
    term: 'Certified translation',
    description:
      'We do not provide certified or sworn translation of legal or official documents. Localization here means product docs, UI strings and support content.',
  },
  {
    term: 'Custom Zendesk themes',
    description:
      'We do not build or maintain custom Zendesk Guide themes. If you are staying on Zendesk, a theme developer can help. We can help if you’re moving the articles elsewhere.',
  },
  {
    term: 'Work without a written scope',
    description:
      'We do not start on a handshake. Every project, retainer or block of hours begins with a written scope and price, so neither side has to guess what was agreed.',
  },
];

/* ---------------------------------------------------------------- schema -- */

/**
 * WebPage, ItemList and Service only. No FAQPage node: /faq is the single
 * page on this site that publishes FAQPage entities, so the same question is
 * never marked up here with a different answer.
 */
const CATALOGUE = [
  ...SERVICE_LINES.filter((line) => line.industry).map((line) => ({
    line,
    title: line.name,
    lead: line.short,
  })),
  ...SERVICES,
];

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE}/services#webpage`,
      url: `${SITE}/services`,
      name: TITLE,
      description: DESCRIPTION,
      isPartOf: {'@id': `${SITE}/#website`},
      about: {'@id': ORG_ID},
      mainEntity: {'@id': `${SITE}/services#service-lines`},
      inLanguage: 'en-US',
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE}/services#service-lines`,
      name: 'voix service lines',
      description: `The ${CATALOGUE.length} documentation services voix offers.`,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: CATALOGUE.length,
      itemListElement: CATALOGUE.map((service, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${SITE}/services/${service.line.primarySlug}#service`,
          name: service.title,
          description: service.lead,
          serviceType: service.line.name,
          url: `${SITE}/services/${service.line.primarySlug}`,
          provider: {'@id': ORG_ID},
          areaServed: {'@type': 'Place', name: 'Worldwide, remote'},
        },
      })),
    },
  ],
};

/* ------------------------------------------------------------------ page -- */

export default function ServicesPage() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />

      {/* <main> opens before the h1 and closes after the CTA: Docusaurus's
          skip link targets main:first-of-type, so anything above it is
          unreachable by that link. */}
      <main>
      <PageHeader
        art="composition"
        title="Our work"
        lead="We write manuals and build the sites they live on. A reader might be looking for a motor on a wiring diagram, a setting on a screen or a form for Luxembourg’s financial regulator."
      />

      <PageRail sections={RAIL} />

        <Section
          id="industry-standards"
          className={styles.industries}
          title="Standards by industry"
          lead="Choose a field to see the manuals we write, or follow a reference to its publisher.">
          <IndustryLinks listReferences />
          <p className={styles.crossRefNote}>
            We agree on the editions with your specialists before we draft a page. Some publishers charge for the full text.{' '}
            <Link to="/pricing#rates">How we quote for technical manuals</Link>
          </p>
        </Section>

        {SERVICES.map((service) => (
          <Section
            key={service.id}
            id={service.id}
            title={service.title}
            lead={service.lead}
            ruled>
            <div className={styles.serviceGrid}>
              <div className={styles.prose}>
                {service.body}
                <p>
                  <Link to={`/services/${service.line.primarySlug}#pricing`}>
                    {service.line.priceLine}
                  </Link>
                </p>
              </div>
              <Card>
                <List items={service.gets} />
              </Card>
            </div>
          </Section>
        ))}

        <Section
          id="delivery-scope"
          tone="paper"
          title="What we work with"
          lead="If your tools or languages are missing from this list, tell us what you use.">
          <Grid cols={2}>
            {SCOPE_GROUPS.map((group) => (
              <Card key={group.title} title={group.title}>
                <List items={group.items} />
              </Card>
            ))}
          </Grid>
          <p className={styles.crossRefNote}>
            Scope, price and delivery dates are fixed in a written quote before
            anything starts. <Link to="/pricing">Pricing</Link> lists every
            rate, and <Link to="/process">process</Link> sets out how a project
            runs from the scoping call to the handover.
          </p>
        </Section>

        <Section
          id="out-of-scope"
          title="Where we stop"
          lead="These are the parts your team or another specialist usually handles.">
          <DescriptionList rows={BOUNDARIES} />
          <p className={styles.crossRefNote}>
            If the work changes, we agree on the new scope and dates in
            writing. See our <Link to="/terms">terms of service</Link>.
          </p>
        </Section>

        <Section
          id="guides"
          ruled
          narrow
          title="Guides and handbook"
          lead="Doing the work yourself? The handbook follows a whole migration. Each guide takes on a smaller job.">
          <div className={styles.linkList}>
            <List
              items={[
                <Link key="checklist" to="/blog/documentation-migration-checklist">
                  The documentation migration checklist
                </Link>,
                <Link key="tickets" to="/blog/support-tickets-to-knowledge-base-method">
                  Turning support tickets into a knowledge base
                </Link>,
                <Link key="bot" to="/blog/why-your-support-bot-hallucinates">
                  Why your support bot hallucinates
                </Link>,
                <Link key="handbook" to="/docs">
                  The docs-as-code migration handbook
                </Link>,
              ]}
            />
          </div>
          <p className={styles.crossRefNote}>
            More guides are on the <Link to="/blog">blog</Link>. When you would
            rather have the work done than read about it,{' '}
            <Link to="/contact">get in touch</Link>.
          </p>
        </Section>

        {/* The full process lives on /process. This section states how dates
            are set and hands off, so the two pages do not publish competing
            answers to the same question. */}
        <Section
          id="delivery-timing"
          tone="paper"
          narrow
          title="When can it go live?"
          lead="Tell us if there’s a renewal or release date circled on your calendar. We’ll work back from there.">
          <div className={styles.prose}>
            <p>
              We look at the number of pages, languages and people reviewing the
              work. Your quote sets a date for each batch. You can try it out and
              ask for changes before we start the next one. Here’s how we{' '}
              <Link to="/process">plan a migration</Link>.
            </p>
          </div>
        </Section>

      <CallToAction
        title="Working with us"
        lead="Email us a page and tell us what you’d like somebody to be able to do after reading it. We’ll write back within one business day.">
        <Button to="/contact">Write to us</Button>
        <Button to="/pricing" variant="secondary">
          See prices
        </Button>
        <Button to="/docs" variant="quiet">
          Read the handbook
        </Button>
      </CallToAction>
      </main>
    </Layout>
  );
}
