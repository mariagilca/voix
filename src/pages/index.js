import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {ArrowDown} from '@phosphor-icons/react/dist/ssr/ArrowDown';
import {ArrowUpRight} from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import {Plus} from '@phosphor-icons/react/dist/ssr/Plus';
import ArtPress from '@site/src/components/ArtPress';
import IndustryLinks from '@site/src/components/IndustryLinks';
import Layout from '@theme/Layout';
import {
  Button,
  CallToAction,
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

const TITLE = 'Technical writing studio in Chișinău';
const DESCRIPTION =
  'We’re voix, a technical writing studio in Chișinău, Moldova. We write and translate manuals for software, aircraft, machinery and medical devices.';

const SERVICE_COPY = {
  'documentation-migration': {
    title: 'Moving a manual',
    mark: 'star',
    body: 'We move documentation into Git. Part of the job is making sure the link you sent somebody two years ago still takes them to the right page.',
  },
  'support-ticket-knowledge-base': {
    title: 'Writing help articles',
    mark: 'flower',
    body: 'Support teams write some excellent explanations in the course of a day. We help them turn the ones they keep having to write into articles anyone can find.',
  },
  'ai-ready-documentation': {
    title: 'Docs for AI assistants',
    mark: 'spiral',
    body: 'We trace a wrong answer back to the passage the assistant used. Sometimes a perfectly good paragraph has lost the heading that said which version it applied to.',
  },
  'localization-lqa': {
    title: 'Translation',
    mark: 'sun',
    body: 'We translate the instructions with the software open in front of us. It helps to see the button you’re asking someone to press.',
  },
  'docusaurus-development': {
    title: 'Documentation sites',
    mark: 'arrow',
    body: 'We build and maintain Docusaurus sites. We take particular care over search, navigation and whether you can get around the whole site with a keyboard.',
  },
  'release-notes': {
    title: 'Release notes',
    mark: 'lips',
    body: 'An engineer can tell us what changed. We try the new version to find out what somebody who uses it every day will want to know.',
  },
  'multilingual-ai-evaluation': {
    title: 'Multilingual AI testing',
    mark: 'eye',
    body: 'We read and compare answers in several languages. If a reply sounds rude, for instance, we point out which words make it so and explain why.',
  },
  'dora-documentation': {
    title: 'DORA documentation',
    mark: 'book',
    body: 'Who can send an incident report when the usual person is away? We write policies and procedures with the people who’ll have to follow them in Luxembourg.',
  },
};

const SERVICES = SERVICE_LINES.filter((line) => !line.industry).map(({primarySlug}) => ({
  ...SERVICE_COPY[primarySlug],
  to: '/services/' + primarySlug,
}));

const STEPS = [
  {
    art: 'atlas',
    title: 'Correspondence',
    body: 'A link to a page you’ve been meaning to do something about is a good place to start. We’ll write back within one business day.',
  },
  {
    art: 'typewriter',
    title: 'A first reading',
    body: 'We read a sample, try out the instructions and talk it over with you. Then we put the work, the dates and a fixed price in writing.',
  },
  {
    art: 'composition',
    title: 'Reading together',
    body: 'We send you a few pages at a time. This is usually when we find out why a feature has two names, or that it works differently on a phone.',
  },
  {
    art: 'flight',
    title: 'After publication',
    body: 'We show your team how to make the next change. For 30 days after delivery we’ll put right anything we got wrong, free of charge.',
  },
];

/**
 * Questions to read before writing to us. This is page content only: /faq is
 * the single FAQPage entity on the site, so the homepage renders these without
 * marking them up as a competing one.
 */
const QUESTIONS = [
  {
    term: 'What does it cost?',
    description: `Moving your docs into Git starts at ${formatPrice(PRICES.migration.tiers[0].usd)} for up to ${PRICES.migration.tiers[0].maxPages} pages and ${formatPrice(PRICES.migration.tiers[1].usd)} for up to ${PRICES.migration.tiers[1].maxPages}. Turning support replies into articles starts at ${formatPrice(PRICES.ticketMining.usd)} per ${PRICES.ticketMining.perTickets} tickets, and an audit of the docs your bot reads costs ${formatPrice(PRICES.aiReady.auditUsd)}. Every project gets a fixed USD quote after a scoping call.`,
  },
  {
    id: 'what-you-own',
    term: 'What do we keep after a migration?',
    description: 'We work in your Git repository from the first edit. Your team keeps the files, build scripts, redirect map and publishing instructions. The deliverables are yours on full payment. We retain our pre-existing tools and know-how.',
    to: '/docs',
    linkText: 'Read the migration handbook',
  },
  {
    term: 'Will our time zones overlap?',
    description: 'We’re in Chișinău, two hours ahead of UTC in winter and three in summer. Our afternoon overlaps the US East Coast morning. We do most of our work in writing, by email and in pull requests.',
  },
  {
    term: 'Who actually does the work?',
    description: 'The documentation lead who answers your first email stays with you through delivery. We work in English, Romanian and Russian here in Chișinău. For other languages we bring in partner linguists.',
  },
  {
    term: 'Will we lose search rankings when we migrate?',
    description: 'Search rankings can shift during a move. We map every old address to its new page and test each redirect before launch.',
    to: '/blog/zendesk-to-docusaurus-without-losing-seo',
    linkText: 'How we handle old links',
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

function Hero() {
  return (
    <div className={styles.hero}>
      <div className={styles.copy}>
        <h1 className={styles.headline}>
          <span className="letterpress">We <img className={styles.paint} src="/img/ink/write.webp" alt="write" /></span>{' '}
          <span className="letterpress">for eyes <img className={styles.eye} src="/img/ink/eye.webp" alt="" /></span>{' '}
          <span className="letterpress">in a hurry.</span>
        </h1>
        <p>
          We’re voix, a technical writing studio in Chișinău, Moldova.
          Most of our readers are in the middle of doing something else.
        </p>
        <div className={styles.actions}>
          <Button to="#the-problem">Read on <ArrowDown size={20} weight="bold" aria-hidden /></Button>
          <Link to="#services">Our services <ArrowDown size={19} weight="bold" aria-hidden /></Link>
        </div>
      </div>
      <ArtPress />
    </div>
  );
}

function OnManuals() {
  return (
    <>
      <Section id="the-problem" className={styles.story}>
        <div className={styles.spread}>
          <img src="/img/art/dialogue.webp" alt="Two faces in conversation, woven in red and blue." width="1200" height="900" loading="lazy" />
          <div>
            <h2>Page <em>83.</em></h2>
            <p>
              One of the pleasures of a manual is that you can begin
              on page 83. With a bit of luck you can finish there, too,
              and get back to what you were doing.
            </p>
            <p>
              It’s easy to forget this when you’re the author.
              You’ve spent most of the morning writing page 82.
              Of course you know what it says.
            </p>
          </div>
        </div>
      </Section>

      <Section id="the-edit" className={styles.revision}>
        <div className={styles.spread}>
          <div>
            <h2>For <em>example.</em></h2>
            <p>
              Suppose page 83 explains how to remove a colleague
              from a project. You can see the Remove button. What
              you’d like to know is what will happen to their files.
            </p>
            <p>
              If the answer’s on page 82, we’ve put it on the wrong page.
            </p>
          </div>
          <div className={styles.proof}>
            <del>Click Remove.</del>
            <ins>The files your colleague added will stay in the project.
              To end their access, click Remove.</ins>
            <img src="/img/ink/flower.webp" alt="" loading="lazy" />
          </div>
        </div>
      </Section>
    </>
  );
}

function ServicesIndex() {
  return (
    <Section id="services" className={styles.services}>
      <div className={styles.heading}>
        <h2 className="letterpress">Our work</h2>
        <Link to="/services">All services <ArrowUpRight size={20} weight="bold" aria-hidden /></Link>
      </div>
      <IndustryLinks />
      <div className={styles.serviceList}>
        {SERVICES.map(({title, body, to, mark}) => (
          <Link className={styles.service} to={to} key={to}>
            <img src={'/img/ink/' + mark + '.webp'} alt="" loading="lazy" />
            <h3>{title}</h3>
            <p>{body}</p>
            <ArrowUpRight size={32} aria-hidden />
          </Link>
        ))}
      </div>
    </Section>
  );
}

function Folds({rows}) {
  const {collectAnchor} = useBrokenLinks();
  rows.forEach(({id}) => id && collectAnchor(id));
  return rows.map(({id, term, description, to, linkText}) => (
    <details id={id} key={term} className={styles.fold}>
      <summary>{term}<Plus size={24} aria-hidden /></summary>
      <p>{description} {to && <Link to={to}>{linkText}</Link>}</p>
    </details>
  ));
}

export default function Home() {
  return (
    <Layout title={TITLE} description={DESCRIPTION}>
      <StructuredData schema={SCHEMA} />
      <main>
        <Hero />
        <OnManuals />
        <ServicesIndex />

        <Section id="how-it-works" tone="paper">
          <div className={styles.heading}>
            <h2 className="letterpress">Working with us</h2>
            <Link to="/process">How we work <ArrowUpRight size={20} weight="bold" aria-hidden /></Link>
          </div>
          <div className={styles.steps}>
            {STEPS.map(({art, title, body}) => (
              <article key={art}>
                <img
                  src={'/img/art/' + art + '.webp'}
                  width="1200" height="900" loading="lazy" alt=""
                />
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="common-questions" ruled>
          <div className={styles.spread}>
            <div>
              <h2>Practical questions</h2>
              <Link to="/faq" className={styles.more}>Read all FAQs <ArrowUpRight size={20} aria-hidden /></Link>
            </div>
            <div>
              <Folds rows={QUESTIONS} />
            </div>
          </div>
        </Section>

        <CallToAction
          title="Write to us."
          lead="We’re always interested to hear what people are doing with their documentation. If there’s a page you’d like us to read, send it along.">
          <Button href={`mailto:${EMAIL}`}>{EMAIL} <ArrowUpRight size={19} weight="bold" aria-hidden /></Button>
          <Button to="/contact" variant="secondary">Contact details</Button>
        </CallToAction>
      </main>
    </Layout>
  );
}
