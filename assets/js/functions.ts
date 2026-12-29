/*
 * Site-wide layout and navigation (every page). TypeScript, compiled by Hugo js.Build.
 * Plain DOM, no framework, no jQuery.
 *
 * Also defines window.MM: small DOM helpers shared with posts-sticky.ts and
 * posts-category.ts, which load after this file.
 *
 * Sizes follow jQuery's conventions so the layout matches the old scripts:
 * - viewport width/height exclude the scrollbar (documentElement.clientWidth);
 * - size()/setSize() work on the content box, as jQuery's .width()/.height() do,
 *   adjusting for box-sizing: border-box.
 */
(() => {
  'use strict';

  type Dimension = 'width' | 'height';

  const viewportWidth = (): number => document.documentElement.clientWidth;
  const viewportHeight = (): number => document.documentElement.clientHeight;
  const px = (n: number): string => `${n}px`;
  const all = (selector: string): NodeListOf<HTMLElement> =>
    document.querySelectorAll<HTMLElement>(selector);

  // Padding + border along one axis
  function boxExtra(style: CSSStyleDeclaration, dimension: Dimension): number {
    return dimension === 'width'
      ? parseFloat(style.paddingLeft) + parseFloat(style.paddingRight)
        + parseFloat(style.borderLeftWidth) + parseFloat(style.borderRightWidth)
      : parseFloat(style.paddingTop) + parseFloat(style.paddingBottom)
        + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
  }

  // Content-box width or height (jQuery .width() / .height())
  function size(el: HTMLElement, dimension: Dimension): number {
    const style = getComputedStyle(el);
    const extra = boxExtra(style, dimension);
    const value = parseFloat(style[dimension]);
    if (Number.isNaN(value)) {  // e.g. "auto" on an inline element
      return (dimension === 'width' ? el.offsetWidth : el.offsetHeight) - extra;
    }
    return style.boxSizing === 'border-box' ? value - extra : value;
  }

  // Set the content-box width or height (jQuery .width(n) / .height(n))
  function setSize(el: HTMLElement, dimension: Dimension, value: number): void {
    const style = getComputedStyle(el);
    const extra = style.boxSizing === 'border-box' ? boxExtra(style, dimension) : 0;
    el.style[dimension] = px(Math.max(0, value + extra));
  }

  // Border-box height (jQuery .outerHeight())
  const outerHeight = (el: HTMLElement): number =>
    size(el, 'height') + boxExtra(getComputedStyle(el), 'height');

  // Run fn now if the DOM is parsed, otherwise once it is
  function onReady(fn: () => void): void {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn, { once: true });
    } else {
      fn();
    }
  }

  // Run fn on resize, at most once per animation frame, and again after
  // images and fonts finish loading (they change element heights)
  function onResize(fn: () => void): void {
    let queued = false;
    window.addEventListener('resize', () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => { queued = false; fn(); });
    });
    window.addEventListener('load', fn);
  }

  // Post cards (home and section pages): heights proportional to width
  function sizePostCards(): void {
    const ratios: Record<string, number> = {
      '.height-half-width': 0.5,
      '.height-full-width': 1.0,
      '.height-onehalf-width': 1.5,
      '.height-double-width': 2.0,
    };
    for (const [selector, ratio] of Object.entries(ratios)) {
      all(selector).forEach((el) => setSize(el, 'height', size(el, 'width') * ratio));
    }
    all('.height-parent').forEach((el) =>
      setSize(el, 'height', size(el.parentElement as HTMLElement, 'height')));
    all('.post-thumb-arrow').forEach((el) => {
      el.style.marginTop = px(size(el.parentElement as HTMLElement, 'height') - 16);
    });
  }

  window.MM = { viewportWidth, viewportHeight, px, all, size, setSize, outerHeight, onReady, onResize, sizePostCards };

  // Off-canvas menu (up to 1111px wide). While it is open the page underneath
  // is locked in place: <html class="nav-open"> pins <body> at its current
  // scroll position (CSS), so the Menu/Close button stays beside the drawer
  // instead of scrolling away. Closing restores the scroll position.
  let lockedScrollY = 0;

  function setMenuOpen(open: boolean): void {
    const nav = document.querySelector<HTMLElement>('#header #nav');
    const button = document.querySelector<HTMLElement>('#hamburger-menu');
    if (!nav || nav.classList.contains('expanded') === open) return;

    if (open) {
      lockedScrollY = window.scrollY;
      document.body.style.top = px(-lockedScrollY);
    }
    nav.classList.toggle('expanded', open);
    document.documentElement.classList.toggle('nav-open', open);
    if (button) {
      button.classList.toggle('toggle-hamburger-menu-close', open);
      button.setAttribute('aria-expanded', String(open));
    }
    if (!open) {
      document.body.style.top = '';
      window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
    }
  }

  const menuIsOpen = (): boolean =>
    document.querySelector<HTMLElement>('#header #nav')?.classList.contains('expanded') ?? false;

  // Off-canvas navigation: full viewport height, parked just off the right edge
  function updateNavPrimary(): void {
    const nav = document.querySelector<HTMLElement>('#header #nav');
    if (!nav) return;
    nav.style.minHeight = px(viewportHeight());
    nav.style.right = px(-size(nav, 'width'));
  }

  function updateLayout(): void {
    const width = viewportWidth();
    const height = viewportHeight();

    all('#board > div').forEach((el) => {
      el.style.gridAutoRows = `minmax(${width * 0.1875}px, auto)`;
    });
    all('.height-full').forEach((el) => { el.style.minHeight = px(height); });
    all('.height-3-4').forEach((el) => { el.style.minHeight = px(height * 0.75); });
    all('.height-half').forEach((el) => { el.style.minHeight = px(height * 0.5); });
    all('.grid-rectangle').forEach((el) => setSize(el, 'height', size(el, 'width')));

    const pageContainer = document.querySelector<HTMLElement>('#page-container');
    if (pageContainer) {
      all('.container-1-4-width').forEach((el) => setSize(el, 'width', size(pageContainer, 'width') * 0.25));
    }
    all('.vertical-middle').forEach((el) => {
      el.style.marginTop = px((outerHeight(el.parentElement as HTMLElement) - outerHeight(el)) / 2);
    });
    all('.vertical-bottom').forEach((el) => { el.style.bottom = px(-outerHeight(el)); });

    if (width >= 981) {
      const aside = document.querySelector<HTMLElement>('#aside');
      const content = document.querySelector<HTMLElement>('#content');
      const masthead = document.querySelector<HTMLElement>('#masthead');
      if (aside && content) aside.style.width = px(size(content, 'width') * 0.25);
      if (aside && masthead) aside.style.top = px(outerHeight(masthead) * 0.88);
    }

    const navInner = document.querySelector<HTMLElement>('#nav > div');
    if (width <= 1111) {
      navInner?.classList.add('container');
      updateNavPrimary();
    } else {
      navInner?.classList.remove('container');
      setMenuOpen(false);  // desktop width shows the regular navigation
    }
  }

  // The banner slides in once the reader has scrolled past the masthead
  function onScroll(): void {
    const width = viewportWidth();
    const banner = document.querySelector<HTMLElement>('#banner');
    if (banner) {
      const threshold = width <= 677 ? 800 : 1200;
      banner.classList.toggle('expanded', window.scrollY > threshold);
    }
    if (width <= 1111) updateNavPrimary();
  }

  onReady(() => {
    all('.toggle-hamburger-menu').forEach((button) => {
      button.setAttribute('aria-controls', 'nav');
      button.setAttribute('aria-expanded', 'false');
      button.addEventListener('click', () => setMenuOpen(!menuIsOpen()));
    });
    document.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    });
    updateLayout();
  });
  onResize(updateLayout);
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// Charts scale like pictures, so their text shrinks on small screens. Publish each
// chart's shrink factor as --svg-scale; base.css uses it to keep the text readable.
(() => {
  if (!('ResizeObserver' in window)) return;
  const observer = new ResizeObserver((entries) => {
    entries.forEach(({ target }) => {
      target.querySelectorAll<SVGSVGElement>('svg[viewBox]').forEach((svg) => {
        const shown = svg.getBoundingClientRect().width;
        if (shown) svg.style.setProperty('--svg-scale', String(svg.viewBox.baseVal.width / shown));
      });
    });
  });
  // A figure also resizes when its chart is first drawn into it
  document.querySelectorAll('#content-body figure').forEach((figure) => observer.observe(figure));
})();
