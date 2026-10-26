import React, { useEffect } from 'react';
import { BUSINESS_CONFIG } from '../config/business';
import { SERVICES_LIST, LOCATIONS_LIST, GENERAL_FAQS } from '../data/websiteData';
import { BreadcrumbItem, FaqItem } from '../utils/seo';
import { BLOG_CATEGORIES } from '../data/blogTopics';
import { getPublishedArticleBySlug } from '../data/articles';

export interface RouteSEOConfig {
  title: string;
  description: string;
  canonicalPath: string;
  keywords?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  robots?: 'index, follow' | 'noindex, follow';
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

const DEFAULT_SHARE_IMAGE = `${BUSINESS_CONFIG.primaryDomain}/og-share-card.svg`;

/**
 * Resolves comprehensive SEO metadata configuration for any given application route.
 * Every core page, service page, and local SEO landing page has unique, hand-crafted metadata.
 */
export function getRouteSEO(pathname: string): RouteSEOConfig {
  let cleanPath = pathname || '/';
  if (!cleanPath.startsWith('/')) cleanPath = `/${cleanPath}`;
  if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
    cleanPath = cleanPath.slice(0, -1);
  }

  // 1. Home — /
  if (cleanPath === '' || cleanPath === '/') {
    return {
      title: 'Maha Legal Services | Maharashtra Leave & License & Rent Agreement Assistance',
      description: 'Independent assistance for Leave & License and rental agreements in Maharashtra. Online drafting, biometric coordination, and stamp duty guidance.',
      canonicalPath: '/',
      keywords: 'Maharashtra Leave and License Agreement, online rent agreement Maharashtra, rent agreement registration assistance, stamp duty calculator Maharashtra, doorstep biometric rent agreement',
      ogType: 'website',
      geoPlacename: 'Maharashtra, India',
      breadcrumbs: [{ name: 'Home', url: '/' }],
      faqs: GENERAL_FAQS
    };
  }

  // 2. About Us — /about
  if (cleanPath === '/about') {
    return {
      title: 'About Us | Maha Legal Services - Maharashtra Rental Documentation',
      description: 'Learn about Maha Legal Services, an independent private service provider facilitating Maharashtra Leave & License agreements, e-registration, and biometrics.',
      canonicalPath: '/about/',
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
  if (cleanPath === '/service-areas') {
    return {
      title: 'Service Areas in Maharashtra | Maha Legal Services Coverage',
      description: 'Explore Leave & License documentation assistance across Mumbai, Thane, Vasai-Virar, Mira Road, Borivali, Andheri, Naigaon East, and Palghar.',
      canonicalPath: '/service-areas/',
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
  if (cleanPath === '/keywords') {
    return {
      title: 'Maharashtra Rental Documentation Keyword Directory | Maha Legal Services',
      description: 'Directory of 6,300+ indexed Leave and License search queries across 35+ Maharashtra micro-markets, sub-registrar offices, and stamp duty topics.',
      canonicalPath: '/keywords/',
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
  if (cleanPath === '/contact') {
    return {
      title: 'Contact Us | Maha Legal Services - Maharashtra Rental Assistance',
      description: 'Contact Maha Legal Services for Leave & License and rental agreement assistance in Maharashtra. WhatsApp enquiries, form submissions, and appointment bookings.',
      canonicalPath: '/contact/',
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
  if (cleanPath === '/faqs') {
    return {
      title: 'Frequently Asked Questions | Maharashtra Leave & License Rules',
      description: 'Frequently asked questions regarding Maharashtra Leave & License agreements, e-registration rules, stamp duty calculations, and biometric coordination.',
      canonicalPath: '/faqs/',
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
  if (cleanPath === '/privacy-policy') {
    return {
      title: 'Privacy Policy | Maha Legal Services Maharashtra',
      description: 'Privacy Policy of Maha Legal Services. Details on how contact information is handled and our strict non-retention of sensitive Aadhaar biometric records.',
      canonicalPath: '/privacy-policy/',
      keywords: 'privacy policy Maha Legal Services, biometric data protection, DPDP Act compliance India, rental agreement data privacy',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Privacy Policy', url: '/privacy-policy/' }
      ]
    };
  }

  // 7. Terms & Conditions — /terms-and-conditions
  if (cleanPath === '/terms-and-conditions') {
    return {
      title: 'Terms & Conditions | Maha Legal Services Maharashtra',
      description: 'Terms and conditions governing Leave & License documentation and procedural assistance provided by Maha Legal Services.',
      canonicalPath: '/terms-and-conditions/',
      keywords: 'terms and conditions Maha Legal Services, rental documentation service agreement, statutory government fee terms, cancellation terms',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Terms & Conditions', url: '/terms-and-conditions/' }
      ]
    };
  }

  // 8. Disclaimer — /disclaimer
  if (cleanPath === '/disclaimer') {
    return {
      title: 'Legal Disclaimer | Maha Legal Services Maharashtra',
      description: 'Official legal disclaimer for Maha Legal Services: independent private provider status, non-government declaration, and statutory fee guidance.',
      canonicalPath: '/disclaimer/',
      keywords: 'legal disclaimer Maha Legal Services, independent private legal documentation service, non government entity disclosure, no legal advice warranty',
      ogType: 'website',
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Legal Disclaimer', url: '/disclaimer/' }
      ]
    };
  }

  // 9. Local SEO Landing Pages (/locations/:slug)
  if (cleanPath.startsWith('/locations/')) {
    const locSlug = cleanPath.replace('/locations/', '').replace(/\//g, '');
    const location = LOCATIONS_LIST.find((loc) => loc.slug === locSlug);

    if (location) {
      return {
        title: `Leave & License Agreement in ${location.name} | Maha Legal Services`,
        description: `Assistance with Leave & License and rental agreements in ${location.name}. Online drafting, stamp duty calculation, and biometric appointment coordination.`,
        canonicalPath: location.path,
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
  }

  // 10. Service Pages (e.g. /leave-and-license-agreement/)
  const serviceSlug = cleanPath.replace('/', '');
  const service = SERVICES_LIST.find((s) => s.slug === serviceSlug);

  if (service) {
    return {
      title: `${service.title} | Maha Legal Services`,
      description: service.metaDescription,
      canonicalPath: service.path,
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
  if (cleanPath === '/blog') {
    return {
      title: 'Maharashtra Leave & License Guides & 120+ Topic Knowledge Base | Maha Legal Services',
      description: 'Authoritative guides on Maharashtra Leave & License agreements, Section 55 registration, 0.25% stamp duty calculations, biometric procedures, and local rules.',
      canonicalPath: '/blog/',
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
  if (cleanPath.startsWith('/blog/category/')) {
    const categoryKey = cleanPath.replace('/blog/category/', '').replace(/\//g, '');
    const category = BLOG_CATEGORIES.find(c => c.key === categoryKey);

    if (category) {
      return {
        title: `${category.name} Guides | Maharashtra Leave & License | Maha Legal Services`,
        description: `Authoritative articles and procedural advice on ${category.name} for Maharashtra rental agreements under the Maharashtra Rent Control Act 1999.`,
        canonicalPath: `/blog/category/${category.key}/`,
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
  }

  // 10D. Individual Blog Article (/blog/:slug/)
  if (cleanPath.startsWith('/blog/')) {
    const articleSlug = cleanPath.replace('/blog/', '').replace(/\//g, '');
    const article = getPublishedArticleBySlug(articleSlug);

    if (article) {
      return {
        title: `${article.title} | Maha Legal Services`,
        description: article.metaDescription,
        canonicalPath: `/blog/${article.slug}/`,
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
  }

  // 11. Fallback: 404 Not Found
  return {
    title: 'Page Not Found (404) | Maha Legal Services',
    description: 'The requested page could not be found. Explore Maharashtra Leave & License and rental agreement assistance services.',
    canonicalPath: '/404/',
    robots: 'noindex, follow',
    breadcrumbs: [
      { name: 'Home', url: '/' },
      { name: 'Not Found', url: '/404/' }
    ]
  };
}

/**
 * Directly injects and synchronizes all document head metadata for the specified route.
 */
export function applyRouteSEO(pathname: string): RouteSEOConfig {
  if (typeof document === 'undefined') {
    return getRouteSEO(pathname);
  }

  const config = getRouteSEO(pathname);
  const cleanPath = config.canonicalPath.startsWith('/') ? config.canonicalPath : `/${config.canonicalPath}`;
  const canonicalUrl = `${BUSINESS_CONFIG.primaryDomain}${cleanPath === '/' ? '/' : cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`}`;

  // 1. Document Title
  document.title = config.title;

  // Helper to upsert a meta tag by attribute name
  const upsertMeta = (attrName: 'name' | 'property', attrValue: string, content: string) => {
    let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  // 2. Standard Meta Tags
  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'robots', config.robots || 'index, follow');
  if (config.keywords) {
    upsertMeta('name', 'keywords', config.keywords);
  }
  upsertMeta('name', 'author', BUSINESS_CONFIG.name);
  upsertMeta('name', 'geo.region', 'IN-MH');
  upsertMeta('name', 'geo.placename', config.geoPlacename || 'Maharashtra, India');

  // 3. Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // 4. Open Graph Tags
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:site_name', BUSINESS_CONFIG.name);
  upsertMeta('property', 'og:type', config.ogType || 'website');
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:image', config.ogImage || DEFAULT_SHARE_IMAGE);
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('property', 'og:image:alt', `${config.title} - ${BUSINESS_CONFIG.name}`);

  // 5. Twitter Card Tags
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', config.ogImage || DEFAULT_SHARE_IMAGE);

  // 6. JSON-LD Structured Data
  let jsonLdEl = document.getElementById('dynamic-jsonld');
  if (!jsonLdEl) {
    jsonLdEl = document.createElement('script');
    jsonLdEl.setAttribute('id', 'dynamic-jsonld');
    jsonLdEl.setAttribute('type', 'application/ld+json');
    document.head.appendChild(jsonLdEl);
  }

  const structuredDataList: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "LegalService",
      "@id": `${BUSINESS_CONFIG.primaryDomain}/#organization`,
      "name": BUSINESS_CONFIG.name,
      "description": BUSINESS_CONFIG.tagline,
      "url": BUSINESS_CONFIG.primaryDomain,
      "telephone": BUSINESS_CONFIG.phoneDisplay || "+91-98205-16670",
      "priceRange": "₹₹",
      "areaServed": {
        "@type": "State",
        "name": "Maharashtra"
      },
      "serviceType": "Leave and License Agreement Documentation and Biometric Coordination Assistance",
      "provider": {
        "@type": "Organization",
        "name": BUSINESS_CONFIG.name,
        "url": BUSINESS_CONFIG.primaryDomain
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${BUSINESS_CONFIG.primaryDomain}/#website`,
      "name": BUSINESS_CONFIG.name,
      "url": BUSINESS_CONFIG.primaryDomain,
      "inLanguage": "en-IN"
    }
  ];

  if (config.articleSchema) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": config.articleSchema.headline,
      "description": config.articleSchema.description,
      "datePublished": config.articleSchema.datePublished,
      "dateModified": config.articleSchema.dateModified,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `${BUSINESS_CONFIG.primaryDomain}${config.canonicalPath}`
      },
      "author": {
        "@type": "Organization",
        "name": config.articleSchema.authorName || BUSINESS_CONFIG.name,
        "url": BUSINESS_CONFIG.primaryDomain
      },
      "publisher": {
        "@type": "Organization",
        "name": BUSINESS_CONFIG.name,
        "url": BUSINESS_CONFIG.primaryDomain,
        "logo": {
          "@type": "ImageObject",
          "url": `${BUSINESS_CONFIG.primaryDomain}/logo.svg`
        }
      }
    });
  }

  if (config.breadcrumbs && config.breadcrumbs.length > 0) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": config.breadcrumbs.map((b, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": b.name,
        "item": b.url.startsWith('http') ? b.url : `${BUSINESS_CONFIG.primaryDomain}${b.url}`
      }))
    });
  }

  if (config.serviceSchema) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": config.serviceSchema.name,
      "serviceType": config.serviceSchema.serviceType,
      "description": config.serviceSchema.description,
      "provider": {
        "@type": "Organization",
        "name": BUSINESS_CONFIG.name,
        "url": BUSINESS_CONFIG.primaryDomain
      },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Maharashtra"
      }
    });
  }

  if (config.faqs && config.faqs.length > 0) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": config.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
  }

  jsonLdEl.textContent = JSON.stringify(structuredDataList);

  return config;
}

/**
 * React Component that listens to route changes and automatically synchronizes
 * document head titles, descriptions, canonical tags, Open Graph tags, and JSON-LD structured data.
 */
export const SEOManager: React.FC<{ currentPath: string }> = ({ currentPath }) => {
  useEffect(() => {
    applyRouteSEO(currentPath);
  }, [currentPath]);

  return null;
};
