import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { renderToStaticMarkup, renderToString } from 'react-dom/server';
import App from '../src/App';
import { StaticSEOHead } from '../src/components/SEOManager';
import { BUSINESS_CONFIG } from '../src/config/business';
import { SITE_ROUTES, type SiteRoute } from '../src/routes';

const titleSlot = '<title>Maha Legal Services</title>';
const bodySlot = '<div id="root"></div>';

export function renderPage(template: string, route?: SiteRoute) {
  if (!template.includes(titleSlot) || !template.includes(bodySlot)) {
    throw new Error('Prerender template is missing its title or root element.');
  }
  const head = renderToStaticMarkup(<StaticSEOHead route={route} />);
  const markup = renderToString(<App initialPath={route?.path ?? '/404.html'} />);
  return template.replace(titleSlot, () => head).replace(bodySlot, () => `<div id="root" data-prerendered>${markup}</div>`);
}

export function prerenderSite(outputDirectory: string) {
  const template = readFileSync(join(outputDirectory, 'index.html'), 'utf8');
  const paths = SITE_ROUTES.map(route => route.path);
  if (new Set(paths).size !== paths.length || paths.some(path => !/^\/(?:[a-z0-9-]+\/)*$/.test(path))) {
    throw new Error('Static routes must have unique, safe, trailing-slash paths.');
  }

  for (const route of SITE_ROUTES) {
    const outputPath = join(outputDirectory, route.path.slice(1), 'index.html');
    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, renderPage(template, route));
  }
  writeFileSync(join(outputDirectory, '404.html'), renderPage(template));

  const sitemapEntries = SITE_ROUTES.filter(route => route.indexable)
    .map(route => `  <url><loc>${BUSINESS_CONFIG.primaryDomain}${route.path}</loc></url>`);
  writeFileSync(join(outputDirectory, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries,
    '</urlset>',
    '',
  ].join('\n'));
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  prerenderSite(resolve(process.argv[2] ?? 'dist'));
}
