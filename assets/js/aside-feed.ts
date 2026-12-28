/*
 * Aside feed: shows 4 random items from an RSS feed in #aside-posts-recent.
 * TypeScript, compiled by Hugo js.Build. Settings come from data attributes that
 * layouts/partials/footer-content.html sets from params.asideUrl and params.utm:
 *   data-feed  the feed URL (any RSS URL; cross-site feeds need CORS)
 *   data-utm   the UTM query string added to each link
 */
(() => {
  'use strict';

  const list = document.getElementById('aside-posts-recent');
  if (!list) return;
  const rssFeed = list.dataset.feed || '/index.xml';
  const utmQuery = list.dataset.utm || '';

  fetch(rssFeed)
    .then((response) => response.text())
    .then((str) => new DOMParser().parseFromString(str, 'text/xml'))
    .then((data) => {
      const items = Array.from(data.querySelectorAll('item'));
      for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
      }
      // Feed text is set with textContent and the href is validated, so feed
      // content can never inject markup or a javascript: URL into the page.
      const lis: HTMLLIElement[] = [];
      items.slice(0, 4).forEach((el) => {
        const originalUrl = el.querySelector('link')?.textContent ?? '';
        const updatedUrl = originalUrl.replace(
          'https://michaelmallari.bitbucket.io/case-study/',
          'https://michaelmallari.substack.com/p/',
        );
        let url: URL;
        try {
          const query = utmQuery ? `${updatedUrl.includes('?') ? '&' : '?'}${utmQuery}` : '';
          url = new URL(`${updatedUrl}${query}`, location.href);
        } catch {
          return;
        }
        if (url.protocol !== 'https:' && url.protocol !== 'http:') return;
        const a = document.createElement('a');
        a.href = url.href;
        a.textContent = el.querySelector('title')?.textContent ?? '';
        const li = document.createElement('li');
        li.appendChild(a);
        lis.push(li);
      });
      list.prepend(...lis);
    })
    .catch(() => {});  // feed unavailable: leave the list empty
})();
