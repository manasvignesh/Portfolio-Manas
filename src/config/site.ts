/**
 * Centralized public site origin configuration for SEO metadata and build-time
 * `sitemap.xml` / `robots.txt` generation.
 *
 * TODO: Set `SITE_URL` here (or pass `VITE_SITE_URL` in CI / `.env`) once a
 * production custom domain is live, e.g. `'https://manasvig.dev'`.
 */
export const SITE_URL = '';

export const SITEMAP_ROUTES = [
  '/',
  '/work',
  '/work/breakpoint',
  '/work/pen-fight',
  '/work/vaak',
  '/work/beenhere',
  '/work/chronofix',
  '/work/aara',
  '/work/event-management-system',
  '/work/retrosense',
  '/experiments',
  '/research',
  '/about',
] as const;
