import {
  ArrowRight,
  Building2,
  Headset,
  MapPin,
  MessageCircle,
  Package,
  PackageCheck,
  Phone,
  ShieldCheck,
  Store,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  BRANDS,
  BUSINESS_CONTACT,
  DEFAULT_WHATSAPP_URL,
  FEATURED_PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductItem,
} from '../data/catalogue';
import { BLOG_ARTICLES } from '../data/blog';
import { CategoryIcon } from '../components/CategoryIcon';
import { ProductMedia } from '../components/ProductMedia';
import type { NavigationOptions, PageId } from '../types/navigation';

interface HomePageProps {
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
  onSelectProduct: (product: ProductItem) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    icon: Package,
    title: 'Wide Product Range',
    description:
      'Complete selection across sanitaryware, pipes, fittings, kitchen sinks, and drainage materials.',
  },
  {
    icon: ShieldCheck,
    title: 'Multiple Recognised Brands',
    description:
      'Access products from established manufacturers including Prince, Astral, Parryware, Soncera, Coto Bathware, and Wallsun.',
  },
  {
    icon: Building2,
    title: 'Residential & Commercial',
    description:
      'Solutions tailored for individual home renovations, commercial buildings, and civil infrastructure sites.',
  },
  {
    icon: PackageCheck,
    title: 'Individual & Bulk Orders',
    description:
      'Flexible order support whether you need a single fitting or project-scale material quantities.',
  },
  {
    icon: Truck,
    title: 'Delivery Arrangements',
    description:
      'Coordinated dispatch and delivery arrangements across Mumbai and surrounding regions.',
  },
  {
    icon: Headset,
    title: 'Easy Product Enquiries',
    description:
      'Direct communication via WhatsApp, phone, email, or our online enquiry form—no account required.',
  },
];

export function HomePage({ onNavigate, onSelectProduct }: HomePageProps) {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start text-on-accent-sky">
              <MapPin className="w-4 h-4 text-accent-blue shrink-0" aria-hidden="true" />
              <span className="text-label-md font-semibold">
                Serving Mumbai &amp; Surrounding Regions
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-primary text-balance">
              Your Trusted Partner for Sanitaryware &amp; Plumbing Solutions
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Supplying quality sanitaryware, bathroom fittings and plumbing materials for homes,
              commercial spaces and infrastructure projects across Mumbai and surrounding regions.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-lg transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue whitespace-nowrap"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('enquiry', { section: 'enquiry-form' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface text-light-primary border border-light-outline-variant font-body text-label-lg transition-colors duration-150 hover:bg-light-surface-container-low hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue whitespace-nowrap"
              >
                <span>Send an Enquiry</span>
              </button>
            </div>
          </div>

          {/* Architectural Trade Summary Panel */}
          <div className="lg:col-span-5">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-6">
              <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
                <div>
                  <h2 className="font-headline text-title-lg text-light-primary">
                    Trade &amp; Retail Supply
                  </h2>
                  <p className="text-body-md text-light-on-surface-variant">
                    Enquiry-based catalogue for individual &amp; bulk orders
                  </p>
                </div>
                <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                  <Store className="w-5 h-5" aria-hidden="true" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-light-surface border border-light-outline-variant rounded p-4 flex flex-col gap-1">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    6
                  </span>
                  <span className="text-label-md text-light-on-surface-variant">
                    Product Categories
                  </span>
                </div>
                <div className="bg-light-surface border border-light-outline-variant rounded p-4 flex flex-col gap-1">
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    6+
                  </span>
                  <span className="text-label-md text-light-on-surface-variant">
                    Recognised Brands
                  </span>
                </div>
                <div className="bg-light-surface border border-light-outline-variant rounded p-4 flex flex-col gap-1">
                  <span className="font-headline text-title-md text-light-primary">
                    Retail &amp; Bulk
                  </span>
                  <span className="text-label-md text-light-on-surface-variant">
                    Homeowners to Builders
                  </span>
                </div>
                <div className="bg-light-surface border border-light-outline-variant rounded p-4 flex flex-col gap-1">
                  <span className="font-headline text-title-md text-light-primary">Mumbai</span>
                  <span className="text-label-md text-light-on-surface-variant">
                    Delivery Arrangements
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={DEFAULT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-whatsapp text-on-whatsapp font-body text-label-lg hover:opacity-90 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
                <a
                  href={BUSINESS_CONTACT.phoneHref}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-primary font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Business</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product Showcase */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                Featured Product Showcase
              </h2>
              <p className="text-body-md text-light-on-surface-variant max-w-prose">
                Browse core sanitaryware, piping, and bathroom fitting lines available for retail
                and project supply across Mumbai.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-label-lg text-accent-blue hover:text-light-primary transition-colors duration-150 shrink-0 whitespace-nowrap"
            >
              <span>View Full Catalogue</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {FEATURED_PRODUCTS.map((product) => (
              <article
                key={product.id}
                className="group bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-light-primary"
              >
                <ProductMedia
                  src={product.imageUrl}
                  alt={product.imageAlt}
                  category={product.category}
                  objectPosition={product.imagePosition}
                />
                <div className="p-5 flex flex-col gap-2 flex-1">
                  <div className="flex items-center gap-2 text-label-md text-light-on-surface-variant">
                    <span className="text-accent-blue font-semibold">
                      {product.displayBrand ?? product.brand}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{product.shortCategory ?? product.category}</span>
                  </div>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {product.name}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant flex-1">
                    {product.featuredSummary ?? product.description}
                  </p>
                </div>
                <footer className="px-5 pb-5 pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded border border-light-outline-variant bg-light-surface text-light-primary text-label-lg hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('enquiry', {
                        section: 'enquiry-form',
                        prefill: {
                          product: product.name,
                          category: product.category,
                          brand: product.brand === 'General Trade' ? '' : product.brand,
                        },
                      })
                    }
                    className="flex-1 inline-flex items-center justify-center px-3 py-2 rounded bg-light-primary-container text-light-on-primary-container text-label-lg hover:bg-light-primary transition-colors whitespace-nowrap"
                  >
                    Enquire
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About New Raj Sanitation Intro */}
      <section className="bg-light-surface border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              About New Raj Sanitation
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              New Raj Sanitation is a supplier of sanitaryware, bathroom fittings, plumbing
              materials and related infrastructure products, serving customers across Mumbai and
              nearby regions. We cater to individual customers, plumbers, contractors, builders and
              commercial projects by providing access to products from established and recognised
              brands.
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about', { section: 'about' })}
                className="inline-flex items-center gap-2 text-label-lg text-accent-blue hover:text-light-primary transition-colors duration-150"
              >
                <span>Learn more about our supply capabilities</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-2">
              <Wrench className="w-6 h-6 text-accent-blue" aria-hidden="true" />
              <h3 className="font-headline text-title-md text-light-on-surface">
                Homeowners &amp; Plumbers
              </h3>
              <p className="text-body-md text-light-on-surface-variant">
                Single-unit replacements, renovations, and daily plumbing essentials.
              </p>
            </div>
            <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col gap-2">
              <Building2 className="w-6 h-6 text-accent-blue" aria-hidden="true" />
              <h3 className="font-headline text-title-md text-light-on-surface">
                Builders &amp; Projects
              </h3>
              <p className="text-body-md text-light-on-surface-variant">
                Bulk requirement support for residential towers, commercial spaces, and sites.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product Category Overview */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Product Categories
            </h2>
            <p className="text-body-md text-light-on-surface-variant max-w-prose">
              Select a category to browse available product lines and send an enquiry for your
              project.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {PRODUCT_CATEGORIES.map((category) => (
              <button
                key={category.name}
                type="button"
                onClick={() => onNavigate('products', { category: category.name })}
                className="group text-left bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-3 h-full transition-colors duration-150 hover:border-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
              >
                <div className="flex items-center justify-between gap-3 w-full">
                  <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                    <CategoryIcon category={category.name} className="w-5 h-5" />
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-light-primary transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-headline text-title-lg text-light-primary">{category.name}</h3>
                <p className="text-body-md text-light-on-surface-variant">{category.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brands We Deal In */}
      <section className="bg-light-surface border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                Brands We Deal In
              </h2>
              <p className="text-body-md text-light-on-surface-variant max-w-prose">
                Providing access to established sanitaryware, pipe, and bathware brands for
                residential and commercial requirements.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about', { section: 'brands' })}
              className="inline-flex items-center gap-1.5 text-label-lg text-accent-blue hover:text-light-primary transition-colors duration-150 shrink-0 whitespace-nowrap"
            >
              <span>Explore All Brands</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {BRANDS.map((brand) => (
              <button
                key={brand.name}
                type="button"
                onClick={() => onNavigate('products', { brand: brand.name })}
                className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-5 flex flex-col items-center justify-center text-center gap-2 hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
              >
                <span className="font-headline text-title-lg text-light-primary tracking-tight">
                  {brand.name === 'Coto Bathware' ? 'COTO' : brand.wordmark}
                </span>
                <span className="text-label-md text-light-on-surface-variant">
                  {brand.shortCategory}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose New Raj Sanitation? */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
              Why Choose New Raj Sanitation?
            </h2>
            <p className="text-body-md text-light-on-surface-variant max-w-prose">
              Built around straightforward trade communication, reliable stock access, and
              responsive support for every scale of requirement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="bg-light-surface border border-light-outline-variant rounded-md p-6 flex flex-col gap-3"
                >
                  <header className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-accent-sky text-on-accent-sky flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-headline text-title-md text-light-on-surface">
                      {item.title}
                    </h3>
                  </header>
                  <p className="text-body-md text-light-on-surface-variant">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* From Our Blog */}
      <section className="bg-light-surface border-b border-light-outline-variant py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                From Our Blog
              </h2>
              <p className="text-body-md text-light-on-surface-variant max-w-prose">
                Simple, practical guides to help you choose the right sanitaryware, plumbing
                materials, and bathroom fittings without guesswork.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('blog')}
              className="inline-flex items-center gap-1.5 text-label-lg text-accent-blue hover:text-light-primary transition-colors duration-150 shrink-0 whitespace-nowrap"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {BLOG_ARTICLES.map((article) => (
              <article
                key={article.slug}
                className="group bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-light-primary"
              >
                <button
                  type="button"
                  onClick={() => onNavigate('blog', { blogSlug: article.slug })}
                  className="text-left flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue focus-visible:ring-inset"
                >
                  <div className="aspect-[16/9] w-full bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">
                    <img
                      src={article.imageUrl}
                      alt={article.imageAlt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-2.5 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-label-md text-light-on-surface-variant">
                      <span className="text-accent-blue font-semibold">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-headline text-title-md text-light-primary group-hover:text-accent-blue transition-colors text-balance">
                      {article.title}
                    </h3>
                    <p className="text-body-md text-light-on-surface-variant flex-1">
                      {article.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-label-lg text-accent-blue pt-1">
                      <span>Read Article</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Enquiry CTA Band */}
      <section className="bg-light-primary-container text-light-on-primary-container py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-balance">
              Need a Quote or Product Availability?
            </h2>
            <p className="font-body text-body-lg text-light-on-primary-container/90">
              Share your product list, brand preference, and Mumbai project location. Our team
              responds promptly to individual and trade enquiries.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('enquiry', { section: 'enquiry-form' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-light-surface text-light-primary font-body text-label-lg hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap"
            >
              <span>Send an Enquiry</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
            <a
              href={DEFAULT_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-whatsapp text-on-whatsapp font-body text-label-lg hover:opacity-90 transition-opacity duration-150 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
