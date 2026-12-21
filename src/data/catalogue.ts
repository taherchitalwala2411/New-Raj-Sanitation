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
  imageAlt: string;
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

const CATEGORY_IMAGES: Record<CategoryKey, { url: string; position?: string; alt: string }> = {
  'Pipes & Pipe Fittings': {
    url: '/src/assets/images/real_pipes_cpvc_site_1797825710341.jpg',
    position: 'center center',
    alt: 'Rows of cream CPVC and white uPVC plumbing pipes with elbow and tee fittings organised in wooden storage racks inside a Mumbai sanitation supply shop',
  },
  Sanitaryware: {
    url: '/src/assets/images/real_sanitaryware_showroom_1797825709747.jpg',
    position: 'center center',
    alt: 'White ceramic wash basin installed on a speckled granite bathroom counter beside a wall mirror and frosted apartment window in Mumbai',
  },
  'Bathroom Fittings & Accessories': {
    url: '/src/assets/images/real_bathroom_fittings_installed_1797825711827.jpg',
    position: 'center center',
    alt: 'Polished chrome wall mixer faucet, pillar tap, and handheld shower head mounted on light beige matte tiles inside a real home bathroom',
  },
  'Drainage & Infrastructure Products': {
    url: '/src/assets/images/real_drainage_rcc_yard_1797825710450.jpg',
    position: 'center center',
    alt: 'Heavy reinforced concrete RCC Hume drainage pipes stacked beside round cast-iron sewer manhole covers at an outdoor construction supply yard in Mumbai',
  },
  'Kitchen Products': {
    url: '/src/assets/images/real_kitchen_sink_installed_1797825713470.jpg',
    position: 'center center',
    alt: 'Brushed stainless steel double-bowl kitchen sink with drainboard and tall gooseneck mixer tap installed on a granite counter by a bright kitchen window',
  },
  'Industrial & Plumbing Materials': {
    url: '/src/assets/images/real_industrial_gi_godown_1797825713085.jpg',
    position: 'center center',
    alt: 'Threaded galvanised iron GI pipes, heavy brass gate valves, steel flanges, and rubber-lined pipe clamps laid out on a wooden counter inside a hardware shop',
  },
};

export const CATALOGUE_PRODUCTS: ProductItem[] = [
  {
    id: 'pvc-pipes-fittings',
    name: 'PVC Pipes & Fittings',
    category: 'Pipes & Pipe Fittings',
    brand: 'Prince',
    imageUrl: CATEGORY_IMAGES['Pipes & Pipe Fittings'].url,
    imageAlt:
      'Prince rigid PVC drainage pipes, bends, and couplers stacked in wooden racks inside a Mumbai plumbing supply shop',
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
    imageAlt:
      'Cream Astral CPVC hot and cold water pipes with solvent-weld elbow and tee fittings organised on wooden racks',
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
    imageAlt:
      'White lead-free Astral uPVC cold water pipes stacked in labelled shop shelves alongside matching threaded pipe fittings',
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
    imageAlt:
      'Glossy white ceramic countertop wash basin with chrome pillar tap installed on a granite ledge inside an apartment bathroom',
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
    imageAlt:
      'Clean white sanitaryware installation inside a daylight-lit Mumbai apartment washroom representing Soncera water closets',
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
    imageAlt:
      'Everyday apartment bathroom setup with white ceramic basin, granite shelf, wall mirror, and practical plumbing layout',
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
    imageAlt:
      'Installed polished chrome wall mixer faucet, pillar tap, and handheld shower head against beige bathroom tiles',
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
    imageAlt:
      'Chrome handheld shower mounted next to a wall mixer tap with braided steel hose inside a home bathroom',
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
    imageAlt:
      'Coordinated chrome bathroom taps and wall-mounted hardware arranged around a white ceramic wash basin',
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
    imageAlt:
      'Large grey reinforced cement concrete RCC Hume pipes stacked next to heavy round cast-iron manhole covers at an outdoor supply yard',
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
    imageAlt:
      'Round heavy-duty cast-iron sewer manhole covers resting on a wooden pallet beside stacked RCC drainage pipes',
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
    imageAlt:
      'Outdoor drainage supply yard stocking concrete pipes and heavy chamber covers for underground civil infrastructure work',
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
    imageAlt:
      'Brushed stainless steel double-bowl kitchen sink with drainboard and gooseneck faucet installed beside a sunlit apartment window',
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
    imageAlt:
      'Threaded galvanised iron GI pipes, two solid brass gate valves, steel flanges, and rubber-lined clamps on a hardware shop counter',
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
