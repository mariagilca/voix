import {Fragment} from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import Layout from '@theme/Layout';
import {
  Button,
  CallToAction,
  PageHeader,
  PageRail,
  Section,
  StructuredData,
} from '@site/src/components/site';
import styles from './faq.module.css';

import {
  SITE_URL,
  EMAIL,
  CITY,
  COUNTRY,
  PRICES,
  eur,
  formatPrice,
  ORG_ID,
  WEBSITE_ID,
} from '@site/src/site.mjs';

const PAGE_URL = `${SITE_URL}/faq`;

const TITLE = 'Documentation services FAQ';
const DESCRIPTION =
  'How much will moving your documentation cost? What happens to your old links and translations? Read the questions we hear from software teams.';

/* Prices, formatted once from src/site.mjs so no figure is retyped here. */
const usd = (n) => formatPrice(n, 'USD');
const eurOf = (n, opts) => formatPrice(eur(n, opts), 'EUR');
const [TIER_S, TIER_M] = PRICES.migration.tiers;
const P = {
  tierS: usd(TIER_S.usd),
  tierM: usd(TIER_M.usd),
  tierSEur: eurOf(TIER_S.usd),
  tierMEur: eurOf(TIER_M.usd),
  tickets: usd(PRICES.ticketMining.usd),
  ticketsPer: PRICES.ticketMining.perTickets,
  aiAudit: usd(PRICES.aiReady.auditUsd),
  aiImpl: usd(PRICES.aiReady.implementationFromUsd),
  perWord: usd(PRICES.localization.perWordUsd),
  lqa: usd(PRICES.localization.lqaHourlyUsd),
  hourly: usd(PRICES.docsEngineering.hourlyUsd),
  daily: usd(PRICES.docsEngineering.dailyUsd),
  wcag: usd(PRICES.accessibility.auditFromUsd),
  retainer: usd(PRICES.releaseOps.retainerMonthlyFromUsd),
  aiData: usd(PRICES.aiEvaluation.hourlyUsd),
};

/**
 * One source of truth for the questions.
 *
 * An answer is an array of parts: a plain string, or a {to, text} link. The
 * page renders the parts, and the FAQPage schema below joins the exact same
 * parts into plain text. There is no second copy of the answer anywhere, so
 * the visible answer and the structured one cannot drift apart.
 */
const link = (to, text) => ({to, text});

const GROUPS = [
  {
    id: 'pricing',
    label: 'Pricing',
    title: 'What it costs and how quotes work',
    lead: 'We publish our standard rates in US dollars. You can ask for a quote in euros.',
    questions: [
      {
        id: 'how-much-does-a-migration-cost',
        question: 'How much does a documentation migration cost?',
        answer: [
          `A docs-as-code migration starts at ${P.tierS} for up to ${TIER_S.maxPages} pages and ${P.tierM} for up to ${TIER_M.maxPages} pages; larger sets are scoped individually. That covers the audit, conversion, redirects, the site build, author training and handoff described on `,
          link('/process', 'the process page'),
          `. In euros, the two tiers are about ${P.tierSEur} and ${P.tierMEur}. `,
          link('/pricing', 'The pricing page'),
          ' lists every tier and what it includes.',
        ],
      },
      {
        id: 'what-do-the-other-services-cost',
        question: 'What do the other services cost?',
        answer: [
          `Support-ticket mining starts at ${P.tickets} per ${P.ticketsPer} tickets. An AI-readiness audit is ${P.aiAudit}, and implementation starts at ${P.aiImpl}. Localization is ${P.perWord} per word and LQA ${P.lqa} an hour, in any language pair. Docs-site engineering is ${P.hourly} an hour or ${P.daily} a day, and a WCAG 2.2 AA audit starts at ${P.wcag}. Release ops runs on a retainer from ${P.retainer} a month. Multilingual AI data work is ${P.aiData} an hour. `,
          link('/pricing', 'The full price list'),
          ' shows the EUR equivalents.',
        ],
      },
      {
        id: 'industry-standards',
        question: 'Which standards do you use for technical manuals?',
        answer: [
          'Our ',
          link('/services#industry-standards', 'references by industry'),
          ' cover aviation, engineering and medical devices. We agree the applicable editions with your technical and quality teams and record them in the project scope. Your specialists verify the instructions and approve release. We don’t certify products or organisations.',
        ],
      },
      {
        id: 'dora-pricing',
        question: 'Can we commission a single DORA procedure?',
        answer: [
          'Yes. Choose one document from our ',
          link('/services/dora-documentation#services-and-sources', 'DORA services table'),
          ' or tell us what’s missing from your existing procedure. We’ll agree a fixed fee and a review schedule with you before we start.',
        ],
      },
      {
        id: 'is-the-quote-fixed',
        question: 'Is the quote fixed, or does it grow as the work runs?',
        answer: [
          'Project work is fixed. Every project starts with a written scope and a fixed USD quote that names the deliverables, what we need from you and what is out of scope. If something new comes up midway, we write it down with its price, and nothing changes until you approve it in writing. Hourly lines such as engineering, LQA and AI data work are billed by the hour against a scope we agree in writing first.',
        ],
      },
      {
        id: 'what-if-something-breaks',
        question: 'What happens if something breaks after delivery?',
        answer: [
          'Every delivery comes with a 30-day fix window: anything we delivered that does not work as scoped is fixed at no charge. After that, fixes and changes are billed at the engineering rate or covered by the ',
          link('/services/release-notes', 'release-ops retainer'),
          ', whichever you prefer. The full commitments are in ',
          link('/terms', 'the terms of service'),
          '.',
        ],
      },
    ],
  },
  {
    id: 'migrations',
    label: 'Migrations and SEO',
    title: 'Moving docs without losing traffic',
    lead: 'Platforms, redirects, ownership and timing: the questions that decide whether a migration is worth starting.',
    questions: [
      {
        id: 'which-platforms',
        question: 'Which platforms do you migrate from and to?',
        answer: [
          'We move documentation out of Zendesk Guide, Confluence, Word files and Google Docs into Markdown in Git, published with Docusaurus, MkDocs (with Zensical) or GitBook. Other sources, such as a legacy wiki or an HTML export, are scoped after we see a sample. The dedicated pages cover ',
          link('/services/confluence-to-docusaurus', 'Confluence to Docusaurus'),
          ' and ',
          link('/services/zendesk-to-docusaurus', 'Zendesk to Docusaurus'),
          ', and ',
          link('/blog/docusaurus-vs-mkdocs-vs-gitbook-help-centers', 'this comparison'),
          ' helps you pick a target.',
        ],
      },
      {
        id: 'will-we-lose-search-traffic',
        question: 'Will we lose search traffic when the docs move?',
        answer: [
          'Redirects are what protect it. Every old URL is mapped to its new page, or to the closest useful parent, and shipped as a permanent redirect; internal links are rewritten so the build can check them; titles and descriptions move with the content. Redirect mapping and link checks are part of every migration, not an add-on. ',
          link('/blog/zendesk-to-docusaurus-without-losing-seo', 'The Zendesk migration guide'),
          ' and ',
          link('/docs/migration/redirect-mapping', 'the redirect mapping chapter'),
          ' explain the method.',
        ],
      },
      {
        id: 'who-owns-the-result',
        question: 'Who owns the repository and the content?',
        answer: [
          'You do, from the first commit. The docs live in your Git organization, in plain Markdown, built by open-source tools, so you can change hosts, themes or vendors later without asking us. On full payment you own the final deliverables; voix keeps rights only to its own pre-existing scripts, templates and know-how.',
        ],
      },
      {
        id: 'how-long-does-a-migration-take',
        question: 'How long does a documentation migration take?',
        answer: [
          'It depends on the page count, how messy the source export is and how quickly your reviewers clear each review gate. The timeline is written into the fixed quote before work starts, and it runs from the day we have access to the source content. ',
          link('/blog/documentation-migration-checklist', 'The migration checklist'),
          ' lists what to prepare so review never stalls.',
        ],
      },
    ],
  },
  {
    id: 'support-and-ai',
    label: 'Support content and AI',
    title: 'Tickets, knowledge bases and AI assistants',
    lead: 'Turning support history into articles, and structuring docs so AI tools answer from them correctly.',
    questions: [
      {
        id: 'tickets-to-knowledge-base',
        question: 'How do you turn support tickets into knowledge base articles?',
        answer: [
          `We work from an export of resolved tickets from Zendesk or Zoho Desk, cluster them by the question the customer was really asking, rank the clusters by volume, and write deflection articles titled in the customer's own words, including the exact error messages they paste. Pricing starts at ${P.tickets} per ${P.ticketsPer} tickets. `,
          link('/services/support-ticket-knowledge-base', 'How ticket mining works'),
          ' and ',
          link('/blog/support-tickets-to-knowledge-base-method', 'the method in detail'),
          '.',
        ],
      },
      {
        id: 'customer-data-in-tickets',
        question: 'What happens to customer data in the ticket export?',
        answer: [
          'Tickets are read to find the questions, and personal details of your customers are never copied into the articles. Where your helpdesk allows it, the export is filtered before it is shared. Working copies are deleted when the project ends. ',
          link('/confidentiality', 'The confidentiality policy'),
          ' and ',
          link('/privacy', 'the privacy notice'),
          ' cover the details.',
        ],
      },
      {
        id: 'why-does-our-support-bot-hallucinate',
        question: 'Why does our support bot give wrong answers?',
        answer: [
          `Usually because the documentation it retrieves from is ambiguous: long pages that mix versions, the same procedure written several ways, missing metadata, and answers locked in screenshots the retriever cannot read. The model fills the gap with a confident guess. AI-ready structuring fixes the source: consistent chunks, clear titles, product and version metadata, duplicates resolved. The audit is ${P.aiAudit}; implementation starts at ${P.aiImpl}. `,
          link('/services/ai-ready-documentation', 'AI-ready documentation'),
          ' and ',
          link('/blog/why-your-support-bot-hallucinates', 'why your support bot hallucinates'),
          ' go deeper.',
        ],
      },
      {
        id: 'what-is-multilingual-ai-data-work',
        question: 'What is multilingual AI data work?',
        answer: [
          `Human rating, evaluation and red-teaming of AI model output in any language: judging whether answers are correct, fluent and safe, writing adversarial prompts, and documenting failure patterns so they can be fixed. Romanian and Russian are handled in-house, and partner linguists cover other languages. It is billed at ${P.aiData} an hour. `,
          link('/services/multilingual-ai-evaluation', 'Multilingual AI evaluation'),
          '.',
        ],
      },
    ],
  },
  {
    id: 'languages-engineering-releases',
    label: 'Languages, engineering, releases',
    title: 'Localization, docs-site engineering and release ops',
    lead: 'The work that keeps a docs site readable in every language, usable by everyone and current with every release.',
    questions: [
      {
        id: 'which-languages',
        question: 'Which languages do you localize into?',
        answer: [
          `Any language pair. Romanian and Russian are translated in-house; other languages go to vetted partner linguists, and we run the project, the glossary and the LQA, so you have one contact. Translation is ${P.perWord} per word and LQA ${P.lqa} an hour. `,
          link('/services/localization-lqa', 'Localization and LQA'),
          '.',
        ],
      },
      {
        id: 'docs-site-engineering',
        question: 'Do you only migrate, or do you also build and maintain docs sites?',
        answer: [
          `We also build. React and Docusaurus components, theming, search, versioning and CI for docs sites that already exist are billed at ${P.hourly} an hour or ${P.daily} a day. `,
          link('/services/docusaurus-development', 'Docusaurus development'),
          ' describes the scope.',
        ],
      },
      {
        id: 'accessibility-wcag',
        question: 'Can you find and fix accessibility problems on our docs site?',
        answer: [
          `Yes. A WCAG 2.2 AA audit, from ${P.wcag}, tests the site with a keyboard, a screen reader and automated checks, and returns a prioritized fix list your developers can act on, which helps teams working toward ADA expectations. We can also make the fixes at the engineering rate. `,
          link('/services/docs-accessibility-audit', 'The accessibility audit'),
          ' and ',
          link('/blog/docusaurus-accessibility-wcag-issues', 'the common Docusaurus issues'),
          '.',
        ],
      },
      {
        id: 'release-ops-retainer',
        question: 'What does the release-ops retainer cover?',
        answer: [
          `Changelogs and release notes written from your tickets and pull requests, versioned docs cut at each release, and screenshots and GIFs refreshed when the UI changes, all through a review gate before anything publishes. It starts at ${P.retainer} a month. `,
          link('/services/release-notes', 'Release notes'),
          ' and ',
          link('/blog/saas-release-notes-template-review-gate', 'the template we use'),
          '.',
        ],
      },
    ],
  },
  {
    id: 'working-together',
    label: 'Working together',
    title: 'How we work with remote teams',
    lead: 'Who does the work, how it runs across time zones, and how your material is protected.',
    questions: [
      {
        id: 'who-does-the-work',
        question: 'Who does the work?',
        answer: [
          `A senior documentation lead owns each engagement end to end, from the first scoping call to the handoff, working from ${CITY}, ${COUNTRY}. Partner linguists join for language pairs beyond Romanian and Russian, and only after signing a written confidentiality agreement. `,
          link('/about', 'More about voix'),
          '.',
        ],
      },
      {
        id: 'working-with-us-teams',
        question: 'How do you work with teams in other time zones from Moldova?',
        answer: [
          'Asynchronously and in writing. Scopes, questions and deliverables live in pull requests, issues and email, and we reply within 1 business day. Our afternoon overlaps the US East Coast morning, so live calls for kickoff, reviews and handoff are easy to schedule. Each phase ends at a review gate you approve before the next one starts.',
        ],
      },
      {
        id: 'what-to-send',
        question: 'What should a quote request include?',
        answer: [
          'Your docs URL or a sample export, the rough page count, where the docs live now and where you want them, the languages involved and any deadline. You get a reply within 1 business day, then a short scoping call and a fixed USD quote. ',
          link('/contact', 'Contact details'),
          '.',
        ],
      },
      {
        id: 'confidentiality-and-contracts',
        question: 'How is our material protected, and can we sign an NDA?',
        answer: [
          `Your material is used only to deliver the quoted work, never in marketing, and your name is never published without written permission. A separate written NDA can be signed on request. The commitments are in `,
          link('/terms', 'the terms of service'),
          ', ',
          link('/confidentiality', 'the confidentiality policy'),
          ' and ',
          link('/privacy', 'the privacy notice'),
          '.',
        ],
      },
    ],
  },
];

/** The plain-text form of an answer, built from the same parts the page renders. */
const plainAnswer = (parts) =>
  parts.map((part) => (typeof part === 'string' ? part : part.text)).join('');

const ALL_QUESTIONS = GROUPS.flatMap((group) => group.questions);

const SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': `${PAGE_URL}#faqpage`,
      url: PAGE_URL,
      name: TITLE,
      description: DESCRIPTION,
      inLanguage: 'en-US',
      isPartOf: {'@id': WEBSITE_ID},
      publisher: {'@id': ORG_ID},
      about: {'@id': ORG_ID},
      mainEntity: ALL_QUESTIONS.map(({id, question, answer}) => ({
        '@type': 'Question',
        '@id': `${PAGE_URL}#${id}`,
        name: question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: plainAnswer(answer),
          url: `${PAGE_URL}#${id}`,
        },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${PAGE_URL}#breadcrumbs`,
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/`},
        {'@type': 'ListItem', position: 2, name: 'FAQ', item: PAGE_URL},
      ],
    },
  ],
};

function Answer({parts}) {
  return (
    <p className={styles.answer}>
      {parts.map((part, i) =>
        // Index keys: an answer is static content, never reordered.
        typeof part === 'string' ? (
          <Fragment key={i}>{part}</Fragment>
        ) : (
          <Link key={i} to={part.to}>
            {part.text}
          </Link>
        ),
      )}
    </p>
  );
}

function Question({id, question, answer}) {
  // Register the anchor so Docusaurus's broken-anchor check knows it exists;
  // a bare `id` attribute in the HTML is invisible to it.
  useBrokenLinks().collectAnchor(id);
  return (
    <article className={styles.qa}>
      <h3 className={styles.question} id={id}>
        {question}
      </h3>
      <Answer parts={answer} />
    </article>
  );
}

function QuestionList({questions}) {
  return (
    <div className={styles.qaList}>
      {questions.map((q) => (
        <Question key={q.id} {...q} />
      ))}
    </div>
  );
}

export default function FaqPage() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />
      <PageRail sections={GROUPS.map(({id, label}) => ({id, label}))} />

      <main>
        <PageHeader
          art="dialogue"
          title="Before you write"
          lead="Can you keep publishing while we move your help center? Will the old links still work? Here are the questions we hear before a project starts.">
          <nav className={styles.jump} aria-label="Question groups">
            {GROUPS.map(({id, label}) => (
              <a className={styles.jumpLink} href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>
        </PageHeader>

        {GROUPS.map((group, i) => (
          <Section
            key={group.id}
            id={group.id}
            title={group.title}
            lead={group.lead}
            tone={i % 2 === 1 ? 'paper' : undefined}>
            <QuestionList questions={group.questions} />
          </Section>
        ))}

        <Section id="where-the-answers-come-from" tone="sunk" narrow>
          <p className={styles.answer}>
            Nothing on this page is a hidden term. The commercial answers come
            from the <Link to="/terms">terms of service</Link>, the{' '}
            <Link to="/confidentiality">confidentiality policy</Link> and the{' '}
            <Link to="/privacy">privacy notice</Link>; the delivery answers come
            from <Link to="/process">the process</Link>,{' '}
            <Link to="/services">the services</Link> and{' '}
            <Link to="/pricing">the price list</Link>. If the question you need
            answered is missing, send it and it gets added here.
          </p>
        </Section>

        <CallToAction
          title="Still have a question?"
          lead="If we missed your question, send it over. We’ll write back within one business day.">
          <Button href={`mailto:${EMAIL}`}>Email {EMAIL}</Button>
          <Button to="/pricing" variant="secondary">
            See pricing
          </Button>
          <Button to="/case-studies" variant="quiet">
            Read the composite scenarios
          </Button>
        </CallToAction>
      </main>
    </Layout>
  );
}
