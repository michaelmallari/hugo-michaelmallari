// Ambient types for the theme's scripts. Hugo compiles TypeScript without checking it;
// `npm run typecheck` (tsc --noEmit) checks it against these declarations.

interface MMHelpers {
  viewportWidth(): number;
  viewportHeight(): number;
  px(n: number): string;
  all(selector: string): NodeListOf<HTMLElement>;
  size(el: HTMLElement, dimension: "width" | "height"): number;
  setSize(el: HTMLElement, dimension: "width" | "height", value: number): void;
  outerHeight(el: HTMLElement): number;
  onReady(fn: () => void): void;
  onResize(fn: () => void): void;
  sizePostCards(): void;
}

interface Window {
  /** Set by functions.ts, read by posts-sticky.ts and posts-category.ts. */
  MM: MMHelpers;
  UpdatePostsStickyLayout?: () => void;
  UpdatePostsCategoryLayout?: () => void;
}

// Hugo's @params module: the site's [params.webapp] values (see layouts/partials/webapp-modal.html).
declare module "@params" {
  export const tenantSubdomain: string;
  export const clientId: string;
  export const apiScope: string;
  export const apiBaseUrl: string;
  export const apiBaseUrlDev: string;
  export const redirectUri: string;
  export const providers: { label: string; domainhint?: string }[];
}
