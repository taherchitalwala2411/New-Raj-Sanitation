/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import {
  ALL_BRANDS_LABEL,
  ALL_CATEGORIES_LABEL,
  CATALOGUE_BRANDS,
  CATALOGUE_CATEGORIES,
  type ProductItem,
} from './data/catalogue';
import { BLOG_ARTICLES } from './data/blog';
import { applySeoMetadata, getSeoMetaForPath, SITE_URL } from './utils/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { HomePage } from './pages/HomePage';
import { CataloguePage } from './pages/CataloguePage';
import { AboutBrandsPage } from './pages/AboutBrandsPage';
import { BlogPage } from './pages/BlogPage';
import { EnquiryContactPage } from './pages/EnquiryContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import type {
  EnquiryPrefill,
  NavigationOptions,
  NavSection,
  PageId,
} from './types/navigation';

interface AppProps {
  initialPath?: string;
}

interface ResolvedRoute {
  page: PageId;
  activeNav: NavSection;
  section?: string;
  blogSlug: string | null;
}

function resolveRouteFromLocation(initialPath?: string): ResolvedRoute {
  const isServer = initialPath !== undefined || typeof window === 'undefined';
  const rawPathname = isServer ? initialPath || '/' : window.location.pathname;
  const path = rawPathname.replace(/\/+$/, '') || '/';
  const hash = isServer ? '' : window.location.hash.replace(/^#/, '');

  // Clean readable pathname routing first
  if (path.startsWith('/blog/')) {
    const slug = path.slice(6);
    if (BLOG_ARTICLES.some((a) => a.slug === slug)) {
      return { page: 'blog', activeNav: 'blog', blogSlug: slug };
    }
    return { page: 'not-found', activeNav: 'none', blogSlug: null };
  }

  switch (path) {
    case '/blog':
      return { page: 'blog', activeNav: 'blog', blogSlug: null };
    case '/products':
      return { page: 'products', activeNav: 'products', blogSlug: null };
    case '/about':
      return { page: 'about', activeNav: 'about', section: 'about', blogSlug: null };
    case '/brands':
      return { page: 'about', activeNav: 'brands', section: 'brands', blogSlug: null };
    case '/contact':
      return {
        page: 'enquiry',
        activeNav: 'contact',
        section: hash === 'enquiry-form' ? 'enquiry-form' : 'contact',
        blogSlug: null,
      };
    case '/':
      break;
    default:
      return { page: 'not-found', activeNav: 'none', blogSlug: null };
  }

  // Fallback support for legacy #hash links when visiting '/'
  if (hash === 'blog') {
    return { page: 'blog', activeNav: 'blog', blogSlug: null };
  }
  if (hash.startsWith('blog/')) {
    const slug = hash.slice(5);
    if (BLOG_ARTICLES.some((a) => a.slug === slug)) {
      return { page: 'blog', activeNav: 'blog', blogSlug: slug };
    }
    return { page: 'blog', activeNav: 'blog', blogSlug: null };
  }
  switch (hash) {
    case 'about':
      return { page: 'about', activeNav: 'about', section: 'about', blogSlug: null };
    case 'brands':
      return { page: 'about', activeNav: 'brands', section: 'brands', blogSlug: null };
    case 'products':
      return { page: 'products', activeNav: 'products', blogSlug: null };
    case 'contact':
      return { page: 'enquiry', activeNav: 'contact', section: 'contact', blogSlug: null };
    case 'enquiry-form':
      return { page: 'enquiry', activeNav: 'contact', section: 'enquiry-form', blogSlug: null };
    default:
      return { page: 'home', activeNav: 'home', blogSlug: null };
  }
}

export default function App({ initialPath }: AppProps = {}) {
  const [routeState, setRouteState] = useState<ResolvedRoute>(() =>
    resolveRouteFromLocation(initialPath)
  );
  const { page, activeNav, blogSlug: selectedBlogSlug } = routeState;

  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORIES_LABEL);
  const [activeBrand, setActiveBrand] = useState<string>(ALL_BRANDS_LABEL);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill>({});
  const [prefillKey, setPrefillKey] = useState<number>(0);

  const scrollToSection = useCallback((sectionId?: string) => {
    if (typeof window === 'undefined') {
      return;
    }
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.requestAnimationFrame(() => {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (nextPage: PageId, options?: NavigationOptions) => {
      let nextNav: NavSection = 'home';
      let nextPath = '/';
      let nextHash = '';
      let nextSlug: string | null = null;

      if (nextPage === 'products') {
        nextNav = 'products';
        nextPath = '/products';
        if (options?.category && CATALOGUE_CATEGORIES.includes(options.category)) {
          setActiveCategory(options.category);
          setActiveBrand(
            options.brand && CATALOGUE_BRANDS.includes(options.brand)
              ? options.brand
              : ALL_BRANDS_LABEL
          );
        } else if (options?.brand && CATALOGUE_BRANDS.includes(options.brand)) {
          setActiveBrand(options.brand);
          setActiveCategory(ALL_CATEGORIES_LABEL);
        } else if (!options?.category && !options?.brand) {
          setActiveCategory(ALL_CATEGORIES_LABEL);
          setActiveBrand(ALL_BRANDS_LABEL);
        }
        setSearchQuery('');
      } else if (nextPage === 'about') {
        nextNav = options?.section === 'brands' ? 'brands' : 'about';
        nextPath = nextNav === 'brands' ? '/brands' : '/about';
      } else if (nextPage === 'blog') {
        nextNav = 'blog';
        nextSlug = options?.blogSlug ?? null;
        nextPath = nextSlug ? `/blog/${nextSlug}` : '/blog';
      } else if (nextPage === 'enquiry') {
        nextNav = 'contact';
        nextPath = '/contact';
        nextHash = options?.section === 'enquiry-form' ? '#enquiry-form' : '';
        if (options?.prefill) {
          setEnquiryPrefill(options.prefill);
          setPrefillKey((k) => k + 1);
        }
      } else if (nextPage === 'not-found') {
        nextNav = 'none';
        nextPath = '/404';
      }

      setRouteState({
        page: nextPage,
        activeNav: nextNav,
        section: options?.section,
        blogSlug: nextSlug,
      });

      if (typeof window !== 'undefined') {
        const nextUrl = `${nextPath}${nextHash}`;
        if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
          window.history.pushState(null, '', nextUrl);
        }

        window.setTimeout(() => {
          scrollToSection(options?.section);
        }, 30);
      }
    },
    [scrollToSection]
  );

  // Sync dynamic <title>, meta description, canonical, robots, OpenGraph, Twitter Cards & JSON-LD per route
  useEffect(() => {
    let currentPath = '/';
    if (page === 'blog') {
      currentPath = selectedBlogSlug ? `/blog/${selectedBlogSlug}` : '/blog';
    } else if (page === 'products') {
      currentPath = '/products';
    } else if (page === 'about') {
      currentPath = activeNav === 'brands' ? '/brands' : '/about';
    } else if (page === 'enquiry') {
      currentPath = '/contact';
    } else if (page === 'not-found') {
      currentPath = '/404';
    }

    applySeoMetadata(getSeoMetaForPath(currentPath, SITE_URL));
  }, [page, activeNav, selectedBlogSlug]);

  // Browser back/forward navigation support
  useEffect(() => {
    const handlePopState = () => {
      const resolved = resolveRouteFromLocation();
      setRouteState(resolved);
      window.setTimeout(() => {
        scrollToSection(resolved.section);
      }, 30);
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('hashchange', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('hashchange', handlePopState);
    };
  }, [scrollToSection]);

  const handleResetFilters = useCallback(() => {
    setActiveCategory(ALL_CATEGORIES_LABEL);
    setActiveBrand(ALL_BRANDS_LABEL);
    setSearchQuery('');
  }, []);

  const handleModalEnquire = useCallback(
    (product: ProductItem) => {
      setSelectedProduct(null);
      handleNavigate('enquiry', {
        section: 'enquiry-form',
        prefill: {
          product: product.name,
          category: product.category,
          brand: product.brand === 'General Trade' ? '' : product.brand,
        },
      });
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background overflow-x-clip">
      <Header activeNav={activeNav} onNavigate={handleNavigate} />

      <main className="flex-1 flex flex-col">
        {page === 'home' && (
          <HomePage onNavigate={handleNavigate} onSelectProduct={setSelectedProduct} />
        )}

        {page === 'products' && (
          <CataloguePage
            activeCategory={activeCategory}
            activeBrand={activeBrand}
            searchQuery={searchQuery}
            onCategoryChange={setActiveCategory}
            onBrandChange={setActiveBrand}
            onSearchChange={setSearchQuery}
            onResetFilters={handleResetFilters}
            onSelectProduct={setSelectedProduct}
            onNavigate={handleNavigate}
          />
        )}

        {page === 'about' && <AboutBrandsPage onNavigate={handleNavigate} />}

        {page === 'blog' && (
          <BlogPage
            selectedSlug={selectedBlogSlug}
            onSelectArticle={(slug) => handleNavigate('blog', { blogSlug: slug ?? undefined })}
            onNavigate={handleNavigate}
          />
        )}

        {page === 'enquiry' && (
          <EnquiryContactPage prefill={enquiryPrefill} prefillKey={prefillKey} />
        )}

        {page === 'not-found' && <NotFoundPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onEnquire={handleModalEnquire}
      />
    </div>
  );
}
