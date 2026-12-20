import { BUSINESS_CONTACT, BUSINESS_LOGO_URL, PRODUCT_CATEGORIES } from '../data/catalogue';
import type { NavigationOptions, PageId } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

const FOOTER_CATEGORIES = PRODUCT_CATEGORIES.slice(0, 5);

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 self-start text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-inverse-primary rounded"
          >
            <img
              src={BUSINESS_LOGO_URL}
              alt="New Raj Sanitation logo"
              className="w-10 h-10 rounded-full object-cover shrink-0 ring-1 ring-light-surface/25"
            />
            <span className="font-headline text-title-md">New Raj Sanitation</span>
          </button>
          <p className="text-body-md text-light-inverse-on-surface/85">
            Sanitaryware, bathroom fittings, plumbing materials, and drainage infrastructure
            supplier in Mumbai, Maharashtra, India.
          </p>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <h3 className="font-headline text-title-md">Quick Links</h3>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-body-md text-light-inverse-on-surface/85 hover:text-light-inverse-on-surface transition-colors"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about', { section: 'about' })}
            className="text-body-md text-light-inverse-on-surface/85 hover:text-light-inverse-on-surface transition-colors"
          >
            About Us
          </button>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-body-md text-light-inverse-on-surface/85 hover:text-light-inverse-on-surface transition-colors"
          >
            Product Catalogue
          </button>
          <button
            type="button"
            onClick={() => onNavigate('about', { section: 'brands' })}
            className="text-body-md text-light-inverse-on-surface/85 hover:text-light-inverse-on-surface transition-colors"
          >
            Brands We Deal In
          </button>
          <button
            type="button"
            onClick={() => onNavigate('enquiry', { section: 'enquiry-form' })}
            className="text-body-md text-light-inverse-on-surface/85 hover:text-light-inverse-on-surface transition-colors"
          >
            Send an Enquiry
          </button>
        </div>

        <div className="flex flex-col gap-2.5 items-start">
          <h3 className="font-headline text-title-md">Product Categories</h3>
          {FOOTER_CATEGORIES.map((category) => (
            <button
              key={category.name}
              type="button"
              onClick={() => onNavigate('products', { category: category.name })}
              className="text-left text-body-md text-light-inverse-on-surface/85 hover:text-light-inverse-on-surface transition-colors"
            >
              {category.name === 'Drainage & Infrastructure Products'
                ? 'Drainage & Infrastructure'
                : category.name}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <h3 className="font-headline text-title-md">Contact Details</h3>
          <p className="text-body-md text-light-inverse-on-surface/85">
            Owner: {BUSINESS_CONTACT.ownerName}
          </p>
          <p className="text-body-md text-light-inverse-on-surface/85">
            Phone:{' '}
            <a
              href={BUSINESS_CONTACT.phonePrimaryHref}
              className="hover:text-light-inverse-on-surface underline-offset-2 hover:underline"
            >
              {BUSINESS_CONTACT.phonePrimaryDisplay}
            </a>{' '}
            /{' '}
            <a
              href={BUSINESS_CONTACT.phoneSecondaryHref}
              className="hover:text-light-inverse-on-surface underline-offset-2 hover:underline"
            >
              {BUSINESS_CONTACT.phoneSecondaryDisplay}
            </a>
          </p>
          <p className="text-body-md text-light-inverse-on-surface/85">
            WhatsApp:{' '}
            <a
              href={`https://wa.me/${BUSINESS_CONTACT.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-light-inverse-on-surface underline-offset-2 hover:underline"
            >
              {BUSINESS_CONTACT.whatsappDisplay}
            </a>
          </p>
          <p className="text-body-md text-light-inverse-on-surface/85">
            Email:{' '}
            <a
              href={BUSINESS_CONTACT.emailHref}
              className="hover:text-light-inverse-on-surface underline-offset-2 hover:underline"
            >
              {BUSINESS_CONTACT.emailFooter}
            </a>
          </p>
          <p className="text-body-md text-light-inverse-on-surface/85">
            Address: {BUSINESS_CONTACT.addressFooter}
          </p>
        </div>
      </div>

      <div className="border-t border-light-outline/60 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-label-md text-light-inverse-on-surface/80">
          <span>New Raj Sanitation (NRS) — Mumbai, Maharashtra, India</span>
          <span>Business Catalogue &amp; Enquiry Portal</span>
        </div>
      </div>
    </footer>
  );
}
