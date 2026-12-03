import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { SITE_URL, SITEMAP_ROUTES } from './src/config/site';

function siteMetadataPlugin(rawSiteUrl: string): Plugin {
  const siteUrl = rawSiteUrl.trim().replace(/\/+$/, '');
  let outDir = 'dist';
  let isBuild = false;

  return {
    name: 'site-metadata-plugin',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
      isBuild = config.command === 'build';
    },
    buildStart() {
      if (isBuild && !siteUrl) {
        this.warn(
          'SITE_URL (src/config/site.ts) and VITE_SITE_URL are unset — emitting relative URLs in HTML meta, sitemap.xml, and robots.txt. TODO: set VITE_SITE_URL before deploying.'
        );
      }
    },
    transformIndexHtml(html) {
      const originPrefix = siteUrl || '';
      const canonicalHref = siteUrl ? `${siteUrl}/` : null;
      const ogUrl = siteUrl ? `${siteUrl}/` : '/';
      const ogImage = `${originPrefix}/og-image.jpg`;

      let next = html
        .replace(
          /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:url" content="${ogUrl}" />`
        )
        .replace(
          /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:image" content="${ogImage}" />`
        )
        .replace(
          /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:image" content="${ogImage}" />`
        );

      const canonicalTag = canonicalHref
        ? `<link rel="canonical" href="${canonicalHref}" />`
        : '<!-- TODO: Set SITE_URL (src/config/site.ts) or VITE_SITE_URL to emit <link rel="canonical" href="https://.../" /> -->';

      if (/<link\s+rel="canonical"[^>]*\/>/.test(next)) {
        next = next.replace(/<link\s+rel="canonical"[^>]*\/>/, canonicalTag);
      } else {
        next = next.replace('<link rel="icon"', `${canonicalTag}\n    <link rel="icon"`);
      }

      return next;
    },
    closeBundle() {
      if (!isBuild) return;
      const urlEntries = SITEMAP_ROUTES.map((route) => {
        const loc = siteUrl ? (route === '/' ? `${siteUrl}/` : `${siteUrl}${route}`) : route;
        return `  <url><loc>${loc}</loc></url>`;
      }).join('\n');

      const sitemapTodo = siteUrl
        ? ''
        : '<!-- TODO: Set SITE_URL in src/config/site.ts or VITE_SITE_URL at build time for absolute <loc> URLs -->\n';

      const sitemapXml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        sitemapTodo +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        `${urlEntries}\n` +
        `</urlset>\n`;

      const robotsTxt = siteUrl
        ? `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`
        : `# TODO: Set SITE_URL in src/config/site.ts or VITE_SITE_URL at build time to emit Sitemap directive\nUser-agent: *\nAllow: /\n`;

      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8');
      fs.writeFileSync(path.join(outDir, 'robots.txt'), robotsTxt, 'utf8');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const resolvedSiteUrl = env.VITE_SITE_URL || SITE_URL;

  return {
    plugins: [react(), siteMetadataPlugin(resolvedSiteUrl)],
    build: {
      target: 'es2020',
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom', 'react-router-dom'],
            motion: ['gsap'],
          },
        },
      },
    },
  };
});
