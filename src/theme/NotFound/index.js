/**
 * Wraps the stock NotFound page (not ejected) to make 404.html do two jobs
 * before showing "Page Not Found":
 *
 *  - Old trailing-slash URLs. The site is served slashless (trailingSlash:
 *    false) and live routes get no /route/index.html stub, so /about/ falls
 *    through to 404.html. The inline script replaces it with /about, keeping
 *    the query string and hash.
 *  - Retired routes, from REMOVED_ROUTES in scripts/routes.mjs. postbuild
 *    already writes static stubs for them; this is the fallback for any form
 *    those stubs miss.
 *
 * The script runs from <head> while the static 404.html is parsed, before the
 * app hydrates (the client router would otherwise match /about/ to /about and
 * never render this component). The effect covers in-app navigation. The page
 * itself is noindex.
 */

import React, {useEffect} from 'react';
import Head from '@docusaurus/Head';
import NotFound from '@theme-original/NotFound';
import {REMOVED_ROUTES} from '@site/scripts/routes.mjs';

/** The slashless or retired-route target for a pathname, or null. */
function redirectTarget(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') || '/' : pathname;
  if (Object.prototype.hasOwnProperty.call(REMOVED_ROUTES, path)) {
    return {path: REMOVED_ROUTES[path], keepQuery: false};
  }
  return path !== pathname ? {path, keepQuery: true} : null;
}

// Same logic as redirectTarget, serialized for the inline <head> script.
const INLINE_REDIRECT = `(function(){var m=${JSON.stringify(REMOVED_ROUTES)};var l=window.location;var p=l.pathname;var t=p.length>1?(p.replace(/\\/+$/,'')||'/'):p;if(Object.prototype.hasOwnProperty.call(m,t)){l.replace(m[t]);}else if(t!==p){l.replace(t+l.search+l.hash);}})();`;

export default function NotFoundWrapper(props) {
  useEffect(() => {
    const target = redirectTarget(window.location.pathname);
    if (!target) return;
    const {search, hash} = window.location;
    window.location.replace(target.keepQuery ? target.path + search + hash : target.path);
  }, []);

  return (
    <>
      <Head>
        <meta name="robots" content="noindex" />
        <script data-voix-redirect="404">{INLINE_REDIRECT}</script>
      </Head>
      <NotFound {...props} />
    </>
  );
}
