import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Layers,
  LayoutGrid,
  ShieldCheck,
  Truck,
  User,
} from 'lucide-react';
import { BRANDS } from '../data/catalogue';
import type { NavigationOptions, PageId } from '../types/navigation';

interface AboutBrandsPageProps {
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

const WHO_WE_SERVE = [
  'Individual Homeowners',
  'Plumbers',
  'Contractors',
  'Builders & Developers',
  'Architects',
  'Commercial & Infrastructure',
];

const HIGHLIGHTS = [
  {
    icon: LayoutGrid,
    title: 'Wide Product Range',
    description:
      'From PVC/CPVC pipes and bathroom fittings to sanitaryware, kitchen sinks, and heavy drainage products.',
  },
  {
    icon: ShieldCheck,
    title: 'Multiple Established Brands',
    description:
      'Supplying recognised Indian and international sanitaryware, pipe, and bathware brands.',
  },
  {
    icon: Layers,
    title: 'Individual & Bulk Requirements',
    description:
      'Equipped to handle single-bathroom replacements as well as multi-unit bulk project lists.',
  },
  {
    icon: Building2,
    title: 'Residential & Commercial Supplies',
    description:
      'Serving homes, housing societies, commercial offices, and civil infrastructure developments.',
  },
  {
    icon: Handshake,
    title: 'Customer-Focused Service',
    description:
      'Clear product guidance and straightforward quotation responses without unnecessary complexity.',
  },
  {
    icon: Truck,
    title: 'Mumbai & Regional Delivery',
    description: 'Delivery arrangements coordinated across Mumbai and surrounding regions.',
  },
];

export function AboutBrandsPage({ onNavigate }: AboutBrandsPageProps) {
  return (
    <>
      {/* About Us Section */}
      <section
        id="about"
        className="scroll-mt-24 bg-light-surface border-b border-light-outline-variant py-14 lg:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <span className="text-label-md font-semibold text-accent-blue">
                About New Raj Sanitation (NRS)
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary text-balance">
                Reliable Sanitaryware &amp; Plumbing Supply Across Mumbai
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                New Raj Sanitation is a supplier of sanitaryware, bathroom fittings, plumbing
                materials and related infrastructure products, serving customers across Mumbai and
                nearby regions. We cater to individual customers, plumbers, contractors, builders
                and commercial projects by providing access to products from established and
                recognised brands.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded bg-light-primary-container text-light-on-primary-container text-label-lg hover:bg-light-primary transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Browse Product Catalogue</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('enquiry', { section: 'enquiry-form' })}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded border border-light-outline-variant bg-light-surface text-light-primary text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Contact Our Team</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-5">
              <div className="flex flex-col gap-4">
                <h2 className="font-headline text-title-lg text-light-primary">Who We Serve</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-body-md text-light-on-surface-variant">
                  {WHO_WE_SERVE.map((group) => (
                    <li key={group} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-accent-blue shrink-0"
                        aria-hidden="true"
                      />
                      <span>{group}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border-t border-light-outline-variant pt-4 flex items-center gap-3">
                <div className="w-9 h-9 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="flex flex-col">
                  <span className="text-label-md text-light-on-surface-variant">Proprietor</span>
                  <span className="font-headline text-title-md text-light-primary">
                    Aliasgar Chitalwala
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Key Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {HIGHLIGHTS.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={highlight.title}
                  className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 flex flex-col gap-2"
                >
                  <Icon className="w-6 h-6 text-accent-blue" aria-hidden="true" />
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {highlight.title}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">
                    {highlight.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Brands We Deal In Section */}
      <section id="brands" className="scroll-mt-24 bg-light-surface-container-low py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Brands We Deal In
            </h2>
            <p className="text-body-md text-light-on-surface-variant max-w-prose">
              Select any brand below to view associated products in our catalogue. Additional brands
              can be added as our product lines expand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {BRANDS.map((brand) => (
              <article
                key={brand.name}
                className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col justify-between gap-5 hover:border-light-primary transition-colors duration-150"
              >
                <div className="flex flex-col gap-3">
                  <div className="h-16 rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center px-4">
                    <span className="font-headline text-headline-md text-light-primary tracking-wide">
                      {brand.wordmark}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {brand.name}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">{brand.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('products', { brand: brand.name })}
                  className="inline-flex items-center justify-between px-4 py-2.5 rounded border border-light-outline-variant text-label-lg text-light-primary hover:bg-light-surface-container-low transition-colors"
                >
                  <span>
                    {brand.name === 'Coto Bathware'
                      ? 'View Coto Bathware'
                      : `View ${brand.name} Products`}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
