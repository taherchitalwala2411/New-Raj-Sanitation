import { useEffect } from 'react';
import { ArrowRight, MessageCircle, X } from 'lucide-react';
import { buildWhatsAppUrl, type ProductItem } from '../data/catalogue';
import { ProductMedia } from './ProductMedia';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onEnquire: (product: ProductItem) => void;
}

export function ProductModal({ product, onClose, onEnquire }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const whatsappUrl = buildWhatsAppUrl(
    `Hello New Raj Sanitation, I would like to enquire about: ${product.name} (${product.brand}).`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-inverse-surface/65 backdrop-blur-[2px]"
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-md max-w-xl w-full overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-light-outline-variant shrink-0">
          <span className="text-label-md text-accent-blue font-medium">{product.category}</span>
          <button
            type="button"
            aria-label="Close product details"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <ProductMedia
            src={product.imageUrl}
            alt={product.imageAlt}
            category={product.category}
            objectPosition={product.imagePosition}
            aspectClassName="aspect-[16/9]"
            zoomOnHover={false}
          />

          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <h2
                id="modal-product-title"
                className="font-headline text-headline-md text-light-primary text-balance"
              >
                {product.name}
              </h2>
              <span className="text-label-md text-accent-blue font-semibold shrink-0 pt-1.5">
                {product.brand}
              </span>
            </div>

            <p className="text-body-md text-light-on-surface-variant">{product.description}</p>

            <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-4 flex flex-col gap-1">
              <span className="text-label-md text-light-on-surface-variant">
                Availability &amp; Pricing
              </span>
              <span className="text-body-md text-light-on-surface">
                Available for individual and bulk project enquiries across Mumbai and surrounding
                regions.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="button"
                onClick={() => onEnquire(product)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary-container text-light-on-primary-container text-label-lg hover:bg-light-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-blue whitespace-nowrap"
              >
                <span>Enquire About This Product</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-whatsapp text-on-whatsapp text-label-lg hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
