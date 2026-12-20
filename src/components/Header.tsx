import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_LOGO_URL } from '../data/catalogue';
import type { NavSection, NavigationOptions, PageId } from '../types/navigation';

interface HeaderProps {
  activeNav: NavSection;
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

const NAV_ITEMS: Array<{
  label: string;
  navKey: NavSection;
  page: PageId;
  section?: string;
}> = [
  { label: 'Home', navKey: 'home', page: 'home' },
  { label: 'About Us', navKey: 'about', page: 'about', section: 'about' },
  { label: 'Products', navKey: 'products', page: 'products' },
  { label: 'Brands', navKey: 'brands', page: 'about', section: 'brands' },
  { label: 'Contact Us', navKey: 'contact', page: 'enquiry', section: 'contact' },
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

  const handleLinkClick = (page: PageId, section?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, section ? { section } : undefined);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded shrink-0"
        >
          <img
            src={BUSINESS_LOGO_URL}
            alt="New Raj Sanitation logo"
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
        </button>

        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.navKey;
            return (
              <button
                key={item.navKey}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleLinkClick(item.page, item.section)}
                className={`text-label-lg py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue rounded-sm ${
                  isActive
                    ? 'text-light-primary border-b-2 border-light-primary'
                    : 'text-light-on-surface-variant border-b-2 border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('enquiry', 'enquiry-form')}
            className="inline-flex items-center justify-center gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
          >
            Enquire Now
          </button>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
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
        <div className="md:hidden border-t border-light-outline-variant bg-light-surface px-4 py-4">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNav === item.navKey;
              return (
                <button
                  key={item.navKey}
                  type="button"
                  onClick={() => handleLinkClick(item.page, item.section)}
                  className={`text-left text-label-lg px-3 py-2.5 rounded transition-colors ${
                    isActive
                      ? 'text-light-primary bg-light-surface-container-low'
                      : 'text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
