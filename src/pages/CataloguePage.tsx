import { useMemo } from 'react';
import { Search, SearchX, X } from 'lucide-react';
import {
  ALL_BRANDS_LABEL,
  ALL_CATEGORIES_LABEL,
  CATALOGUE_BRANDS,
  CATALOGUE_CATEGORIES,
  CATALOGUE_PRODUCTS,
  type ProductItem,
} from '../data/catalogue';
import { ProductMedia } from '../components/ProductMedia';
import type { NavigationOptions, PageId } from '../types/navigation';

interface CataloguePageProps {
  activeCategory: string;
  activeBrand: string;
  searchQuery: string;
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onSearchChange: (query: string) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: ProductItem) => void;
  onNavigate: (page: PageId, options?: NavigationOptions) => void;
}

export function CataloguePage({
  activeCategory,
  activeBrand,
  searchQuery,
  onCategoryChange,
  onBrandChange,
  onSearchChange,
  onResetFilters,
  onSelectProduct,
  onNavigate,
}: CataloguePageProps) {
  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((item) => {
      const matchCategory =
        activeCategory === ALL_CATEGORIES_LABEL || item.category === activeCategory;
      const matchBrand = activeBrand === ALL_BRANDS_LABEL || item.brand === activeBrand;
      const matchQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchCategory && matchBrand && matchQuery;
    });
  }, [activeCategory, activeBrand, searchQuery]);

  const hasFilters =
    activeCategory !== ALL_CATEGORIES_LABEL ||
    activeBrand !== ALL_BRANDS_LABEL ||
    searchQuery.trim().length > 0;

  return (
    <>
      {/* Catalogue Header & Search Controls */}
      <section className="bg-light-surface border-b border-light-outline-variant py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary">
                Product Catalogue
              </h1>
              <p className="text-body-md text-light-on-surface-variant max-w-prose">
                Search by product name, category, or brand. Request availability and pricing
                directly through our enquiry form or WhatsApp.
              </p>
            </div>

            <div className="w-full md:w-96">
              <label className="flex flex-col gap-1">
                <span className="sr-only">Search products</span>
                <div className="relative flex items-center">
                  <Search
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => onSearchChange(event.target.value)}
                    placeholder="Search products, categories, or brands..."
                    className="w-full pl-10 pr-9 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-on-surface text-body-md placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => onSearchChange('')}
                      className="absolute right-2.5 p-1 text-light-on-surface-variant hover:text-light-primary rounded"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* Category Filters */}
          <div className="flex flex-col gap-2">
            <span className="text-label-md text-light-on-surface-variant">Filter by Category</span>
            <div className="flex flex-wrap items-center gap-2">
              {CATALOGUE_CATEGORIES.map((category) => {
                const isSelected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onCategoryChange(category)}
                    className={`inline-flex items-center px-3.5 py-2 min-h-[40px] rounded font-body text-label-lg sm:whitespace-nowrap text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue ${
                      isSelected
                        ? 'bg-light-primary-container text-light-on-primary-container border border-light-primary-container'
                        : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low hover:border-light-primary'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brand Filters */}
          <div className="flex flex-col gap-2">
            <span className="text-label-md text-light-on-surface-variant">Filter by Brand</span>
            <div className="flex flex-wrap items-center gap-2">
              {CATALOGUE_BRANDS.map((brand) => {
                const isSelected = brand === activeBrand;
                return (
                  <button
                    key={brand}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onBrandChange(brand)}
                    className={`inline-flex items-center px-3.5 py-2 min-h-[40px] rounded font-body text-label-md whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue ${
                      isSelected
                        ? 'bg-accent-sky text-on-accent-sky border border-accent-blue font-semibold'
                        : 'border border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary hover:text-light-primary'
                    }`}
                  >
                    {brand}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Catalogue Results Grid */}
      <section className="bg-light-surface-container-low py-12 flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <p className="text-body-md text-light-on-surface-variant tabular-nums">
              Showing {filteredProducts.length} product{filteredProducts.length === 1 ? '' : 's'}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-label-lg text-accent-blue hover:text-light-primary transition-colors duration-150 whitespace-nowrap"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredProducts.map((item) => (
                <article
                  key={item.id}
                  className="group bg-light-surface border border-light-outline-variant rounded-md overflow-hidden flex flex-col h-full transition-colors duration-150 hover:border-light-primary"
                >
                  <ProductMedia
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    category={item.category}
                    objectPosition={item.imagePosition}
                  />
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <div className="flex items-center gap-2 text-label-md text-light-on-surface-variant">
                      <span className="text-accent-blue font-semibold">{item.brand}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.category}</span>
                    </div>
                    <h2 className="font-headline text-title-lg text-light-on-surface">
                      {item.name}
                    </h2>
                    <p className="text-body-md text-light-on-surface-variant flex-1">
                      {item.description}
                    </p>
                  </div>
                  <footer className="px-5 pb-5 pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-primary font-body text-label-lg hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap"
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('enquiry', {
                          section: 'enquiry-form',
                          prefill: {
                            product: item.name,
                            category: item.category,
                            brand: item.brand === 'General Trade' ? '' : item.brand,
                          },
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center px-4 py-2.5 rounded bg-light-primary-container text-light-on-primary-container font-body text-label-lg hover:bg-light-primary transition-colors duration-150 whitespace-nowrap"
                    >
                      Enquire
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-light-surface border border-light-outline-variant rounded-md p-10 text-center flex flex-col items-center gap-3">
              <SearchX className="w-12 h-12 text-light-outline" aria-hidden="true" />
              <h2 className="font-headline text-title-lg text-light-on-surface">
                No matching products found
              </h2>
              <p className="text-body-md text-light-on-surface-variant max-w-md">
                Try clearing your search or selecting a different category. If you are looking for a
                specific item, send us an enquiry directly.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="px-5 py-2.5 rounded border border-light-outline-variant bg-light-surface text-light-primary text-label-lg hover:bg-light-surface-container-low transition-colors"
                >
                  Reset Filters
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('enquiry', { section: 'enquiry-form' })}
                  className="px-5 py-2.5 rounded bg-light-primary-container text-light-on-primary-container text-label-lg hover:bg-light-primary transition-colors"
                >
                  Send Custom Enquiry
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
