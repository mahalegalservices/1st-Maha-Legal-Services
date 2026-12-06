import assert from 'node:assert/strict';
import { copyFileSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { BUSINESS_CONFIG } from '../src/config/business';
import { matchRoute, SITE_ROUTES } from '../src/routes';
import { prerenderSite } from './prerender';

const output = mkdtempSync(join(tmpdir(), 'maha-seo-'));
const previouslyAdvertised = readFileSync('docs/seo-url-audit.csv', 'utf8').trim().split('\n').slice(1, 46)
  .map(record => record.split(',')[0]);

before(() => {
  copyFileSync('index.html', join(output, 'index.html'));
  prerenderSite(output);
});
after(() => rmSync(output, { force: true, recursive: true }));

const htmlFor = (path: string) => readFileSync(join(output, path.slice(1), 'index.html'), 'utf8');
const captureAll = (value: string, pattern: RegExp) => [...value.matchAll(pattern)].map(match => match[1]);

test('the manifest preserves every previously advertised route', () => {
  assert.equal(previouslyAdvertised.length, 45);
  assert.equal(new Set(previouslyAdvertised).size, 45);
  for (const path of previouslyAdvertised) assert.equal(matchRoute(path)?.path, path);
});

for (const path of previouslyAdvertised) {
  test(`static content, canonical and schema for ${path}`, () => {
    const route = matchRoute(path);
    assert.ok(route);
    assert.equal(matchRoute(path === '/' ? '/index.html' : path.slice(0, -1)), route);
    assert.equal(matchRoute(`${path}index.html`), route);

    const html = htmlFor(path);
    const canonical = `${BUSINESS_CONFIG.primaryDomain}${path}`;
    assert.equal(captureAll(html, /<title>([^<]+)<\/title>/g).length, 1);
    assert.deepEqual(captureAll(html, /<link rel="canonical" href="([^"]+)"/g), [canonical]);
    assert.deepEqual(captureAll(html, /property="og:url" content="([^"]+)"/g), [canonical]);
    assert.deepEqual(captureAll(html, /name="robots" content="([^"]+)"/g), [route.indexable ? 'index, follow' : 'noindex, follow']);
    assert.equal(captureAll(html, /<h1\b[^>]*>([\s\S]*?)<\/h1>/g).length, 1);
    assert.match(html, /id="root" data-prerendered>/);
    assert.doesNotMatch(html, /hreflang=|Page Not Found<\/h1>/);

    const scripts = captureAll(html, /type="application\/ld\+json">([^<]+)<\/script>/g);
    assert.equal(scripts.length, 1);
    const schema: { '@type': string }[] = JSON.parse(scripts[0])['@graph'];
    assert.equal(schema.filter(item => item['@type'] === 'Organization').length, 1);
    if (path !== '/') {
      assert.match(html, /aria-label="Breadcrumb"/);
      assert.ok(schema.some(item => item['@type'] === 'BreadcrumbList'));
    }
    if (route.kind === 'article') assert.ok(schema.some(item => item['@type'] === 'BlogPosting'));
    if (route.kind === 'location' || route.kind === 'service') assert.ok(schema.some(item => item['@type'] === 'Service'));
  });
}

test('published pages have distinct titles and descriptions and crawlable links', () => {
  const html = SITE_ROUTES.map(route => htmlFor(route.path));
  for (const pattern of [/<title>([^<]+)<\/title>/g, /name="description" content="([^"]+)"/g]) {
    assert.equal(new Set(html.flatMap(page => captureAll(page, pattern))).size, SITE_ROUTES.length);
  }
  const hrefs = new Set(html.flatMap(page => captureAll(page, /<a\s[^>]*href="(\/[^"#?]*)/g)));
  for (const path of hrefs) assert.ok(path === '/sitemap.xml' || matchRoute(path), `Broken internal link: ${path}`);
  for (const route of SITE_ROUTES) assert.ok(hrefs.has(route.path), `Missing crawlable link: ${route.path}`);
});

test('sitemap includes only indexable canonical pages and robots points to HTTPS', () => {
  const sitemap = readFileSync(join(output, 'sitemap.xml'), 'utf8');
  assert.deepEqual(captureAll(sitemap, /<loc>(.*?)<\/loc>/g), SITE_ROUTES.filter(route => route.indexable)
    .map(route => `${BUSINESS_CONFIG.primaryDomain}${route.path}`));
  assert.match(readFileSync('public/robots.txt', 'utf8'), new RegExp(`Sitemap: ${BUSINESS_CONFIG.primaryDomain}/sitemap\\.xml`));
  assert.doesNotMatch(sitemap, /<lastmod>/);
});

test('unknown paths are not generated and the custom 404 is not indexable', () => {
  for (const path of ['/missing/', '/locations/missing/', '/blog/unpublished/', '/blog/category/invalid/', '/locations/vas/ai/']) {
    assert.equal(matchRoute(path), undefined);
    assert.throws(() => htmlFor(path), { code: 'ENOENT' });
  }
  const html = readFileSync(join(output, '404.html'), 'utf8');
  assert.match(html, /Page Not Found/);
  assert.match(html, /name="robots" content="noindex, follow"/);
  assert.doesNotMatch(html, /rel="canonical"|property="og:url"/);
});
