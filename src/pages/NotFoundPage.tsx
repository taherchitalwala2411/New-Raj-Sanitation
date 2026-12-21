import { ArrowRight, Home, MessageCircle, Phone, Wrench } from 'lucide-react';
import { BUSINESS_CONTACT, DEFAULT_WHATSAPP_URL } from '../data/catalogue';
import type { NavigationOptions, PageId } from '../types/navigation';

interface NotFoundPageProps {
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const go = (event: React.MouseEvent, page: PageId, options?: NavigationOptions) => {
    event.preventDefault();
    onNavigate(page, options);
  };

  return (
    <section className="bg-light-surface-container-low flex-1 flex items-center py-16 sm:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="bg-light-surface border border-light-outline-variant rounded-md p-8 sm:p-12 text-center flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-accent-sky text-on-accent-sky flex items-center justify-center">
            <Wrench className="w-8 h-8" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-2">
            <span className="font-mono text-label-md text-accent-blue tracking-wide tabular-nums">
              Error 404
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
              Looks like this pipe leads nowhere
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-lg mx-auto">
              We couldn&rsquo;t find the page you were looking for. It may have moved, or the link
              might have a typo. Use the links below to head back to New Raj Sanitation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
            <a
              href="/"
              onClick={(event) => go(event, 'home')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded bg-light-primary-container text-light-on-primary-container text-label-lg hover:bg-light-primary transition-colors whitespace-nowrap"
            >
              <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Back to Home</span>
            </a>

            <a
              href="/products"
              onClick={(event) => go(event, 'products')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded border border-light-outline-variant bg-light-surface text-light-primary text-label-lg hover:bg-light-surface-container-low hover:border-light-primary transition-colors whitespace-nowrap"
            >
              <span>Browse Products</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="w-full border-t border-light-outline-variant pt-6 flex flex-col gap-4">
            <nav
              aria-label="Helpful page links"
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-label-lg text-accent-blue"
            >
              <a
                href="/about"
                onClick={(event) => go(event, 'about', { section: 'about' })}
                className="hover:text-light-primary underline underline-offset-4 decoration-accent-blue/35"
              >
                About Us
              </a>
              <a
                href="/brands"
                onClick={(event) => go(event, 'about', { section: 'brands' })}
                className="hover:text-light-primary underline underline-offset-4 decoration-accent-blue/35"
              >
                Brands
              </a>
              <a
                href="/blog"
                onClick={(event) => go(event, 'blog')}
                className="hover:text-light-primary underline underline-offset-4 decoration-accent-blue/35"
              >
                Blog &amp; Guides
              </a>
              <a
                href="/contact"
                onClick={(event) => go(event, 'enquiry', { section: 'contact' })}
                className="hover:text-light-primary underline underline-offset-4 decoration-accent-blue/35"
              >
                Contact Us
              </a>
            </nav>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-body-md text-light-on-surface-variant">
              <a
                href={BUSINESS_CONTACT.phonePrimaryHref}
                className="inline-flex items-center gap-1.5 hover:text-light-primary tabular-nums"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{BUSINESS_CONTACT.phonePrimaryDisplay}</span>
              </a>
              <a
                href={DEFAULT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-whatsapp hover:underline"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp Grant Road Desk</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
