// @ts-check
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {themes as prismThemes} from 'prism-react-renderer';
import {
  SITE_URL,
  SITE_NAME,
  EMAIL,
  CITY,
  COUNTRY,
  COUNTRY_CODE,
  POSITIONING,
  OG_IMAGE_PATH,
  ORG_ID,
  WEBSITE_ID,
  SERVICES,
  SERVICE_LINES,
  KNOWS_ABOUT,
} from './src/site.mjs';
import {isSitemapPath, sitemapRank} from './scripts/routes.mjs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

// Site-wide fallback description, kept under 155 characters because
// Docusaurus hands it to every generated page that has none of its own.
const DESCRIPTION = POSITIONING;

// The longer form, for structured data, where length is fine.
const LONG_DESCRIPTION =
  'voix is a technical writing studio in Chișinău, Moldova. We write and translate manuals for software, aviation, industrial equipment and medical devices. We also build accessible documentation sites, review multilingual AI answers and write DORA procedures for financial teams in Luxembourg.';

/* ---------------------------------------------------------- structured data */

function priceSpecification(offer) {
  if (offer.kind === 'from') {
    return {
      '@type': offer.unitText ? 'UnitPriceSpecification' : 'PriceSpecification',
      minPrice: offer.minPrice,
      priceCurrency: 'USD',
      ...(offer.unitText ? {unitText: offer.unitText} : {}),
    };
  }
  return {
    '@type': 'UnitPriceSpecification',
    price: offer.price,
    priceCurrency: 'USD',
    ...(offer.unitCode ? {unitCode: offer.unitCode} : {}),
    unitText: offer.unitText,
  };
}

/**
 * Site-wide structured data. One @graph so every node can cross-reference the
 * others by @id; page-level schema (FAQPage, Service, Article) links back to
 * ORG_ID rather than restating it.
 */
const SITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      email: EMAIL,
      description: LONG_DESCRIPTION,
      slogan: POSITIONING,
      logo: {
        '@type': 'ImageObject',
        '@id': `${SITE_URL}/#logo`,
        url: `${SITE_URL}/img/icon-512.png`,
        contentUrl: `${SITE_URL}/img/icon-512.png`,
        caption: SITE_NAME,
      },
      image: `${SITE_URL}${OG_IMAGE_PATH}`,
      // TODO_ADDRESS, TODO_IDNO, TODO_VAT: add streetAddress, postalCode and
      // the registration identifiers once they are confirmed.
      address: {
        '@type': 'PostalAddress',
        addressLocality: CITY,
        addressCountry: COUNTRY_CODE,
      },
      areaServed: ['United States', 'Luxembourg'],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: EMAIL,
        areaServed: ['US', 'LU'],
        availableLanguage: ['en', 'ro', 'ru'],
      },
      knowsAbout: KNOWS_ABOUT,
      makesOffer: SERVICE_LINES.map((line) => {
        const url = `${SITE_URL}/services/${line.primarySlug}`;
        const primary = SERVICES.find((s) => s.slug === line.primarySlug);
        return {
          '@type': 'Offer',
          url,
          itemOffered: {
            '@type': 'Service',
            name: line.name,
            description: primary?.short,
            url,
            provider: {'@id': ORG_ID},
          },
          ...(line.offer && {priceSpecification: priceSpecification(line.offer)}),
        };
      }),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: DESCRIPTION,
      publisher: {'@id': ORG_ID},
      inLanguage: 'en-US',
    },
  ],
};

/* ------------------------------------------------------------------ sitemap */

const BUILD_DATE = new Date().toISOString().slice(0, 10);

/**
 * Last commit time (ms) of a source file: `git log -1 --format=%cI -- <file>`.
 * null when the file is not committed yet or this is not a git checkout.
 */
function gitLastModified(file) {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', file], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out ? new Date(out).getTime() : null;
  } catch {
    return null;
  }
}

/**
 * Copies the route tree, filling lastUpdatedAt from git for every route that
 * has a source file but no date yet (src/pages routes, blog posts). A null
 * tells the sitemap plugin to skip its own git lookup, which would otherwise
 * warn about every file that is not committed yet.
 */
function withGitDates(routes) {
  return routes.map((route) => {
    const next = {...route};
    if (route.routes) next.routes = withGitDates(route.routes);
    const meta = route.metadata;
    if (meta?.sourceFilePath && meta.lastUpdatedAt === undefined) {
      next.metadata = {...meta, lastUpdatedAt: gitLastModified(meta.sourceFilePath)};
    }
    return next;
  });
}

const newest = (dates) => dates.filter(Boolean).sort().at(-1) ?? null;

/**
 * Allowlists the route map and gives every item a lastmod: docs from the docs
 * plugin, pages and posts from git, the blog index and the generated docs
 * categories from their newest child, anything left from the build date.
 */
async function createSitemapItems({defaultCreateSitemapItems, routes, ...rest}) {
  const items = await defaultCreateSitemapItems({routes: withGitDates(routes), ...rest});
  const kept = items
    .map((item) => ({...item, path: new URL(item.url).pathname}))
    .filter((item) => isSitemapPath(item.path));

  const newestUnder = (prefix) =>
    newest(kept.filter((i) => i.path.startsWith(prefix)).map((i) => i.lastmod));

  return kept.map(({path, ...item}) => {
    let lastmod = item.lastmod;
    if (!lastmod && path === '/blog') lastmod = newestUnder('/blog/');
    if (!lastmod && path.startsWith('/docs')) lastmod = newestUnder(`${path}/`);
    return {...item, ...sitemapRank(path), lastmod: lastmod || BUILD_DATE};
  });
}

/* -------------------------------------------------------------------- fonts */

// static/fonts/fonts.css with comments and indentation stripped, for inlining.
const FONT_FACE_CSS = readFileSync(new URL('./static/fonts/fonts.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s*\n\s*/g, '')
  .trim();

/* ------------------------------------------------------------------- footer */

// Service pages are linked from the footer once they exist, so the footer
// never points at a route that has not been built yet.
const PAGE_EXTENSIONS = ['.js', '.jsx', '.md', '.mdx', '/index.js', '/index.md', '/index.mdx'];
const servicePageExists = (slug) =>
  PAGE_EXTENSIONS.some((ext) => existsSync(`./src/pages/services/${slug}${ext}`));

// Short labels let the service menu stay in two columns on a phone.
const FOOTER_LABELS = {
  'documentation-migration': 'Moving to Git',
  'support-ticket-knowledge-base': 'Help articles',
  'ai-ready-documentation': 'Docs for AI',
  'localization-lqa': 'Translation',
  'docusaurus-development': 'Docs sites',
  'multilingual-ai-evaluation': 'AI evaluation',
  'dora-documentation': 'DORA policies',
  'aviation-documentation': 'Aviation',
  'engineering-documentation': 'Engineering',
  'medical-device-documentation': 'Medical devices',
};

const FOOTER_SERVICE_LINKS = [
  {label: 'All services', to: '/services'},
  ...SERVICE_LINES.filter((l) => servicePageExists(l.primarySlug)).map((l) => ({
    label: FOOTER_LABELS[l.primarySlug] ?? l.name,
    to: `/services/${l.primarySlug}`,
  })),
];

/* -------------------------------------------------------------------- prism */

/**
 * prism-react-renderer applies token colors as inline styles, so CSS cannot
 * override them without `!important`. Patching the theme object instead keeps
 * the fix declarative.
 *
 * Several stock token colors fail WCAG AA against their own code-block
 * background - github's comment gray (#999988) sits at 2.6:1 and vsDark's
 * constant (#646695) at 3.1:1. On a handbook that is largely code samples that
 * is the most-read text on the page, so each one below is replaced with the
 * nearest hue that clears 4.5:1.
 */
function withAccessibleTokens(theme, fixes) {
  return {
    ...theme,
    styles: theme.styles.map((entry) => {
      const fix = fixes.find((f) => f.when(entry.types));
      return fix ? {...entry, style: {...entry.style, color: fix.color}} : entry;
    }),
  };
}

const PRISM_LIGHT = withAccessibleTokens(prismThemes.github, [
  {when: (t) => t.includes('comment'), color: '#6a6558'}, // was #999988, 2.6:1
  {when: (t) => t.includes('attr-value'), color: '#c2185b'}, // was #e3116c, 4.3:1
  {when: (t) => t.includes('entity'), color: '#0a6d6b'}, // was #36acaa, 2.6:1
  {when: (t) => t.includes('atrule'), color: '#0550ae'}, // was #00a4db, 2.6:1
  {when: (t) => t.includes('deleted'), color: '#b31d28'}, // was #d73a49, 4.3:1
]);

const PRISM_DARK = withAccessibleTokens(prismThemes.vsDark, [
  {when: (t) => t.includes('constant'), color: '#9a9ccd'}, // was #646695, 3.1:1
  {when: (t) => t.length === 1 && t[0] === 'punctuation', color: '#9d9d9d'}, // was #808080, 4.2:1
  {when: (t) => t.includes('prolog'), color: '#7ba7dc'}, // was navy on near-black
]);

/* ------------------------------------------------------------------- config */

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: SITE_NAME,
  tagline: POSITIONING,
  favicon: 'img/favicon.ico',

  future: {
    // All v4 flags, except Docusaurus Faster: it needs @docusaurus/faster,
    // which is not installed. mdx1Compat is pinned below for the same reason:
    // v4 would otherwise turn off `<!-- truncate -->` comment support.
    v4: true,
    faster: false,
  },

  url: SITE_URL,
  baseUrl: '/',
  trailingSlash: false,

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    mdx1Compat: {comments: true, admonitions: true, headingIds: true},
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  headTags: [
    // Self-hosted fonts. The @font-face rules from static/fonts/fonts.css are
    // inlined so they cost no extra render-blocking request; the two faces
    // used above the fold are preloaded below.
    {
      tagName: 'style',
      attributes: {},
      innerHTML: FONT_FACE_CSS,
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/dm-sans-latin-standard-normal.woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/hanken-grotesk-400-700-latin.woff2',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {rel: 'icon', type: 'image/png', sizes: '192x192', href: '/img/icon-192.png'},
    },
    {
      tagName: 'link',
      attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/img/apple-touch-icon.png'},
    },
    {
      tagName: 'link',
      attributes: {rel: 'manifest', href: '/site.webmanifest'},
    },
    {
      tagName: 'meta',
      attributes: {name: 'theme-color', content: '#faf8f1'},
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify(SITE_SCHEMA),
    },
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
          showLastUpdateTime: true,
          breadcrumbs: true,
        },
        blog: {
          blogTitle: 'Notes from the studio',
          blogDescription:
            'We write here about the practical business of looking after software documentation, from moving a whole manual to fixing a single broken link.',
          showReadingTime: true,
          postsPerPage: 10,
          blogSidebarTitle: 'Recent guides',
          blogSidebarCount: 8,
          feedOptions: {
            type: ['rss', 'atom'],
            title: 'voix guides for SaaS documentation teams',
            description:
              'Guides on docs-as-code migrations, AI-ready documentation, support knowledge bases and localization.',
            copyright: `Copyright © ${new Date().getFullYear()} voix`,
            xslt: true,
          },
          onInlineTags: 'throw',
          onInlineAuthors: 'throw',
          onUntruncatedBlogPosts: 'throw',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          lastmod: 'date',
          changefreq: 'monthly',
          priority: 0.5,
          // Belt and braces: createSitemapItems allowlists the route map, so
          // listings, archives and author pages never reach the sitemap.
          ignorePatterns: [
            '/blog/tags',
            '/blog/tags/**',
            '/blog/authors',
            '/blog/authors/**',
            '/blog/archive',
            '/blog/page/**',
            '/search',
          ],
          filename: 'sitemap.xml',
          createSitemapItems,
        },
        googleTagManager: {
          containerId: 'GTM-NCHBVPPT',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: OG_IMAGE_PATH.replace(/^\//, ''),
      metadata: [
        {name: 'description', content: DESCRIPTION},
        {
          name: 'keywords',
          content:
            'docs-as-code migration, documentation migration, Confluence to Docusaurus, Zendesk to Docusaurus, support ticket knowledge base, AI-ready documentation, localization and LQA, Docusaurus development, documentation accessibility audit, WCAG 2.2, release notes, multilingual AI evaluation',
        },
        {name: 'author', content: SITE_NAME},
        // twitter:card only. A hard-coded twitter:title/description here would
        // be emitted on every page, and X prefers twitter:* over og:* - so
        // every shared doc or guide would render as the homepage. Left absent,
        // X falls back to og:title/og:description, which Docusaurus sets per
        // page.
        {name: 'twitter:card', content: 'summary_large_image'},
        {property: 'og:type', content: 'website'},
        {property: 'og:site_name', content: SITE_NAME},
        {property: 'og:locale', content: 'en_US'},
      ],
      colorMode: {
        respectPrefersColorScheme: true,
      },
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
      docs: {
        sidebar: {hideable: true, autoCollapseCategories: false},
      },
      navbar: {
        title: SITE_NAME,
        logo: {
          alt: '',
          src: 'img/ink/star.webp',
          width: 23,
          height: 23,
        },
        items: [
          {to: '/services', label: 'Services', position: 'left', className: 'nav-services'},
          {to: '/pricing', label: 'Pricing', position: 'left', className: 'nav-pricing'},
          {to: '/process', label: 'Process', position: 'left', className: 'nav-process'},
          {
            label: 'Resources',
            className: 'nav-resources',
            position: 'left',
            items: [
              {to: '/docs', label: 'Handbook'},
              {to: '/blog', label: 'Guides'},
              {to: '/faq', label: 'FAQ'},
              {to: '/case-studies', label: 'Case studies'},
            ],
          },
          {to: '/about', label: 'About', position: 'left', className: 'nav-about'},
          {
            type: 'custom-contact',
            to: '/contact',
            label: 'Get in touch',
            position: 'right',
            className: 'navbar-cta',
          },
        ],
      },
      footer: {
        style: 'light',
        links: [
          {
            title: 'Services',
            items: FOOTER_SERVICE_LINKS,
          },
          {
            title: 'Resources',
            items: [
              {label: 'Handbook', to: '/docs'},
              {label: 'Guides', to: '/blog'},
              {label: 'FAQ', to: '/faq'},
              {label: 'Case studies', to: '/case-studies'},
              {label: 'RSS feed', href: `${SITE_URL}/blog/rss.xml`},
            ],
          },
          {
            title: 'Studio',
            items: [
              {label: 'About', to: '/about'},
              {label: 'Process', to: '/process'},
              {label: 'Pricing', to: '/pricing'},
              {label: 'Contact', to: '/contact'},
              {label: EMAIL, href: `mailto:${EMAIL}`},
            ],
          },
          {
            title: 'Legal',
            items: [
              {label: 'Privacy & cookies', to: '/privacy'},
              {label: 'Terms of service', to: '/terms'},
              {label: 'Imprint', to: '/imprint'},
              {label: 'Confidentiality', to: '/confidentiality'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} voix · ${CITY}, ${COUNTRY}`,
      },
      prism: {
        theme: PRISM_LIGHT,
        darkTheme: PRISM_DARK,
        additionalLanguages: ['bash', 'diff', 'json', 'yaml'],
      },
    }),
};

export default config;
