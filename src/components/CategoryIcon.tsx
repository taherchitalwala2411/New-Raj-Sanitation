import {
  Bath,
  Droplets,
  HardHat,
  Layers,
  Wrench,
  UtensilsCrossed,
} from 'lucide-react';
import type { CategoryKey } from '../data/catalogue';

interface CategoryIconProps {
  category: CategoryKey | string;
  className?: string;
}

export function CategoryIcon({ category, className = 'w-5 h-5' }: CategoryIconProps) {
  switch (category) {
    case 'Pipes & Pipe Fittings':
      return <Layers className={className} aria-hidden="true" />;
    case 'Sanitaryware':
      return <Bath className={className} aria-hidden="true" />;
    case 'Bathroom Fittings & Accessories':
      return <Droplets className={className} aria-hidden="true" />;
    case 'Drainage & Infrastructure Products':
      return <HardHat className={className} aria-hidden="true" />;
    case 'Kitchen Products':
      return <UtensilsCrossed className={className} aria-hidden="true" />;
    case 'Industrial & Plumbing Materials':
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
