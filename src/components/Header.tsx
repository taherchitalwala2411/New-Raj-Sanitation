import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_LOGO_URL } from '../data/catalogue';
import type { NavSection, NavigationOptions, PageId } from '../types/navigation';

interface HeaderProps {
  activeNav: NavSection;
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  href: string;
  navKey: NavSection;
  page: PageId;
  section?: string;
}> = [
  { label: 'Home', href: '/', navKey: 'home', page: 'home' },
  { label: 'About Us', href: '/about', navKey: 'about', page: 'about', section: 'about' },
  { label: 'Products', href: '/products', navKey: 'products', page: 'products' },
  { label: 'Brands', href: '/brands', navKey: 'brands', page: 'about', section: 'brands' },
  { label: 'Blog', href: '/blog', navKey: 'blog', page: 'blog' },
  { label: 'Contact Us', href: '/contact', navKey: 'contact', page: 'enquiry', section: 'contact' },
];

export function Header({ activeNav, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (event: MouseEvent, page: PageId, section?: string) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(page, section ? { section } : undefined);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3 lg:gap-6">
        <a
          href="/"
          onClick={(event) => handleLinkClick(event, 'home')}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded"
        >
          <img
            src={BUSINESS_LOGO_URL}
            alt="New Raj Sanitation circular navy and silver emblem logo"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover shrink-0 border border-light-outline-variant/60"
          />
          <span className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-light-primary leading-tight truncate">
              New Raj Sanitation
            </span>
            <span className="text-label-md text-light-on-surface-variant truncate">
              Mumbai, Maharashtra
            </span>
          </span>
        </a>

        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.navKey;
            return (
              <a
                key={item.navKey}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, item.page, item.section)}
                className={`text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-sm ${
                  isActive
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant border-b-2 border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="/contact#enquiry-form"
            onClick={(event) => handleLinkClick(event, 'enquiry', 'enquiry-form')}
            className="hidden sm:inline-flex items-center justify-center gap-2 px-4 py-2.5 lg:px-5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
          >
            Enquire Now
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4 shadow-sm">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.navKey;
              return (
                <a
                  key={item.navKey}
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, item.page, item.section)}
                  className={`flex items-center min-h-[44px] text-label-lg px-3 py-2.5 rounded transition-colors ${
                    isActive
                      ? 'text-light-primary bg-light-surface-container-low font-semibold'
                      : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="/contact#enquiry-form"
              onClick={(event) => handleLinkClick(event, 'enquiry', 'enquiry-form')}
              className="sm:hidden mt-2 inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded bg-light-primary-container text-light-on-primary-container text-label-lg hover:bg-light-primary transition-colors"
            >
              Enquire Now
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
