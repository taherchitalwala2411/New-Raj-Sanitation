import type { CategoryKey } from './catalogue';

export type InlineSegment =
  | { type: 'text'; value: string }
  | { type: 'articleLink'; slug: string; label: string }
  | { type: 'categoryLink'; category: CategoryKey; label: string }
  | { type: 'contactLink'; label: string }
  | { type: 'externalLink'; href: string; label: string };

export interface BlogSubSection {
  subheading: string;
  paragraphs: InlineSegment[][];
}

export interface BlogSection {
  question: string;
  directAnswer: string;
  paragraphs: InlineSegment[][];
  subsections?: BlogSubSection[];
  points?: string[];
}

export interface ReputedSource {
  label: string;
  href: string;
  note: string;
}

export interface BlogArticle {
  slug: string;
  category: CategoryKey;
  titleTag: string;
  metaDescription: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  title: string;
  excerpt: string;
  publishedDate: string;
  isoDate: string;
  readTime: string;
  author: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
  imageSizeLabel: string;
  intro: InlineSegment[][];
  sections: BlogSection[];
  takeaways: string[];
  sources: ReputedSource[];
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'jaquar-sanitaryware-guide',
    category: 'Sanitaryware',
    titleTag: 'Jaquar Sanitaryware: Wash Basins & Toilets Guide | NRS',
    metaDescription:
      'Compare Jaquar Sanitaryware options including every Jaquar wash basin style and Jaquar toilets for Mumbai homes. Read our simple buying guide and enquire.',
    primaryKeyword: 'Jaquar Sanitaryware',
    relatedKeywords: ['Jaquar wash basin', 'Jaquar toilets'],
    title: 'Jaquar Sanitaryware: A Simple Guide to Choosing Wash Basins and Toilets',
    excerpt:
      'Shopping for Jaquar Sanitaryware in a compact Mumbai flat? Here is a clear, plain-English look at picking the right Jaquar wash basin and Jaquar toilets.',
    publishedDate: '12 Dec 2026',
    isoDate: '2026-12-12',
    readTime: '5 min read',
    author: 'Aliasgar Chitalwala',
    imageUrl: '/src/assets/images/blog_sanitaryware_guide_1797823140610.jpg',
    imageAlt:
      'Modern renovated Mumbai apartment bathroom featuring a white ceramic countertop wash basin on a granite ledge, a wall-hung western toilet with concealed flush plate, grey matte wall tiles, and natural morning light from a frosted wooden window',
    imageCaption:
      'A well-spaced white ceramic basin and wall-hung toilet keep everyday Mumbai bathrooms easy to clean and uncluttered.',
    imageSizeLabel: '224 KB',
    intro: [
      [
        {
          type: 'text',
          value:
            'When families walk into our Grant Road shop to renovate a bathroom, ',
        },
        {
          type: 'text',
          value:
            'Jaquar Sanitaryware is one of the first names they ask about. People like the clean shapes, sturdy glaze, and reliable warranty support. Still, standing in front of a thick catalogue can feel confusing when you just want a basin and toilet that fit comfortably inside a Mumbai apartment.',
        },
      ],
      [
        {
          type: 'text',
          value:
            'This guide explains how to pick the right pieces without drowning in showroom jargon. You can also explore our full ',
        },
        {
          type: 'categoryLink',
          category: 'Sanitaryware',
          label: 'sanitaryware product catalogue',
        },
        {
          type: 'text',
          value:
            ' or check our ',
        },
        {
          type: 'articleLink',
          slug: 'bathroom-fittings-guide',
          label: 'bathroom fittings buying guide',
        },
        {
          type: 'text',
          value:
            ' when pairing taps with your new ceramics.',
        },
      ],
    ],
    sections: [
      {
        question: 'Why do so many homeowners choose Jaquar Sanitaryware?',
        directAnswer:
          'Homeowners choose Jaquar Sanitaryware because its vitreous china ceramics use a smooth, anti-germ glaze that resists stains, stays easy to wipe down, and offers dependable spare parts availability across India.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'A bathroom fixture has to look decent on day one and still feel hygienic five years later. With coastal humidity and daily hard-water splashes in Mumbai, thin ceramic coatings turn dull very fast. You can browse official model specifications directly on the ',
            },
            {
              type: 'externalLink',
              href: 'https://www.jaquar.com',
              label: 'official Jaquar Sanitaryware website',
            },
            {
              type: 'text',
              value:
                ' to confirm exact dimensions before your plumber marks the wall.',
            },
          ],
        ],
        subsections: [
          {
            subheading: 'Matching your ceramics to quality plumbing underneath',
            paragraphs: [
              [
                {
                  type: 'text',
                  value:
                    'Even the best toilet or basin works poorly if hidden risers and shut-off valves behind the wall are weak. If your building is replacing main lines during renovation, read our ',
                },
                {
                  type: 'articleLink',
                  slug: 'gi-pipes-guide',
                  label: 'GI pipes and plumbing materials guide',
                },
                {
                  type: 'text',
                  value: ' before the tiling crew starts.',
                },
              ],
            ],
          },
        ],
      },
      {
        question: 'Which Jaquar wash basin style works best for compact bathrooms?',
        directAnswer:
          'For tight Mumbai bathrooms, a wall-hung or semi-pedestal Jaquar wash basin saves floor space and makes mopping easier, while countertop basins work best when you already have a granite slab with cabinet storage underneath.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'Bowl depth matters just as much as outer size. Very shallow flat bowls look stylish in photos, yet strong tap water tends to splash right onto the mirror and floor. A gently curved, deeper Jaquar wash basin keeps water inside where it belongs and cuts down on wiping every morning.',
            },
          ],
        ],
        subsections: [
          {
            subheading: 'Checking tap height and splash room',
            paragraphs: [
              [
                {
                  type: 'text',
                  value:
                    'If you pick a table-top basin, match it with a tall basin mixer so you can comfortably fit your hands underneath the spout. Pair wall-hung basins with compact pillar taps or wall mixers so there is zero awkward overhang.',
                },
              ],
            ],
          },
        ],
      },
      {
        question: 'How do you pick between wall-hung and single-piece Jaquar toilets?',
        directAnswer:
          'Wall-hung Jaquar toilets are ideal for modern bathrooms where you want an open floor and quieter flushing, whereas single-piece floor-mounted toilets suit quick replacements without breaking the wall for a concealed cistern.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'Rimless flushing designs inside newer Jaquar toilets help rinse the whole bowl evenly with less water and fewer hidden corners for grime. Before paying for any model, always confirm whether your bathroom outlet is S-trap (floor drain) or P-trap (wall drain) and measure the centre distance from the finished wall.',
            },
          ],
          [
            {
              type: 'text',
              value:
                'Checking ceramic standards from the ',
            },
            {
              type: 'externalLink',
              href: 'https://www.bis.gov.in',
              label: 'Bureau of Indian Standards portal',
            },
            {
              type: 'text',
              value:
                ' is also a smart habit for contractors buying large batches for housing societies or commercial offices.',
            },
          ],
        ],
        points: [
          'Measure door swing clearance and legroom before confirming the projection length of a WC.',
          'Leave the concealed cistern flush plate accessible for future washer or valve servicing.',
          'Check soft-close seat cover hinge availability so replacements stay simple years later.',
          'Double-check trap measurements (S-trap vs. P-trap) with your plumber before dispatch.',
        ],
      },
    ],
    takeaways: [
      'Measure your real wall width and door swing before selecting any Jaquar wash basin.',
      'Choose rimless Jaquar toilets for easier cleaning and steady water-saving flushing.',
      'Confirm S-trap or P-trap drain alignment with your plumber prior to ordering.',
      'Pair good sanitaryware with dependable fittings and proper shut-off valves.',
    ],
    sources: [
      {
        label: 'Jaquar Official Website',
        href: 'https://www.jaquar.com',
        note: 'Official product catalogues, dimensions, and sanitaryware specifications.',
      },
      {
        label: 'Bureau of Indian Standards (BIS)',
        href: 'https://www.bis.gov.in',
        note: 'National Indian standards for vitreous sanitary appliances and plumbing compliance.',
      },
    ],
  },
  {
    slug: 'gi-pipes-guide',
    category: 'Industrial & Plumbing Materials',
    titleTag: 'GI Pipes Guide: Price per Kg & Plumbing Materials | NRS',
    metaDescription:
      'Learn how GI pipes work, what decides gi pipe price per kg, and which plumbing materials last in Mumbai buildings. Read our clear guide and request a quote.',
    primaryKeyword: 'GI pipes',
    relatedKeywords: ['gi pipe price per kg', 'plumbing materials'],
    title: 'GI Pipes Guide: Understanding Price per Kg and Everyday Plumbing Materials',
    excerpt:
      'Contractors and society committees often ask about GI pipes, today’s gi pipe price per kg, and how to pick reliable plumbing materials. Here is the plain-English answer.',
    publishedDate: '05 Dec 2026',
    isoDate: '2026-12-05',
    readTime: '5 min read',
    author: 'Aliasgar Chitalwala',
    imageUrl: '/src/assets/images/blog_industrial_plumbing_1797823141314.jpg',
    imageAlt:
      'Stacks of threaded galvanised iron GI pipes, five solid brass gate valves, steel flanges, and metal pipe elbows resting on a concrete counter inside an Indian plumbing supply godown with daylight streaming through an open doorway',
    imageCaption:
      'Properly coated GI pipes, heavy brass gate valves, and machined flanges stay dependable on exposed risers and pump lines.',
    imageSizeLabel: '214 KB',
    intro: [
      [
        {
          type: 'text',
          value:
            'Nobody thinks about GI pipes until a rusted outdoor riser starts dripping near a building staircase. Even though plastic CPVC and uPVC handle most indoor flat piping today, galvanised iron pipes still do the toughest jobs on terrace tank lines, booster pump headers, and exposed shafts across Mumbai.',
        },
      ],
      [
        {
          type: 'text',
          value:
            'If you are reviewing a contractor’s bill or planning a society repair, this guide answers the most common questions on pipe grades, pricing, and supporting items. You can also explore our ',
        },
        {
          type: 'categoryLink',
          category: 'Industrial & Plumbing Materials',
          label: 'industrial and plumbing materials range',
        },
        {
          type: 'text',
          value: ' or read our ',
        },
        {
          type: 'articleLink',
          slug: 'jaquar-sanitaryware-guide',
          label: 'Jaquar Sanitaryware buying guide',
        },
        {
          type: 'text',
          value: ' for finishing your bathrooms afterwards.',
        },
      ],
    ],
    sections: [
      {
        question: 'Where are GI pipes still the right choice over plastic pipes?',
        directAnswer:
          'GI pipes remain the preferred choice for exposed outdoor lines, overhead water tank outlets, fire-line connections, and pump rooms because their steel body handles sunlight, pressure surges, and accidental impacts better than standard plastic pipes.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'When buying steel pipes in India, look for pipes manufactured to IS 1239 specifications published by the ',
            },
            {
              type: 'externalLink',
              href: 'https://www.bis.gov.in',
              label: 'Bureau of Indian Standards (IS 1239)',
            },
            {
              type: 'text',
              value:
                '. Light (Class A), Medium (Class B), and Heavy (Class C) pipes carry different wall thicknesses—for high-pressure risers and society pump rooms, Medium or Heavy grade is usually worth the extra cost.',
            },
          ],
        ],
        subsections: [
          {
            subheading: 'Inspecting zinc coating and thread quality',
            paragraphs: [
              [
                {
                  type: 'text',
                  value:
                    'Good galvanising looks even without bare dark patches or flaky bumps. Clean, crisp end threads help elbows and unions seal tightly with PTFE tape so you do not end up with slow seepage inside damp wall ducts.',
                },
              ],
            ],
          },
        ],
      },
      {
        question: 'What decides the gi pipe price per kg in Mumbai?',
        directAnswer:
          'The gi pipe price per kg shifts based on raw steel market rates, zinc coating thickness, wall class (Light, Medium, or Heavy), pipe diameter, brand certification, and order quantity.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'Two quotes for the exact same diameter can look very different if one supplier is quoting a thin Light-class pipe and another is quoting an IS-marked Medium or Heavy pipe. Always compare pipes by both nominal size and actual weight per metre rather than glancing only at the lowest rate per foot.',
            },
          ],
          [
            {
              type: 'text',
              value:
                'Because steel rates fluctuate weekly, the smartest way to budget a society or site job is to share your required diameters and lengths through our ',
            },
            {
              type: 'contactLink',
              label: 'Grant Road enquiry form',
            },
            {
              type: 'text',
              value:
                ' so we can share a current, itemised rate instead of outdated online numbers.',
            },
          ],
        ],
        subsections: [
          {
            subheading: 'Weight checks help prevent thin-wall shortcuts',
            paragraphs: [
              [
                {
                  type: 'text',
                  value:
                    'Contractors experienced with municipal and commercial jobs routinely verify pipe class color bands (yellow for Light, blue for Medium, red for Heavy) on delivery before unloading onto the site.',
                },
              ],
            ],
          },
        ],
      },
      {
        question: 'Which supporting plumbing materials should you buy along with GI pipes?',
        directAnswer:
          'Alongside GI pipes, always pair heavy brass gate valves, matched steel flanges with gaskets, rubber-lined pipe clamps, proper sealing tape, and spare unions so joints stay leak-free and easy to service later.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'A strong pipe run is only as dependable as the small plumbing materials holding it together. Cheap lightweight valves often jam shut after one monsoon, making emergency shut-offs frustrating during a leak. Adding extra isolation valves on each floor branch lets plumbers repair one section without cutting water for the entire building.',
            },
          ],
          [
            {
              type: 'text',
              value:
                'Once the riser and supply lines are tested, make sure the inside fittings hold up just as well by reading our ',
            },
            {
              type: 'articleLink',
              slug: 'bathroom-fittings-guide',
              label: 'guide to choosing durable bathroom fittings',
            },
            {
              type: 'text',
              value:
                ', and consult official manufacturer resources like ',
            },
            {
              type: 'externalLink',
              href: 'https://www.jaquar.com',
              label: 'Jaquar technical bathware documentation',
            },
            {
              type: 'text',
              value: ' when planning inlet pressures and heights.',
            },
          ],
        ],
        points: [
          'Match the pipe class (A, B, or C) to your building’s water pressure and location.',
          'Compare gi pipe price per kg alongside verified weight per metre and brand stamp.',
          'Choose rubber-lined clamps on vertical shafts to stop pipe rattling and joint stress.',
          'Keep a few spare nipples, unions, and reducers on site to avoid mid-day work delays.',
        ],
      },
    ],
    takeaways: [
      'Use Medium or Heavy class IS 1239 GI pipes for risers, tanks, and pump lines.',
      'Always evaluate gi pipe price per kg using actual weight and wall class, not just price per foot.',
      'Buy matching plumbing materials—brass valves, flanges, gaskets, and clamps—together.',
      'Install extra shut-off valves at key branches to make future building repairs simple.',
    ],
    sources: [
      {
        label: 'Bureau of Indian Standards (IS 1239)',
        href: 'https://www.bis.gov.in',
        note: 'Official Indian standard covering mild steel and galvanised iron (GI) tubes and fittings.',
      },
      {
        label: 'Jaquar Technical Resources',
        href: 'https://www.jaquar.com',
        note: 'Helpful guidance on pairing domestic water pressure lines with modern fixtures.',
      },
    ],
  },
  {
    slug: 'bathroom-fittings-guide',
    category: 'Bathroom Fittings & Accessories',
    titleTag: 'Bathroom Fittings: Kohler, Cera & Buying Tips | NRS',
    metaDescription:
      'Choose reliable bathroom fittings and compare bathroom fittings Kohler and bathroom fittings Cera options for Mumbai homes. Read our simple guide and enquire.',
    primaryKeyword: 'Bathroom fittings',
    relatedKeywords: ['bathroom fittings kohler', 'bathroom fittings cera'],
    title: 'Bathroom Fittings Guide: Comparing Kohler, Cera, and Everyday Essentials',
    excerpt:
      'From quarter-turn taps to hidden angle cocks, here is how to choose durable bathroom fittings and compare bathroom fittings Kohler and bathroom fittings Cera clearly.',
    publishedDate: '28 Nov 2026',
    isoDate: '2026-11-28',
    readTime: '5 min read',
    author: 'Aliasgar Chitalwala',
    imageUrl: '/src/assets/images/blog_bathroom_fittings_1797823141228.jpg',
    imageAlt:
      'Close-up daylight photograph of a polished chrome bathroom basin mixer tap with water droplets, stainless steel towel ring with grey hand towel, white soap dish, toothbrush glass, and an overhead rain shower arm reflected in a wall mirror',
    imageCaption:
      'Picking taps, shower arms, towel rings, and angle valves together keeps finishes consistent across the entire bathroom.',
    imageSizeLabel: '205 KB',
    intro: [
      [
        {
          type: 'text',
          value:
            'Almost every renovation follows the same pattern. Tiles are laid, granite is polished, and right before moving in the plumber asks for the angle cocks, health faucet, and towel rail. Because you touch bathroom fittings twenty times a day, rushing those small items leads to dripping handles and flaky chrome far too soon.',
        },
      ],
      [
        {
          type: 'text',
          value:
            'This quick guide helps you count every essential fitting ahead of time and compare popular brand styles without guesswork. You can also explore our ',
        },
        {
          type: 'categoryLink',
          category: 'Bathroom Fittings & Accessories',
          label: 'bathroom fittings and accessories catalogue',
        },
        {
          type: 'text',
          value: ' or read our ',
        },
        {
          type: 'articleLink',
          slug: 'jaquar-sanitaryware-guide',
          label: 'Jaquar Sanitaryware guide',
        },
        {
          type: 'text',
          value: ' before locking in your wash basin layout.',
        },
      ],
    ],
    sections: [
      {
        question: 'Which bathroom fittings do people forget until the tiles are finished?',
        directAnswer:
          'Homeowners most often forget angle valves for geysers and washing machines, health faucets with braided hoses, concealed diverter bodies, floor drain traps, and matching towel rails or robe hooks.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'Before buying a large overhead rain shower, sit down with your plumber and count every water inlet and drain hole in the room. Concealed diverter bodies must go inside the wall before waterproofing and tiling—wait too long and you will be forced to chip finished tiles.',
            },
          ],
          [
            {
              type: 'text',
              value:
                'Water pressure matters too. Oversized rain showers feel great with a booster pump, whereas standard upper-floor gravity tank lines work better with efficient aerator-fitted heads. For proper riser strength behind the wall, review our ',
            },
            {
              type: 'articleLink',
              slug: 'gi-pipes-guide',
              label: 'GI pipes and plumbing materials guide',
            },
            {
              type: 'text',
              value: '.',
            },
          ],
        ],
      },
      {
        question: 'How do bathroom fittings Kohler compare for modern home projects?',
        directAnswer:
          'Bathroom fittings Kohler stand out for precision finishing, multi-layer corrosion-resistant coatings, contemporary faucet shapes, and smooth ceramic disc cartridges suited to mid-to-premium residential and boutique commercial spaces.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'If you want bold matte finishes, slim minimalist levers, or coordinated shower panels, checking the ',
            },
            {
              type: 'externalLink',
              href: 'https://www.kohler.co.in',
              label: 'official Kohler India faucets and fittings catalogue',
            },
            {
              type: 'text',
              value:
                ' helps you shortlist exact model codes and flow ratings early. Remember to check spare cartridge lead times and avoid harsh acid bathroom cleaners that wear away protective plating.',
            },
          ],
        ],
      },
      {
        question: 'Are bathroom fittings Cera a practical choice for family homes and budgets?',
        directAnswer:
          'Yes—bathroom fittings Cera are widely chosen for everyday Indian homes and builder projects because they balance dependable brass construction, water-saving aerators, easy maintenance, and practical pricing across full ranges.',
        paragraphs: [
          [
            {
              type: 'text',
              value:
                'When equipping multiple bathrooms across a family home or rental apartment, keeping total hardware spending sensible matters. Exploring the ',
            },
            {
              type: 'externalLink',
              href: 'https://www.cera-india.com',
              label: 'official Cera Sanitaryware and fittings website',
            },
            {
              type: 'text',
              value:
                ' makes it easy to match bib cocks, pillar taps, mixers, and accessories in one consistent chrome finish.',
            },
          ],
        ],
        subsections: [
          {
            subheading: 'Simple care tips for humid Mumbai bathrooms',
            paragraphs: [
              [
                {
                  type: 'text',
                  value:
                    'Coastal humidity and hard-water spots show up quickly on shiny metal. Wiping taps once a week with a soft microfibre cloth and mild soap water keeps both chrome and brushed steel looking fresh without stripping the finish.',
                },
              ],
            ],
          },
        ],
        points: [
          'Count every inlet point (basin, WC, geyser, washing machine) to order enough angle cocks.',
          'Pick quarter-turn ceramic-cartridge faucets for smooth, drip-free shut-off.',
          'Order towel rods, soap dishes, robe hooks, and corner shelves in the same finish together.',
          'Verify braided steel hoses with solid brass nuts on health faucets to prevent sudden bursts.',
        ],
      },
    ],
    takeaways: [
      'List concealed diverters and angle valves before tiling starts so nothing gets missed.',
      'Compare bathroom fittings Kohler for design-led finishes and bathroom fittings Cera for practical everyday value.',
      'Match shower head size to your actual apartment water pressure.',
      'Clean brass and steel fittings with mild soap and a soft cloth rather than harsh acids.',
    ],
    sources: [
      {
        label: 'Kohler India Official Website',
        href: 'https://www.kohler.co.in',
        note: 'Official faucet specifications, finish options, and care guidelines.',
      },
      {
        label: 'Cera Sanitaryware Official Website',
        href: 'https://www.cera-india.com',
        note: 'Complete faucet, shower, and coordinated bathware collections for Indian homes.',
      },
    ],
  },
];

export const BLOG_CATEGORIES = [
  'All Topics',
  'Sanitaryware',
  'Industrial & Plumbing Materials',
  'Bathroom Fittings & Accessories',
] as const;
