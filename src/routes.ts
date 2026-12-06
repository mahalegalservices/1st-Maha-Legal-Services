import { PUBLISHED_ARTICLES } from './data/articles';
import { BLOG_CATEGORIES } from './data/blogTopics';
import { LOCATIONS_LIST, SERVICES_LIST } from './data/websiteData';

const corePages = [
  { kind: 'home', path: '/' },
  { kind: 'about', path: '/about/' },
  { kind: 'service-areas', path: '/service-areas/' },
  { kind: 'keywords', path: '/keywords/', indexable: false },
  { kind: 'contact', path: '/contact/' },
  { kind: 'faqs', path: '/faqs/' },
  { kind: 'privacy', path: '/privacy-policy/' },
  { kind: 'terms', path: '/terms-and-conditions/' },
  { kind: 'disclaimer', path: '/disclaimer/' },
  { kind: 'blog', path: '/blog/' },
] as const;

type CoreKind = typeof corePages[number]['kind'];

export type SiteRoute = { path: string; indexable: boolean } & (
  | { kind: CoreKind }
  | { kind: 'service'; service: typeof SERVICES_LIST[number] }
  | { kind: 'location'; location: typeof LOCATIONS_LIST[number] }
  | { kind: 'category'; category: typeof BLOG_CATEGORIES[number] }
  | { kind: 'article'; article: typeof PUBLISHED_ARTICLES[number] }
);

export const SITE_ROUTES: SiteRoute[] = [
  ...corePages.map(page => ({ indexable: true, ...page })),
  ...SERVICES_LIST.map(service => ({ kind: 'service' as const, path: service.path, indexable: true, service })),
  ...LOCATIONS_LIST.map(location => ({ kind: 'location' as const, path: location.path, indexable: true, location })),
  ...BLOG_CATEGORIES.map(category => ({
    kind: 'category' as const,
    path: `/blog/category/${category.key}/`,
    indexable: PUBLISHED_ARTICLES.some(article => article.categoryKey === category.key),
    category,
  })),
  ...PUBLISHED_ARTICLES.map(article => ({ kind: 'article' as const, path: `/blog/${article.slug}/`, indexable: true, article })),
];

const routesByPath = new Map(SITE_ROUTES.map(route => [route.path, route]));

export function matchRoute(pathname: string): SiteRoute | undefined {
  if (pathname === '/index.html') return routesByPath.get('/');
  if (pathname.endsWith('/index.html')) return routesByPath.get(pathname.slice(0, -'index.html'.length));
  return routesByPath.get(pathname.endsWith('/') ? pathname : `${pathname}/`);
}
