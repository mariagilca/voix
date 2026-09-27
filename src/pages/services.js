import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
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
  SERVICES as SERVICE_PAGES,
  SERVICE_LINES,
  ORG_ID,
} from '@site/src/site.mjs';

const TITLE = 'Documentation services for SaaS teams';

const DESCRIPTION =
  'Seven documentation service lines for SaaS teams, each with a published price: migrations, ticket mining, AI-ready docs, localization and more.';

/* ------------------------------------------------------------ page index -- */

const RAIL = [
  {id: 'docs-as-code-migrations', label: 'Migrations'},
  {id: 'support-ticket-mining', label: 'Ticket mining'},
  {id: 'ai-ready-content', label: 'AI-ready docs'},
  {id: 'localization-lqa', label: 'Localization'},
  {id: 'docs-site-engineering', label: 'Engineering'},
  {id: 'release-ops', label: 'Release ops'},
  {id: 'multilingual-ai-data', label: 'AI data'},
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
    eyebrow: 'Service 01',
    title: SERVICE_LINES[0].name,
    lead: `Move a help center, wiki or pile of documents into Markdown in Git, on Docusaurus, MkDocs/Zensical or GitBook. ${SERVICE_LINES[0].priceLine}.`,
    body: (
      <>
        <p>
          Most SaaS help centers start in whatever tool support already had:
          Zendesk Guide, Confluence, a folder of Word files, a shared Google
          Drive. That works until you want docs reviewed like code, versioned
          with the product, or read by an AI assistant. Then the export button
          hands you markup, not content.
        </p>
        <p>
          We convert the content to clean Markdown with frontmatter, rebuild the
          navigation, re-link images and attachments, and map every old URL to
          its new page so search rankings and support macros keep working. You
          review the result as pull requests, one slice at a time. The general
          case is{' '}
          <Link to="/services/documentation-migration">
            documentation migration
          </Link>
          ; platform detail is on{' '}
          <Link to="/services/confluence-to-docusaurus">
            Confluence to Docusaurus
          </Link>{' '}
          and{' '}
          <Link to="/services/zendesk-to-docusaurus">Zendesk to Docusaurus</Link>
          .
        </p>
        <p>
          Still choosing a target platform? The{' '}
          <Link to="/blog/docusaurus-vs-mkdocs-vs-gitbook-help-centers">
            Docusaurus, MkDocs and GitBook comparison
          </Link>{' '}
          covers the trade-offs for help centers, and the{' '}
          <Link to="/blog/documentation-migration-checklist">
            migration checklist
          </Link>{' '}
          lists what to settle before anything moves.
        </p>
      </>
    ),
    gets: [
      'A content inventory and a migration map: what moves, merges, gets rewritten or retires',
      'Markdown files with frontmatter in your Git repository, on the platform you chose',
      'A redirect map covering every public URL that changes',
      'Navigation, search and versioning configured on the new site',
      'Link and redirect checks run before launch',
      'A README that says how to build, preview and publish',
    ],
    audience:
      'Support and docs leads whose help center is locked in Zendesk Guide or Confluence, and engineering leads who want docs reviewed and shipped in the same repository as the code.',
  },
  {
    id: 'support-ticket-mining',
    line: SERVICE_LINES[1],
    eyebrow: 'Service 02',
    title: SERVICE_LINES[1].name,
    lead: `Turn a backlog of resolved Zendesk or Zoho Desk tickets into the KB and FAQ articles that should already exist. ${SERVICE_LINES[1].priceLine}.`,
    body: (
      <>
        <p>
          Your ticket history is the most honest research you have: every
          question a customer asked because the docs did not answer it. Few
          teams ever read it as a whole, because nobody has time to go through
          a backlog ticket by ticket.
        </p>
        <p>
          We work from an export of resolved Zendesk or Zoho Desk tickets with
          customer personal data removed. We group the tickets by the question
          behind them, rank the groups by how often they come up, write the
          missing articles, and rewrite the ones that exist but answer the
          wrong question. You also get a list of issues no article can fix,
          because they belong to the product.{' '}
          <Link to="/services/support-ticket-knowledge-base">
            Support tickets to knowledge base
          </Link>{' '}
          has the full scope.
        </p>
        <p>
          The{' '}
          <Link to="/blog/support-tickets-to-knowledge-base-method">
            tickets-to-knowledge-base method
          </Link>{' '}
          walks through the process step by step, if you want to try it in
          house first.
        </p>
      </>
    ),
    gets: [
      'Tickets grouped by the question behind them, ranked by how often each comes up',
      'New KB and FAQ articles for the biggest gaps',
      'Rewrites of existing articles that answer the wrong question',
      'A list of issues that belong to product, not documentation',
      'Articles delivered as Markdown or entered into your help center, your choice',
    ],
    audience:
      'Heads of support whose agents answer the same questions every week, and teams planning a support bot who need the knowledge base filled in first.',
  },
  {
    id: 'ai-ready-content',
    line: SERVICE_LINES[2],
    eyebrow: 'Service 03',
    title: SERVICE_LINES[2].name,
    lead: `Restructure docs so RAG assistants and support bots retrieve the right, current page instead of guessing. ${SERVICE_LINES[2].priceLine}.`,
    body: (
      <>
        <p>
          When a support bot gives a confident wrong answer, the model usually
          gets the blame. More often the problem is the content it retrieves:
          several versions of the same page, a critical caveat buried in a
          screenshot, a long article split mid-sentence by a chunker, and no
          metadata to say which product or version a page belongs to.
        </p>
        <p>
          The audit reads your docs the way a retrieval pipeline does and
          returns a prioritized list of what causes wrong answers.
          Implementation fixes it: duplicates merged, headings that make
          sensible chunks, frontmatter metadata for product, version and
          audience, and plain-text versions of answers currently locked in
          images. Details are on{' '}
          <Link to="/services/ai-ready-documentation">AI-ready documentation</Link>
          .
        </p>
        <p>
          <Link to="/blog/why-your-support-bot-hallucinates">
            Why your support bot hallucinates
          </Link>{' '}
          explains the failure patterns in more depth.
        </p>
      </>
    ),
    gets: [
      'An audit of your docs as a retrieval pipeline sees them',
      'A prioritized list of the content problems behind wrong answers',
      'Duplicate and contradictory pages merged or retired',
      'Headings and page structure that chunk cleanly',
      'Frontmatter metadata for product, version and audience',
      'Text alternatives for answers currently locked in images',
    ],
    audience:
      'SaaS teams running, or about to launch, a RAG assistant, AI search or support bot on top of their documentation, and the people fielding its wrong answers.',
  },
  {
    id: 'localization-lqa',
    line: SERVICE_LINES[3],
    eyebrow: 'Service 04',
    title: SERVICE_LINES[3].name,
    lead: `Translation, MT post-editing and language quality assurance for docs and UI, in any language pair. ${SERVICE_LINES[3].priceLine}.`,
    body: (
      <>
        <p>
          We translate and review Romanian and Russian in-house. For every
          other language we work with vetted partner linguists who translate
          into their native language, and we stay your single point of
          contact for scope, terminology and delivery.
        </p>
        <p>
          Where possible the work happens in your repository: Docusaurus i18n
          folders, MkDocs locale directories, or the string files behind your
          product UI. LQA checks accuracy, terminology, consistency with your
          glossary, and whether the translated page still renders correctly.
          Machine translation post-editing is available when the budget calls
          for it.{' '}
          <Link to="/services/localization-lqa">Localization and LQA</Link> has
          the full scope.
        </p>
      </>
    ),
    gets: [
      'Translation or MT post-editing in any language pair',
      'Romanian and Russian in-house; other languages by vetted partner linguists',
      'A glossary and style notes for each target language',
      'LQA reports with categorized issues and fixes',
      'Files delivered in your repository’s i18n structure',
    ],
    audience:
      'SaaS teams taking docs or UI into new markets who need translation that respects their terminology, and teams who already translate and want an independent quality check.',
  },
  {
    id: 'docs-site-engineering',
    line: SERVICE_LINES[4],
    eyebrow: 'Service 05',
    title: SERVICE_LINES[4].name,
    lead: `React and Docusaurus components, search, versioning and WCAG 2.2 AA remediation on the docs site itself. ${SERVICE_LINES[4].priceLine}.`,
    body: (
      <>
        <p>
          A docs site is a small web application, and it breaks like one:
          search that cannot find the page support links to, a versioning setup
          nobody dares touch, a custom component that traps keyboard users. We
          build and fix these in React and Docusaurus, billed by the hour or
          the day. See{' '}
          <Link to="/services/docusaurus-development">
            Docusaurus development
          </Link>
          .
        </p>
        <p>
          The{' '}
          <Link to="/services/docs-accessibility-audit">
            docs accessibility audit
          </Link>{' '}
          checks the site against WCAG 2.2 AA and returns a prioritized,
          developer-ready fix list, which is what you need when a customer asks
          about accessibility or ADA before signing. We can then do the
          remediation ourselves at the same rates.{' '}
          <Link to="/blog/docusaurus-accessibility-wcag-issues">
            Common Docusaurus accessibility issues
          </Link>{' '}
          lists what usually comes up.
        </p>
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
    audience:
      'Engineering leads who own a Docusaurus site nobody has time to maintain, and teams who need to answer an accessibility or ADA question from a customer.',
  },
  {
    id: 'release-ops',
    line: SERVICE_LINES[5],
    eyebrow: 'Service 06',
    title: SERVICE_LINES[5].name,
    lead: `Changelogs, release notes, versioned docs and screenshot refreshes, shipped with every release. ${SERVICE_LINES[5].priceLine}.`,
    body: (
      <>
        <p>
          Release notes tend to get written last, by whoever is least busy, the
          evening before the release. Screenshots drift away from the UI one
          release at a time, and versioned docs fall behind until nobody trusts
          the version switcher.
        </p>
        <p>
          On a monthly retainer we take that work off your team. For each
          release we read the merged pull requests and tickets, draft the notes
          and the changelog, refresh the screenshots and GIFs that changed, and
          cut the docs version. Nothing publishes until someone on your side
          approves it. See{' '}
          <Link to="/services/release-notes">release notes</Link> and the{' '}
          <Link to="/blog/saas-release-notes-template-review-gate">
            release notes template and review gate
          </Link>{' '}
          guide.
        </p>
      </>
    ),
    gets: [
      'Release notes and changelog entries drafted for every release',
      'A review gate: nothing publishes without your approval',
      'Screenshot and GIF refreshes for the UI that changed',
      'Versioned docs cut and published on your release cadence',
      'A template your team can keep using if the retainer ends',
    ],
    audience:
      'Product and engineering teams that ship often and whose release notes, screenshots or docs versions keep falling behind the product.',
  },
  {
    id: 'multilingual-ai-data',
    line: SERVICE_LINES[6],
    eyebrow: 'Service 07',
    title: SERVICE_LINES[6].name,
    lead: `Human rating, evaluation and red-teaming of AI model output, in any language. ${SERVICE_LINES[6].priceLine}.`,
    body: (
      <>
        <p>
          Models that answer in several languages need people who can judge
          the answers in those languages: whether they are correct, fluent,
          safe and faithful to the instructions. We rate, evaluate and red-team
          model output in Romanian, Russian and English, and bring in partner
          linguists for other languages.
        </p>
        <p>
          The work follows your guidelines and runs in your tooling, billed by
          the hour.{' '}
          <Link to="/services/multilingual-ai-evaluation">
            Multilingual AI evaluation
          </Link>{' '}
          has the details.
        </p>
      </>
    ),
    gets: [
      'Rating and ranking of model responses against your rubric',
      'Evaluation of accuracy, fluency and instruction-following per language',
      'Red-teaming prompts that probe safety and policy in each language',
      'Written notes on recurring failure patterns',
      'Work in your annotation tool, to your guidelines',
    ],
    audience:
      'AI teams and data vendors who need careful human judgment on model output in languages beyond English.',
  },
];

/* -------------------------------------------------------- delivery scope -- */

const SCOPE_GROUPS = [
  {
    index: '01',
    title: 'Platforms',
    items: [
      'Docusaurus',
      'MkDocs and Zensical',
      'GitBook',
      'Sources: Zendesk Guide, Zoho Desk, Confluence, Word and Google Docs',
    ],
  },
  {
    index: '02',
    title: 'Content types',
    items: [
      'Help center and knowledge-base articles',
      'FAQ and troubleshooting pages',
      'Product guides and API references',
      'Release notes and changelogs',
    ],
  },
  {
    index: '03',
    title: 'Languages',
    items: [
      'Any language pair',
      'Romanian and Russian in-house',
      'Other languages via vetted partner linguists',
      'MT post-editing and LQA',
    ],
  },
  {
    index: '04',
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
    term: 'Hosting and on-call',
    description:
      'We do not host your docs site or carry a pager for it. The site runs on your infrastructure or your platform account, and your team owns its uptime.',
  },
  {
    term: 'Marketing copy',
    description:
      'We do not write landing pages, launch campaigns or sales copy. The work covers documentation and support content: how the product works and how people use it.',
  },
  {
    term: 'Certified translation',
    description:
      'We do not provide certified or sworn translation of legal or official documents. Localization here means product docs, UI strings and support content.',
  },
  {
    term: 'Custom Zendesk themes',
    description:
      'We do not build or maintain custom Zendesk Guide themes. If you are staying on Zendesk, a theme developer is the right hire; if you are leaving it, that is a migration.',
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
      description: `The ${SERVICES.length} documentation service lines voix offers, each with a published USD price.`,
      itemListOrder: 'https://schema.org/ItemListOrderAscending',
      numberOfItems: SERVICES.length,
      itemListElement: SERVICES.map((service, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': `${SITE}/services#${service.id}`,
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
        eyebrow="Services"
        title="Documentation services with published prices"
        lead="voix is a documentation studio in Chișinău, Moldova. Each service line below has a published price and its own page. They can be booked on their own or combined, for example a migration followed by AI-ready structuring."
        facts={[
          {
            label: 'Scope',
            text: `${SERVICE_LINES.length} service lines across ${SERVICE_PAGES.length} service pages, all priced in public.`,
          },
          {
            label: 'Response',
            text: 'We reply within 1 business day, from Chișinău, Moldova.',
          },
          {
            label: 'Pricing',
            text: 'USD list prices, EUR on request. A fixed quote after a scoping call.',
          },
          {
            label: 'Languages',
            text: 'Any language pair: Romanian and Russian in-house, others via vetted partner linguists.',
          },
        ]}
      />

      <PageRail sections={RAIL} />

        {SERVICES.map((service, i) => (
          <Section
            key={service.id}
            id={service.id}
            eyebrow={service.eyebrow}
            title={service.title}
            lead={service.lead}
            ruled={i > 0}>
            <div className={styles.serviceGrid}>
              <div className={styles.prose}>{service.body}</div>
              <Card title="What you get">
                <List items={service.gets} />
              </Card>
            </div>
            <div className={styles.audience}>
              <DescriptionList
                rows={[
                  {term: 'Who this is for', description: service.audience},
                ]}
              />
            </div>
          </Section>
        ))}

        <Section
          id="delivery-scope"
          tone="paper"
          eyebrow="Scope"
          title="Platforms, content and languages we work with"
          lead="The ground every service line covers. A quote assembles the scope for your project from these; it rarely needs all of them.">
          <Grid cols={2}>
            {SCOPE_GROUPS.map((group) => (
              <Card key={group.title} index={group.index} title={group.title}>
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
          eyebrow="Boundaries"
          title="What we do not do"
          lead="A short list, published here so nobody discovers a boundary halfway through a project.">
          <DescriptionList rows={BOUNDARIES} />
          <p className={styles.crossRefNote}>
            None of this is refused on principle. Out-of-scope requests are
            possible; under the <Link to="/terms">terms of service</Link> they
            need written approval and a revised scope before they enter the
            plan, so the dates in your quote stay honest.
          </p>
        </Section>

        <Section
          id="guides"
          ruled
          narrow
          eyebrow="Free reading"
          title="Guides and handbook"
          lead="If you want to understand the work before paying for it, or do it yourself, start here.">
          <div className={styles.prose}>
            <p>
              What we know about migrations, support content and AI-ready docs
              that fits in writing is published for free. Each guide covers one
              problem; the handbook walks through a docs-as-code migration end
              to end, from the audit to the launch.
            </p>
          </div>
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
          eyebrow="Timing"
          title="How are timelines set?"
          lead="Delivery dates are fixed in the quote, slice by slice, after the scoping call.">
          <div className={styles.prose}>
            <p>
              We do not publish a standard duration, because the honest answer
              depends on page or ticket count, the source platform, the
              languages and how quickly your reviewers turn a slice around. The
              quote breaks the project into slices, each with its own delivery
              date and review gate. A slice ships as a pull request, and the
              next one starts once you have approved it or asked for changes.{' '}
              <Link to="/process">The process page</Link> explains how slices
              and review gates work.
            </p>
          </div>
        </Section>

      <CallToAction
        title="Tell us what you need moved, mined or fixed"
        lead="Send the docs URL, the platform you are on and what is going wrong. We reply within 1 business day, and every project starts with a written, fixed USD quote.">
        <Button to="/contact">Start with a scoping call</Button>
        <Button to="/pricing" variant="secondary">
          See every price
        </Button>
        <Button to="/docs" variant="quiet">
          Read the handbook
        </Button>
      </CallToAction>
      </main>
    </Layout>
  );
}
