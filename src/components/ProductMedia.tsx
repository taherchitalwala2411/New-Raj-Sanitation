import { useState } from 'react';
import { CategoryIcon } from './CategoryIcon';
import type { CategoryKey } from '../data/catalogue';

interface ProductMediaProps {
  src: string;
  alt: string;
  category: CategoryKey;
  objectPosition?: string;
  aspectClassName?: string;
  zoomOnHover?: boolean;
}

export function ProductMedia({
  src,
  alt,
  category,
  objectPosition = 'center center',
  aspectClassName = 'aspect-[4/3]',
  zoomOnHover = true,
}: ProductMediaProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`${aspectClassName} w-full bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden relative flex items-center justify-center`}
    >
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          style={{ objectPosition }}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ease-out ${
            zoomOnHover ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-2 p-6 text-center bg-gradient-to-br from-light-surface-container-low via-accent-sky/30 to-light-surface-container w-full h-full">
          <CategoryIcon category={category} className="w-10 h-10 text-light-outline" />
          <span className="text-label-md text-light-on-surface-variant">{category}</span>
        </div>
      )}
    </div>
  );
}
