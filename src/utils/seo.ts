import { BUSINESS_CONTACT, BUSINESS_LOGO_URL } from '../data/catalogue';
import { BLOG_ARTICLES, type BlogArticle } from '../data/blog';

export const SITE_URL = (
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  'https://new-raj-sanitation.vercel.app'
).replace(/\/+$/, '');

export interface SeoMeta {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  image?: string;
  robots?: string;
  noCanonical?: boolean;
  jsonLd?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export const STATIC_PAGE_SEO = {
  home: {
    title: 'New Raj Sanitation | Sanitaryware & Plumbing Mumbai',
    description:
      'Shop sanitaryware, GI pipes, and bathroom fittings from trusted brands at Grant Road, Mumbai. Serving homes, plumbers, and builders. Explore our range now.',
    path: '/',
  },
  products: {
    title: 'Product Catalogue: Pipes, Basins & Fittings | NRS Mumbai',
    description:
      'Browse sanitaryware, PVC and CPVC pipes, bathroom fittings, drainage covers, and kitchen sinks in Mumbai. Filter by brand or category and request a quote.',
    path: '/products',
  },
  about: {
    title: 'About New Raj Sanitation | Grant Road Mumbai Supplier',
    description:
      'Meet New Raj Sanitation at Grant Road, Mumbai. Led by Aliasgar Chitalwala, we supply trusted sanitaryware and plumbing brands for homes and sites. Learn more.',
    path: '/about',
  },
  brands: {
    title: 'Sanitaryware & Plumbing Brands We Stock | NRS Mumbai',
    description:
      'Explore Prince, Astral, Parryware, Soncera, Coto Bathware, and Wallsun stocked at New Raj Sanitation in Grant Road, Mumbai. Browse products by brand today.',
    path: '/brands',
  },
  blog: {
    title: 'Sanitaryware & Plumbing Blog: Guides & Tips | NRS Mumbai',
    description:
      'Read plain-English guides on Jaquar Sanitaryware, GI pipe price per kg, plumbing materials, and bathroom fittings for Mumbai homes. Start reading today.',
    path: '/blog',
  },
  contact: {
    title: 'Enquiry & Contact | New Raj Sanitation Grant Road Mumbai',
    description:
      'Contact New Raj Sanitation at 1603 Suleman Tower, Grant Road, Mumbai. Call, WhatsApp, or send a product enquiry for retail or bulk pricing with quick help.',
    path: '/contact',
  },
  notFound: {
    title: 'Page Not Found (404) | New Raj Sanitation Mumbai',
    description:
      'The page you requested could not be found on New Raj Sanitation. Return to our homepage, browse our product catalogue, or contact our Grant Road shop.',
    path: '/404',
    robots: 'noindex, follow',
    noCanonical: true,
  },
} as const;

export function buildLocalBusinessSchema(origin: string = SITE_URL): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'HardwareStore',
    name: 'New Raj Sanitation',
    alternateName: 'NRS',
    image: `${origin}${BUSINESS_LOGO_URL}`,
    url: `${origin}/`,
    telephone: '+91-9819336915',
    email: BUSINESS_CONTACT.emailDisplay,
    founder: {
      '@type': 'Person',
      name: BUSINESS_CONTACT.ownerName,
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1603, Suleman Tower, Grant Road',
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      postalCode: '400008',
      addressCountry: 'IN',
    },
    areaServed: ['Mumbai', 'Grant Road', 'South Mumbai', 'Thane', 'Navi Mumbai'],
  };
}

export function buildArticleSchemas(
  article: BlogArticle,
  origin: string = SITE_URL
): Array<Record<string, unknown>> {
  const canonicalUrl = `${origin}/blog/${article.slug}`;
  const articleSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: `${origin}${article.imageUrl}`,
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    author: {
      '@type': 'Person',
      name: article.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'New Raj Sanitation',
      logo: {
        '@type': 'ImageObject',
        url: `${origin}${BUSINESS_LOGO_URL}`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl,
    },
  };

  const faqSchema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.sections.map((section) => ({
      '@type': 'Question',
      name: section.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: section.directAnswer,
      },
    })),
  };

  return [articleSchema, faqSchema];
}

export function getSeoMetaForPath(rawPath: string, origin: string = SITE_URL): SeoMeta {
  const path = rawPath.replace(/\/+$/, '') || '/';

  if (path.startsWith('/blog/')) {
    const slug = path.slice(6);
    const article = BLOG_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      return {
        title: article.titleTag,
        description: article.metaDescription,
        path: `/blog/${article.slug}`,
        type: 'article',
        image: article.imageUrl,
        robots: 'index, follow',
        jsonLd: buildArticleSchemas(article, origin),
      };
    }
    return STATIC_PAGE_SEO.notFound;
  }

  switch (path) {
    case '/':
      return { ...STATIC_PAGE_SEO.home, jsonLd: buildLocalBusinessSchema(origin) };
    case '/products':
      return { ...STATIC_PAGE_SEO.products, jsonLd: buildLocalBusinessSchema(origin) };
    case '/about':
      return { ...STATIC_PAGE_SEO.about, jsonLd: buildLocalBusinessSchema(origin) };
    case '/brands':
      return { ...STATIC_PAGE_SEO.brands, jsonLd: buildLocalBusinessSchema(origin) };
    case '/blog':
      return { ...STATIC_PAGE_SEO.blog, jsonLd: buildLocalBusinessSchema(origin) };
    case '/contact':
      return { ...STATIC_PAGE_SEO.contact, jsonLd: buildLocalBusinessSchema(origin) };
    default:
      return STATIC_PAGE_SEO.notFound;
  }
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(href: string | null) {
  const existing = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) {
    existing?.remove();
    return;
  }
  if (existing) {
    existing.setAttribute('href', href);
    return;
  }
  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', href);
  document.head.appendChild(link);
}

export function applySeoMetadata(meta: SeoMeta) {
  const origin = SITE_URL;
  const canonicalUrl = `${origin}${meta.path === '/' ? '/' : meta.path}`;
  const ogImage = `${origin}${meta.image ?? BUSINESS_LOGO_URL}`;

  document.title = meta.title;
  setMetaTag('meta[name="description"]', 'name', 'description', meta.description);
  setMetaTag('meta[name="robots"]', 'name', 'robots', meta.robots ?? 'index, follow');
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.type ?? 'website');
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImage);
  setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'New Raj Sanitation');
  setMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
  setCanonical(meta.noCanonical ? null : canonicalUrl);

  const existing = document.head.querySelector('#nrs-jsonld');
  if (existing) {
    existing.remove();
  }

  if (!meta.noCanonical) {
    const schemaData = meta.jsonLd ?? buildLocalBusinessSchema(origin);
    const script = document.createElement('script');
    script.id = 'nrs-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);
  }
}
