/**
 * Wraps the stock blog authors list page (not ejected). Docusaurus generates
 * /blog/authors whenever blog/authors.yml has any author, even though the only
 * author, voix, has `page: false`. The listing is thin, so it is noindex; the
 * route itself stays and remains out of the sitemap.
 */

import React from 'react';
import Head from '@docusaurus/Head';
import BlogAuthorsListPage from '@theme-original/Blog/Pages/BlogAuthorsListPage';

export default function BlogAuthorsListPageWrapper(props) {
  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
      </Head>
      <BlogAuthorsListPage {...props} />
    </>
  );
}
