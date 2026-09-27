/**
 * Wraps the stock MDXPage - it is not ejected, only decorated - so the
 * /services/<slug> landing pages can render full-bleed.
 *
 * The stock component puts every src/pages MDX file inside
 * main.container.container--fluid.margin-vert--lg > .row > .col > article.
 * That frame is right for the legal pages, but a service page is composed of
 * kit Sections that paint edge to edge, like the JS pages. The frame cannot be
 * undone from CSS: with future.v4 cascade layers on, Infima's
 * `.margin-vert--lg { ... !important }` lives in a layer, and a layered
 * !important beats any unlayered one. And the <article> pulls in custom.css's
 * long-form rules (`html.mdx-page article ...`), which restyle kit headings,
 * leads and buttons.
 *
 * So a page whose frontmatter sets `wrapperClassName: servicePage` gets a bare
 * <main> with no container, row, column, margins, article or TOC; its content
 * (src/components/ServicePage) supplies the layout. Its <html> also carries
 * only the wrapper class, not `mdx-page`: that class exists here solely to
 * switch on custom.css's long-form rules, and they would still reach the kit
 * Cards, which render as <article>. Every other MDX page is handed to the
 * original component untouched.
 */

import React from 'react';
import {HtmlClassNameProvider, PageMetadata} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import MDXContent from '@theme/MDXContent';
import ContentVisibility from '@theme/ContentVisibility';
import OriginalMDXPage from '@theme-original/MDXPage';

const FULL_BLEED_CLASS = 'servicePage';

const isFullBleed = (wrapperClassName) =>
  typeof wrapperClassName === 'string' &&
  wrapperClassName.split(/\s+/).includes(FULL_BLEED_CLASS);

export default function MDXPage(props) {
  const {content: MDXPageContent} = props;
  const {metadata, assets} = MDXPageContent;
  const {frontMatter} = metadata;

  if (!isFullBleed(frontMatter.wrapperClassName)) {
    return <OriginalMDXPage {...props} />;
  }

  // Same metadata as the stock component, so the title, description,
  // keywords and og:image are unchanged.
  const {title, description} = metadata;
  const image = assets.image ?? frontMatter.image;

  return (
    <HtmlClassNameProvider className={frontMatter.wrapperClassName}>
      <Layout>
        <PageMetadata
          title={title}
          description={description}
          keywords={frontMatter.keywords}
          image={image}
        />
        <main>
          <ContentVisibility metadata={metadata} />
          <MDXContent>
            <MDXPageContent />
          </MDXContent>
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}
