import { BUSINESS_CONFIG } from '../config/business';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SEOProps {
  title: string;
  description: string;
  canonicalPath: string;
  breadcrumbs?: BreadcrumbItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqs?: FaqItem[];
}

export function updateSEO({
  title,
  description,
  canonicalPath,
  breadcrumbs,
  serviceSchema,
  faqs,
}: SEOProps) {
  if (typeof document === 'undefined') return;

  // Format canonical URL
  const cleanPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl = `${BUSINESS_CONFIG.primaryDomain}${cleanPath === '/' ? '/' : cleanPath.endsWith('/') ? cleanPath : `${cleanPath}/`}`;

  // 1. Update Title
  document.title = title;

  // 2. Update Description Meta
  let metaDesc = document.querySelector('meta[name="description"]');
  if (!metaDesc) {
    metaDesc = document.createElement('meta');
    metaDesc.setAttribute('name', 'description');
    document.head.appendChild(metaDesc);
  }
  metaDesc.setAttribute('content', description);

  // 3. Update Canonical Tag
  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // 4. Update OpenGraph Tags
  const setMeta = (property: string, content: string) => {
    let el = document.querySelector(`meta[property="${property}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', property);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('og:title', title);
  setMeta('og:description', description);
  setMeta('og:url', canonicalUrl);
  setMeta('og:site_name', BUSINESS_CONFIG.name);
  setMeta('og:type', 'website');

  // 5. Update Twitter Cards
  const setTwitter = (name: string, content: string) => {
    let el = document.querySelector(`meta[name="${name}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('name', name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setTwitter('twitter:title', title);
  setTwitter('twitter:description', description);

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
      "name": BUSINESS_CONFIG.name,
      "description": BUSINESS_CONFIG.tagline,
      "url": BUSINESS_CONFIG.primaryDomain,
      "areaServed": {
        "@type": "State",
        "name": "Maharashtra"
      },
      "serviceType": "Leave and License Agreement Documentation and Biometric Coordination Assistance",
      "provider": {
        "@type": "Organization",
        "name": BUSINESS_CONFIG.name,
        "url": BUSINESS_CONFIG.primaryDomain,
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "name": BUSINESS_CONFIG.name,
      "url": BUSINESS_CONFIG.primaryDomain,
    }
  ];

  if (breadcrumbs && breadcrumbs.length > 0) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbs.map((b, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": b.name,
        "item": b.url.startsWith('http') ? b.url : `${BUSINESS_CONFIG.primaryDomain}${b.url}`
      }))
    });
  }

  if (serviceSchema) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "Service",
      "name": serviceSchema.name,
      "serviceType": serviceSchema.serviceType,
      "description": serviceSchema.description,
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

  if (faqs && faqs.length > 0) {
    structuredDataList.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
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
}

// Re-export SEOManager and route metadata resolvers for centralized usage
export { SEOManager, getRouteSEO, applyRouteSEO } from '../components/SEOManager';
export type { RouteSEOConfig } from '../components/SEOManager';
