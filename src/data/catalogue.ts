export type CategoryKey =
  | 'Pipes & Pipe Fittings'
  | 'Sanitaryware'
  | 'Bathroom Fittings & Accessories'
  | 'Drainage & Infrastructure Products'
  | 'Kitchen Products'
  | 'Industrial & Plumbing Materials';

export interface ProductCategoryInfo {
  name: CategoryKey;
  shortLabel: string;
  description: string;
}

export interface BrandInfo {
  name: string;
  wordmark: string;
  shortCategory: string;
  summary: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: CategoryKey;
  brand: string;
  displayBrand?: string;
  shortCategory?: string;
  imageUrl: string;
  imagePosition?: string;
  description: string;
  featured?: boolean;
  featuredSummary?: string;
}

export const BUSINESS_LOGO_URL = '/assets/aistudio/New_Raj_Sanitation_Logo_ed5b97d1.jpg';

export const BUSINESS_CONTACT = {
  ownerName: 'Aliasgar Chitalwala',
  phonePrimaryDisplay: '+91 98193 36915',
  phonePrimaryHref: 'tel:+919819336915',
  phoneSecondaryDisplay: '+91 83698 95139',
  phoneSecondaryHref: 'tel:+918369895139',
  phoneHref: 'tel:+919819336915',
  phoneFooter: '9819336915 / 8369895139',
  whatsappDisplay: '+91 98193 36915',
  whatsappFooter: '9819336915',
  whatsappNumber: '919819336915',
  emailDisplay: 'newrajsanitation@gmail.com',
  emailFooter: 'newrajsanitation@gmail.com',
  emailHref: 'mailto:newrajsanitation@gmail.com',
  addressDisplay: '1603, Suleman Tower, Grant Road, Mumbai - 400008',
  addressFooter: '1603, Suleman Tower, Grant Road, Mumbai - 400008',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1603+Suleman+Tower+Grant+Road+Mumbai+400008',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_WHATSAPP_URL = buildWhatsAppUrl(
  'Hello New Raj Sanitation, I would like to enquire about products.'
);

export const ALL_CATEGORIES_LABEL = 'All Categories';
export const ALL_BRANDS_LABEL = 'All Brands';

export const PRODUCT_CATEGORIES: ProductCategoryInfo[] = [
  {
    name: 'Pipes & Pipe Fittings',
    shortLabel: 'Pipes & Fittings',
    description: 'PVC pipes and fittings, CPVC pipes and fittings, and complete plumbing pipe solutions.',
  },
  {
    name: 'Sanitaryware',
    shortLabel: 'Sanitaryware',
    description: 'Wash basins, water closets, and bathroom sanitaryware for residential and commercial spaces.',
  },
  {
    name: 'Bathroom Fittings & Accessories',
    shortLabel: 'Fittings & Accessories',
    description: 'Bathroom fittings, faucets, taps, showers, and related bathroom accessories.',
  },
  {
    name: 'Drainage & Infrastructure Products',
    shortLabel: 'Drainage & Infrastructure',
    description: 'RCC Hume pipes, manhole covers, stoneware pipes, and RCC covers for civil projects.',
  },
  {
    name: 'Kitchen Products',
    shortLabel: 'Kitchen Products',
    description: 'Stainless steel sinks and practical kitchen plumbing utilities and accessories.',
  },
  {
    name: 'Industrial & Plumbing Materials',
    shortLabel: 'Industrial & Plumbing',
    description: 'G.I. pipes, general plumbing materials, valves, and related site fittings and supplies.',
  },
];

export const CATALOGUE_CATEGORIES: string[] = [
  ALL_CATEGORIES_LABEL,
  ...PRODUCT_CATEGORIES.map((c) => c.name),
];

export const BRANDS: BrandInfo[] = [
  {
    name: 'Prince',
    wordmark: 'PRINCE',
    shortCategory: 'Pipes & Fittings',
    summary: 'Associated Categories: Pipes & Pipe Fittings (PVC, CPVC, and plumbing pipe solutions).',
  },
  {
    name: 'Astral',
    wordmark: 'ASTRAL',
    shortCategory: 'Plumbing Pipes',
    summary: 'Associated Categories: Pipes & Pipe Fittings (CPVC, uPVC, and drainage pipe systems).',
  },
  {
    name: 'Parryware',
    wordmark: 'PARRYWARE',
    shortCategory: 'Sanitaryware',
    summary: 'Associated Categories: Sanitaryware (wash basins, water closets) & Bathroom Fittings.',
  },
  {
    name: 'Soncera',
    wordmark: 'SONCERA',
    shortCategory: 'Sanitaryware',
    summary: 'Associated Categories: Sanitaryware (water closets, wash basins, and bathroom ceramics).',
  },
  {
    name: 'Coto Bathware',
    wordmark: 'COTO BATHWARE',
    shortCategory: 'Bathware',
    summary: 'Associated Categories: Bathroom Fittings & Accessories (faucets, taps, mixers, and bath accessories).',
  },
  {
    name: 'Wallsun',
    wordmark: 'WALLSUN',
    shortCategory: 'Fittings & Sinks',
    summary: 'Associated Categories: Bathroom Fittings & Accessories and Kitchen Products (stainless steel sinks).',
  },
];

export const CATALOGUE_BRANDS: string[] = [ALL_BRANDS_LABEL, ...BRANDS.map((b) => b.name)];

const CATEGORY_IMAGES: Record<CategoryKey, { url: string; position?: string }> = {
  'Pipes & Pipe Fittings': {
    url: '/src/assets/images/pipes_cpvc_fittings_1797751064746.jpg',
    position: 'center center',
  },
  Sanitaryware: {
    url: '/src/assets/images/ceramic_wash_basin_1797751064411.jpg',
    position: 'center center',
  },
  'Bathroom Fittings & Accessories': {
    url: '/src/assets/images/bathroom_faucets_taps_1797751064947.jpg',
    position: 'center center',
  },
  'Drainage & Infrastructure Products': {
    url: '/src/assets/images/rcc_hume_drainage_1797751066673.jpg',
    position: 'center center',
  },
  'Kitchen Products': {
    url: '/src/assets/images/stainless_steel_sink_1797751066945.jpg',
    position: 'center 76%',
  },
  'Industrial & Plumbing Materials': {
    url: '/src/assets/images/industrial_gi_valves_1797751065871.jpg',
    position: 'center center',
  },
};

export const CATALOGUE_PRODUCTS: ProductItem[] = [
  {
    id: 'pvc-pipes-fittings',
    name: 'PVC Pipes & Fittings',
    category: 'Pipes & Pipe Fittings',
    brand: 'Prince',
    imageUrl: CATEGORY_IMAGES['Pipes & Pipe Fittings'].url,
    imagePosition: CATEGORY_IMAGES['Pipes & Pipe Fittings'].position,
    description:
      'Rigid PVC pipes, bends, tees, and couplers for soil, waste, and rainwater drainage lines.',
  },
  {
    id: 'cpvc-pipes-fittings',
    name: 'CPVC Pipes & Fittings',
    category: 'Pipes & Pipe Fittings',
    brand: 'Astral',
    shortCategory: 'Pipes & Fittings',
    imageUrl: CATEGORY_IMAGES['Pipes & Pipe Fittings'].url,
    imagePosition: CATEGORY_IMAGES['Pipes & Pipe Fittings'].position,
    description:
      'Hot and cold water supply piping and solvent-weld fittings for residential and commercial plumbing.',
    featured: true,
    featuredSummary:
      'Hot and cold water supply piping for residential and commercial plumbing.',
  },
  {
    id: 'upvc-plumbing-pipes',
    name: 'uPVC Plumbing Pipe Solutions',
    category: 'Pipes & Pipe Fittings',
    brand: 'Astral',
    imageUrl: CATEGORY_IMAGES['Pipes & Pipe Fittings'].url,
    imagePosition: CATEGORY_IMAGES['Pipes & Pipe Fittings'].position,
    description:
      'Lead-free uPVC cold water distribution pipes and threaded fittings for building risers.',
  },
  {
    id: 'wash-basins',
    name: 'Ceramic Wash Basins',
    category: 'Sanitaryware',
    brand: 'Parryware',
    shortCategory: 'Sanitaryware',
    imageUrl: CATEGORY_IMAGES.Sanitaryware.url,
    imagePosition: CATEGORY_IMAGES.Sanitaryware.position,
    description:
      'Wall-hung, pedestal, and countertop ceramic wash basins suitable for homes and commercial washrooms.',
    featured: true,
    featuredSummary: 'Wall-hung, pedestal, and countertop wash basins for modern bathrooms.',
  },
  {
    id: 'water-closets',
    name: 'Water Closets (EWC & One-Piece)',
    category: 'Sanitaryware',
    brand: 'Soncera',
    imageUrl: CATEGORY_IMAGES.Sanitaryware.url,
    imagePosition: CATEGORY_IMAGES.Sanitaryware.position,
    description:
      'Floor-mounted and wall-hung water closets designed for durability and easy maintenance.',
  },
  {
    id: 'bathroom-sanitaryware',
    name: 'Bathroom Sanitaryware Range',
    category: 'Sanitaryware',
    brand: 'Parryware',
    imageUrl: CATEGORY_IMAGES.Sanitaryware.url,
    imagePosition: CATEGORY_IMAGES.Sanitaryware.position,
    description:
      'Complete sanitaryware fixtures including urinals, cisterns, and washroom ceramics.',
  },
  {
    id: 'faucets-taps',
    name: 'Faucets & Taps',
    category: 'Bathroom Fittings & Accessories',
    brand: 'Coto Bathware',
    shortCategory: 'Fittings',
    imageUrl: CATEGORY_IMAGES['Bathroom Fittings & Accessories'].url,
    imagePosition: CATEGORY_IMAGES['Bathroom Fittings & Accessories'].position,
    description:
      'Basin mixers, wall mixers, bib cocks, and angle valves with smooth quarter-turn operation.',
    featured: true,
    featuredSummary: 'Basin mixers, pillar cocks, and durable chrome-plated bathroom fittings.',
  },
  {
    id: 'bathroom-fittings',
    name: 'Bathroom Fittings & Showers',
    category: 'Bathroom Fittings & Accessories',
    brand: 'Wallsun',
    imageUrl: CATEGORY_IMAGES['Bathroom Fittings & Accessories'].url,
    imagePosition: CATEGORY_IMAGES['Bathroom Fittings & Accessories'].position,
    description:
      'Overhead showers, health faucets, and concealed diverter fittings for residential bathrooms.',
  },
  {
    id: 'bathroom-accessories',
    name: 'Bathroom Accessories',
    category: 'Bathroom Fittings & Accessories',
    brand: 'Coto Bathware',
    imageUrl: CATEGORY_IMAGES['Bathroom Fittings & Accessories'].url,
    imagePosition: CATEGORY_IMAGES['Bathroom Fittings & Accessories'].position,
    description:
      'Towel rods, soap dishes, robe hooks, and corner shelves for coordinated bathroom installations.',
  },
  {
    id: 'rcc-hume-pipes',
    name: 'RCC Hume Pipes & Covers',
    category: 'Drainage & Infrastructure Products',
    brand: 'General Trade',
    displayBrand: 'Infrastructure',
    shortCategory: 'Drainage',
    imageUrl: CATEGORY_IMAGES['Drainage & Infrastructure Products'].url,
    imagePosition: CATEGORY_IMAGES['Drainage & Infrastructure Products'].position,
    description:
      'Reinforced cement concrete pipes for storm water drainage, culverts, and civil infrastructure.',
    featured: true,
    featuredSummary:
      'Heavy-duty drainage pipes, manhole covers, and RCC covers for site infrastructure.',
  },
  {
    id: 'manhole-covers',
    name: 'Manhole Covers & Frames',
    category: 'Drainage & Infrastructure Products',
    brand: 'General Trade',
    imageUrl: CATEGORY_IMAGES['Drainage & Infrastructure Products'].url,
    imagePosition: CATEGORY_IMAGES['Drainage & Infrastructure Products'].position,
    description:
      'Heavy-duty and medium-duty manhole covers for residential complexes, roads, and commercial sites.',
  },
  {
    id: 'stoneware-pipes-rcc-covers',
    name: 'Stoneware Pipes & RCC Covers',
    category: 'Drainage & Infrastructure Products',
    brand: 'General Trade',
    imageUrl: CATEGORY_IMAGES['Drainage & Infrastructure Products'].url,
    imagePosition: CATEGORY_IMAGES['Drainage & Infrastructure Products'].position,
    description:
      'Glazed stoneware underground drainage pipes and precast RCC chamber covers.',
  },
  {
    id: 'stainless-steel-sinks',
    name: 'Stainless Steel Kitchen Sinks',
    category: 'Kitchen Products',
    brand: 'Wallsun',
    imageUrl: CATEGORY_IMAGES['Kitchen Products'].url,
    imagePosition: CATEGORY_IMAGES['Kitchen Products'].position,
    description:
      'Single-bowl and double-bowl stainless steel kitchen sinks with drainboard options.',
  },
  {
    id: 'gi-pipes-plumbing-materials',
    name: 'G.I. Pipes & General Plumbing Materials',
    category: 'Industrial & Plumbing Materials',
    brand: 'General Trade',
    imageUrl: CATEGORY_IMAGES['Industrial & Plumbing Materials'].url,
    imagePosition: CATEGORY_IMAGES['Industrial & Plumbing Materials'].position,
    description:
      'Galvanised iron pipes, gate valves, flanges, clamps, and general site plumbing supplies.',
  },
];

export const FEATURED_PRODUCTS = CATALOGUE_PRODUCTS.filter((p) => p.featured);

export const CUSTOMER_TYPES = [
  'Individual',
  'Plumber',
  'Contractor',
  'Builder',
  'Business',
  'Other',
];

export const ENQUIRY_CATEGORIES = [
  ...PRODUCT_CATEGORIES.map((c) => c.name),
  'Multiple / General Enquiry',
];

export const ENQUIRY_BRANDS = [
  { label: 'No Preference', value: '' },
  ...BRANDS.map((b) => ({ label: b.name, value: b.name })),
  { label: 'Other', value: 'Other' },
];
