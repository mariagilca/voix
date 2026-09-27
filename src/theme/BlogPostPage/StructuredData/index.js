/**
 * Replaces the stock BlogPostPage/StructuredData (same output, two fields
 * changed). Docusaurus builds `author` from blog/authors.yml as a Person node;
 * every guide is published by the studio, so author and publisher are both
 * the voix Organization, cross-referenced by @id to the site-wide graph.
 */

import React from 'react';
import Head from '@docusaurus/Head';
import {useBlogPostStructuredData} from '@docusaurus/plugin-content-blog/client';
import {ORGANIZATION_REF} from '@site/src/site.mjs';

export default function BlogPostStructuredData() {
  const structuredData = {
    ...useBlogPostStructuredData(),
    author: ORGANIZATION_REF,
    publisher: ORGANIZATION_REF,
  };
  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(structuredData).replace(/</g, '\\u003c')}
      </script>
    </Head>
  );
}
