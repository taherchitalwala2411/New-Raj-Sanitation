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
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { HomePage } from './pages/HomePage';
import { CataloguePage } from './pages/CataloguePage';
import { AboutBrandsPage } from './pages/AboutBrandsPage';
import { EnquiryContactPage } from './pages/EnquiryContactPage';
import type {
  EnquiryPrefill,
  NavigationOptions,
  NavSection,
  PageId,
} from './types/navigation';

function resolveInitialNav(): { page: PageId; activeNav: NavSection; section?: string } {
  const hash = window.location.hash.replace('#', '');
  switch (hash) {
    case 'about':
      return { page: 'about', activeNav: 'about', section: 'about' };
    case 'brands':
      return { page: 'about', activeNav: 'brands', section: 'brands' };
    case 'products':
      return { page: 'products', activeNav: 'products' };
    case 'contact':
      return { page: 'enquiry', activeNav: 'contact', section: 'contact' };
    case 'enquiry-form':
      return { page: 'enquiry', activeNav: 'contact', section: 'enquiry-form' };
    default:
      return { page: 'home', activeNav: 'home' };
  }
}

export default function App() {
  const [page, setPage] = useState<PageId>(() => resolveInitialNav().page);
  const [activeNav, setActiveNav] = useState<NavSection>(() => resolveInitialNav().activeNav);

  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORIES_LABEL);
  const [activeBrand, setActiveBrand] = useState<string>(ALL_BRANDS_LABEL);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill>({});
  const [prefillKey, setPrefillKey] = useState<number>(0);

  const scrollToSection = useCallback((sectionId?: string) => {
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
      setPage(nextPage);

      let nextNav: NavSection = 'home';
      let nextHash = 'home';

      if (nextPage === 'products') {
        nextNav = 'products';
        nextHash = 'products';
        if (options?.category && CATALOGUE_CATEGORIES.includes(options.category)) {
          setActiveCategory(options.category);
          setActiveBrand(options.brand && CATALOGUE_BRANDS.includes(options.brand) ? options.brand : ALL_BRANDS_LABEL);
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
        nextHash = nextNav;
      } else if (nextPage === 'enquiry') {
        nextNav = 'contact';
        nextHash = options?.section === 'contact' ? 'contact' : 'enquiry-form';
        if (options?.prefill) {
          setEnquiryPrefill(options.prefill);
          setPrefillKey((k) => k + 1);
        }
      }

      setActiveNav(nextNav);

      if (window.location.hash !== `#${nextHash}`) {
        window.history.pushState(null, '', `#${nextHash}`);
      }

      window.setTimeout(() => {
        scrollToSection(options?.section);
      }, 30);
    },
    [scrollToSection]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const resolved = resolveInitialNav();
      setPage(resolved.page);
      setActiveNav(resolved.activeNav);
      window.setTimeout(() => {
        scrollToSection(resolved.section);
      }, 30);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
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
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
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

        {page === 'enquiry' && (
          <EnquiryContactPage prefill={enquiryPrefill} prefillKey={prefillKey} />
        )}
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
