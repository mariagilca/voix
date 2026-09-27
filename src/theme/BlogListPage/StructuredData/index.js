/**
 * Replaces the stock BlogListPage/StructuredData so the Blog node and each
 * BlogPosting in it credit the voix Organization instead of a Person built
 * from blog/authors.yml. Mirrors src/theme/BlogPostPage/StructuredData.
 */

import React from 'react';
import Head from '@docusaurus/Head';
import {useBlogListPageStructuredData} from '@docusaurus/plugin-content-blog/client';
import {ORGANIZATION_REF} from '@site/src/site.mjs';

export default function BlogListPageStructuredData(props) {
  const data = useBlogListPageStructuredData(props);
  const structuredData = {
    ...data,
    publisher: ORGANIZATION_REF,
    blogPost: (data.blogPost || []).map((post) => ({
      ...post,
      author: ORGANIZATION_REF,
      publisher: ORGANIZATION_REF,
    })),
  };
  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify(structuredData).replace(/</g, '\\u003c')}
      </script>
    </Head>
  );
}
