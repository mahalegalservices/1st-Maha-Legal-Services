import React, { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';
import { GENERAL_FAQS } from '../data/websiteData';
import type { BreadcrumbItem, FaqItem } from '../utils/seo';
import type { SiteRoute } from '../routes';

export interface RouteSEOConfig {
  title: string;
  description: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  articleSchema?: {
    headline: string;
    description: string;
    datePublished: string;
    dateModified: string;
    authorName: string;
  };
  faqs?: FaqItem[];
  geoPlacename?: string;
}

const DEFAULT_SHARE_IMAGE = `${BUSINESS_CONFIG.primaryDomain}/og-share-card.png`;

/**
 * Resolves comprehensive SEO metadata configuration for any given application route.
 * Every core page, service page, and local SEO landing page has unique, hand-crafted metadata.
 */
export function getRouteSEO(route?: SiteRoute): RouteSEOConfig {
  // 1. Home — /
  if (route?.kind === 'home') {
    return {
      title: 'Maha Legal Services | Maharashtra Leave & License & Rent Agreement Assistance',
      description: 'Independent assistance for Leave & License and rental agreements in Maharashtra. Online drafting, biometric coordination, and stamp duty guidance.',
      keywords: 'Maharashtra Leave and License Agreement, online rent agreement Maharashtra, rent agreement registration assistance, stamp duty calculator Maharashtra, doorstep biometric rent agreement',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [{ name: 'Home', url: '/' }],
      faqs: GENERAL_FAQS
    };
  }

  // 2. About Us — /about
  if (route?.kind === 'about') {
    return {
      title: 'About Us | Maha Legal Services - Maharashtra Rental Documentation',
      description: 'Learn about Maha Legal Services, an independent private service provider facilitating Maharashtra Leave & License agreements, e-registration, and biometrics.',
      keywords: 'about Maha Legal Services, private rent agreement documentation Maharashtra, Leave and License process assistance, rent agreement assistance Mumbai Thane',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'About Us', url: '/about/' }
      ]
    };
  }

  // 3. Service Areas Directory — /service-areas
  if (route?.kind === 'service-areas') {
    return {
      title: 'Service Areas in Maharashtra | Maha Legal Services Coverage',
      description: 'Explore Leave & License documentation assistance across Mumbai, Thane, Vasai-Virar, Mira Road, Borivali, Andheri, Naigaon East, and Palghar.',
      keywords: 'Leave and License service areas Maharashtra, rent agreement Mumbai, rent agreement Thane, rent agreement Vasai Virar, rent agreement Mira Road, rent agreement Borivali',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Service Areas', url: '/service-areas/' }
      ]
    };
  }

  // 3B. Keyword Directory & Search Index — /keywords
  if (route?.kind === 'keywords') {
    return {
      title: 'Maharashtra Rental Documentation Keyword Directory | Maha Legal Services',
      description: 'Explore rental documentation topics and find related agreement services and guides for Maharashtra.',
      keywords: 'Maharashtra rent agreement keywords, Leave and License search index, Mumbai rent agreement directory, Thane sub registrar queries, Vasai Virar rent agreement guide',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Keyword Directory', url: '/keywords/' }
      ]
    };
  }

  // 4. Contact Us — /contact
  if (route?.kind === 'contact') {
    return {
      title: 'Contact Us | Maha Legal Services - Maharashtra Rental Assistance',
      description: 'Contact Maha Legal Services for Leave & License and rental agreement assistance in Maharashtra. WhatsApp enquiries, form submissions, and appointment bookings.',
      keywords: 'contact Maha Legal Services, Leave and License appointment Maharashtra, rent agreement WhatsApp enquiry, rent agreement office hours',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Contact Us', url: '/contact/' }
      ]
    };
  }

  // 5. Frequently Asked Questions — /faqs
  if (route?.kind === 'faqs') {
    return {
      title: 'Frequently Asked Questions | Maharashtra Leave & License Rules',
      description: 'Frequently asked questions regarding Maharashtra Leave & License agreements, e-registration rules, stamp duty calculations, and biometric coordination.',
      keywords: 'Maharashtra rent agreement FAQs, Leave and License registration rules, Section 55 Maharashtra Rent Control Act, stamp duty formula Article 36A',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'FAQs', url: '/faqs/' }
      ],
      faqs: GENERAL_FAQS
    };
  }

  // 6. Privacy Policy — /privacy-policy
  if (route?.kind === 'privacy') {
    return {
      title: 'Privacy Policy | Maha Legal Services Maharashtra',
      description: 'Privacy Policy of Maha Legal Services. Details on how contact information is handled and our strict non-retention of sensitive Aadhaar biometric records.',
      keywords: 'privacy policy Maha Legal Services, biometric data protection, DPDP Act compliance India, rental agreement data privacy',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Privacy Policy', url: '/privacy-policy/' }
      ]
    };
  }

  // 7. Terms & Conditions — /terms-and-conditions
  if (route?.kind === 'terms') {
    return {
      title: 'Terms & Conditions | Maha Legal Services Maharashtra',
      description: 'Terms and conditions governing Leave & License documentation and procedural assistance provided by Maha Legal Services.',
      keywords: 'terms and conditions Maha Legal Services, rental documentation service agreement, statutory government fee terms, cancellation terms',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Terms & Conditions', url: '/terms-and-conditions/' }
      ]
    };
  }

  // 8. Disclaimer — /disclaimer
  if (route?.kind === 'disclaimer') {
    return {
      title: 'Legal Disclaimer | Maha Legal Services Maharashtra',
      description: 'Official legal disclaimer for Maha Legal Services: independent private provider status, non-government declaration, and statutory fee guidance.',
      keywords: 'legal disclaimer Maha Legal Services, independent private legal documentation service, non government entity disclosure, no legal advice warranty',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Legal Disclaimer', url: '/disclaimer/' }
      ]
    };
  }

  // 9. Local SEO Landing Pages (/locations/:slug)
  if (route?.kind === 'location') {
    const { location } = route;
    return {
      title: `Leave & License Agreement in ${location.name} | Maha Legal Services`,
      description: `Assistance with Leave & License and rental agreements in ${location.name}. Online drafting, stamp duty calculation, and biometric appointment coordination.`,
      keywords: `Leave and License ${location.name}, rent agreement ${location.name}, registered rent agreement ${location.name}, doorstep biometric ${location.name}, Sub Registrar ${location.name}`,
      ogType: 'website',
      geoPlacename: `${location.name}, Maharashtra, India`,
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Service Areas', url: '/service-areas/' },
        { name: location.name, url: location.path }
      ],
      serviceSchema: {
        name: `Leave & License Agreement Assistance in ${location.name}`,
        description: `Procedural facilitation, drafting, and biometric appointment coordination for rental agreements in ${location.name}, Maharashtra.`,
        serviceType: 'Legal Document Assistance'
      },
      faqs: location.faqs
    };
  }

  // 10. Service Pages (e.g. /leave-and-license-agreement/)
  if (route?.kind === 'service') {
    const { service } = route;
    return {
      title: `${service.title} | Maha Legal Services`,
      description: service.metaDescription,
      keywords: `${service.shortTitle} Maharashtra, rent agreement registration assistance, ${service.title}, e registration assistance, stamp duty calculator`,
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: service.shortTitle, url: service.path }
      ],
      serviceSchema: {
        name: service.title,
        description: service.summary,
        serviceType: 'Legal Document Assistance'
      },
      faqs: service.faqs
    };
  }

  // 10B. Blog Root Directory (/blog/)
  if (route?.kind === 'blog') {
    return {
      title: 'Maharashtra Leave & License Guides & 120+ Topic Knowledge Base | Maha Legal Services',
      description: 'Authoritative guides on Maharashtra Leave & License agreements, Section 55 registration, 0.25% stamp duty calculations, biometric procedures, and local rules.',
      keywords: 'Maharashtra Leave and License blog, rent agreement guide Maharashtra, stamp duty calculation blog, biometric verification guide, Naigaon Mira Road rent agreement',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Blog & Guides', url: '/blog/' }
      ]
    };
  }

  // 10C. Blog Category Listing (/blog/category/:categoryKey/)
  if (route?.kind === 'category') {
    const { category } = route;
    return {
      title: `${category.name} Guides | Maharashtra Leave & License | Maha Legal Services`,
      description: `Authoritative articles and procedural advice on ${category.name} for Maharashtra rental agreements under the Maharashtra Rent Control Act 1999.`,
      keywords: `${category.name} Maharashtra, Leave and License ${category.name}, rent agreement category ${category.name}, Section 55 Maharashtra`,
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Blog & Guides', url: '/blog/' },
        { name: category.name, url: `/blog/category/${category.key}/` }
      ]
    };
  }

  // 10D. Individual Blog Article (/blog/:slug/)
  if (route?.kind === 'article') {
    const { article } = route;
    return {
      title: `${article.title} | Maha Legal Services`,
      description: article.metaDescription,
      keywords: `${article.primaryKeyword}, ${article.secondaryKeywords.join(', ')}`,
      ogType: 'article',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Blog & Guides', url: '/blog/' },
        { name: `Category ${article.categoryCode}: ${article.categoryName}`, url: `/blog/category/${article.categoryKey}/` },
        { name: article.title, url: `/blog/${article.slug}/` }
      ],
      articleSchema: {
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedDate,
        dateModified: article.lastUpdatedDate,
        authorName: article.author.name
      },
      faqs: article.faqs
    };
  }

  // 11. Fallback: 404 Not Found
  return {
    title: 'Page Not Found (404) | Maha Legal Services',
    description: 'The requested page could not be found. Explore Maharashtra Leave & License and rental agreement assistance services.',
  };
}

type HeadTag = [attribute: 'name' | 'property', key: string, content: string];

export function getPageHead(route?: SiteRoute) {
  const config = getRouteSEO(route);
  const canonical = route ? `${BUSINESS_CONFIG.primaryDomain}${route.path}` : undefined;
  const image = config.ogImage || DEFAULT_SHARE_IMAGE;
  const tags: HeadTag[] = [
    ['name', 'description', config.description],
    ['name', 'robots', route?.indexable ? 'index, follow' : 'noindex, follow'],
    ['name', 'author', BUSINESS_CONFIG.name],
    ['name', 'keywords', config.keywords ?? ''],
    ['name', 'geo.region', 'IN-MH'],
    ['name', 'geo.placename', config.geoPlacename ?? 'Maharashtra, India'],
    ['property', 'og:type', config.ogType ?? 'website'],
    ['property', 'og:title', config.title],
    ['property', 'og:description', config.description],
    ['property', 'og:site_name', BUSINESS_CONFIG.name],
    ['property', 'og:locale', 'en_IN'],
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', 'Maha Legal Services – Maharashtra Leave & License documentation assistance'],
    ['property', 'og:url', canonical ?? ''],
    ['name', 'twitter:card', 'summary_large_image'],
    ['name', 'twitter:title', config.title],
    ['name', 'twitter:description', config.description],
    ['name', 'twitter:image', image],
    ['name', 'twitter:image:alt', 'Maha Legal Services – Maharashtra Leave & License documentation assistance'],
  ];
  const organizationId = `${BUSINESS_CONFIG.primaryDomain}/#organization`;
  const organization = { '@id': organizationId };
  const graph: object[] = route ? [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: BUSINESS_CONFIG.name,
      url: `${BUSINESS_CONFIG.primaryDomain}/`,
      description: BUSINESS_CONFIG.tagline,
      ...(BUSINESS_CONFIG.verifiedPhoneAvailable ? { telephone: BUSINESS_CONFIG.phoneDisplay } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': `${BUSINESS_CONFIG.primaryDomain}/#website`,
      name: BUSINESS_CONFIG.name,
      url: `${BUSINESS_CONFIG.primaryDomain}/`,
      inLanguage: 'en-IN',
      publisher: organization,
    },
  ] : [];
  if (config.breadcrumbs && config.breadcrumbs.length > 1) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: config.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem', position: index + 1, name: crumb.name,
        item: new URL(crumb.url, BUSINESS_CONFIG.primaryDomain).href,
      })),
    });
  }
  if (config.serviceSchema) {
    graph.push({
      '@type': 'Service',
      ...config.serviceSchema,
      url: canonical,
      provider: organization,
      areaServed: { '@type': 'AdministrativeArea', name: route?.kind === 'location' ? route.location.name : 'Maharashtra' },
    });
  }
  if (config.articleSchema) {
    const { authorName, ...article } = config.articleSchema;
    graph.push({
      '@type': 'BlogPosting',
      ...article,
      author: authorName === BUSINESS_CONFIG.name ? organization : { '@type': 'Organization', name: authorName },
      publisher: organization,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
    });
  }
  if (config.faqs?.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: config.faqs.map(faq => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    });
  }
  const jsonLd = graph.length
    ? JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')
    : undefined;
  return { title: config.title, canonical, tags, jsonLd };
}

export function StaticSEOHead({ route }: { route?: SiteRoute }) {
  const { title, canonical, tags, jsonLd } = getPageHead(route);
  return <>
    <title>{title}</title>
    {canonical && <link rel="canonical" href={canonical} />}
    {tags.filter(([, , content]) => content).map(([attribute, key, content]) => (
      <meta key={key} {...{ [attribute]: key, content }} />
    ))}
    {jsonLd && <script id="dynamic-jsonld" type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />}
  </>;
}

export function applyRouteSEO(route?: SiteRoute) {
  const { title, canonical, tags, jsonLd } = getPageHead(route);
  document.title = title;
  for (const [attribute, key, content] of tags) {
    const meta = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!content) {
      meta?.remove();
    } else if (meta) {
      meta.setAttribute('content', content);
    } else {
      const next = document.createElement('meta');
      next.setAttribute(attribute, key);
      next.content = content;
      document.head.append(next);
    }
  }

  const existingLink = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) {
    const link = existingLink ?? document.createElement('link');
    link.rel = 'canonical';
    link.href = canonical;
    if (!existingLink) document.head.append(link);
  } else {
    existingLink?.remove();
  }

  const existingScript = document.getElementById('dynamic-jsonld');
  if (jsonLd) {
    const script = existingScript ?? document.createElement('script');
    script.id = 'dynamic-jsonld';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = jsonLd;
    if (!existingScript) document.head.append(script);
  } else {
    existingScript?.remove();
  }
}

export function SEOManager({ route }: { route?: SiteRoute }) {
  useEffect(() => { applyRouteSEO(route); }, [route]);
  return null;
}
