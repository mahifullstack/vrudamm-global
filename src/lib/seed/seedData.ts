import bcrypt from 'bcryptjs';
import { Repositories } from '../models/repository';
import {
  DEFAULT_CERTIFICATIONS,
  DEFAULT_PROCESS_STAGES,
  DEFAULT_QUALITY_LABS,
  getVarietySpecBySlug,
} from '../productSpecs';

export const CORE_CATEGORIES = [
  {
    name: 'Dehydrated Onion',
    slug: 'dehydrated-onion',
    description:
      'Carefully sourced and controlled-temperature dehydrated white, pink, and red onion powders and flakes engineered for international food manufacturing and seasoning blends.',
    isActive: true,
  },
  {
    name: 'Dehydrated Garlic',
    slug: 'dehydrated-garlic',
    description:
      'Export-grade dehydrated garlic powder and garlic flakes milled and sliced from mature cloves for robust aroma and commercial food processing.',
    isActive: true,
  },
];

export const BASE_PRODUCTS = [
  {
    name: 'Dehydrated Pink Onion Powder',
    slug: 'dehydrated-pink-onion-powder',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Aromatic dehydrated pink onion powder offering balanced sweetness, mild pungency, and smooth dispersion for savory sauces and spice mixes.',
    description:
      'Vrudamm Global Dehydrated Pink Onion Powder is crafted from mature, farm-selected pink onions that are carefully cleaned, sliced, hot-air dehydrated, and finely milled. It delivers a naturally sweet-savory allium profile with warm pale-rose undertones suited for culinary gravies, snack seasonings, and dry soup blends.',
    image: '/images/pink-onion-powder.jpg',
    gallery: ['/images/pink-onion-powder.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Culinary curries, gravies, and ready-meal bases',
      'Savory snack dustings and dry seasoning rubs',
      'Instant soups, broths, and bouillon cubes',
      'Table sauces, marinades, and salad dressings',
      'Commercial spice blending and foodservice packs',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected Pink Onion)' },
      { label: 'Texture & Granulation', value: 'Fine free-flowing powder (80–100 mesh standard)' },
      { label: 'Color', value: 'Pale dusty rose to warm cream-pink' },
      { label: 'Flavor Profile', value: 'Balanced sweet-savory onion aroma with mild pungency' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Additives', value: '100% Pure Pink Onion — No artificial colors or preservatives' },
    ],
    packagingInfo:
      'Export-grade moisture-barrier inner poly liners sealed inside multi-wall kraft bags or corrugated cartons.',
    storageInfo:
      'Store in a cool, dry, well-ventilated warehouse away from direct sunlight and humidity.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated Pink Onion Powder Exporter | Vrudamm Global',
    seoDescription:
      'Export-grade Dehydrated Pink Onion Powder from Vrudamm Global. Balanced aroma and fine granulation for sauces, spice blends, and food manufacturers.',
  },
  {
    name: 'Dehydrated Red Onion Powder',
    slug: 'dehydrated-red-onion-powder',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Bold, pungent dehydrated red onion powder finely milled to impart robust flavor and natural color to spice blends, snacks, and marinades.',
    description:
      'Produced from carefully selected Indian red onions known for high pungency and rich natural pigments, Vrudamm Global Dehydrated Red Onion Powder provides intense onion character and free-flowing consistency for industrial seasoning lines, savory snacks, and commercial sauce formulations.',
    image: '/images/red-onion-powder.jpg',
    gallery: ['/images/red-onion-powder.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Barbecue rubs, ethnic masalas, and dry marinades',
      'Extruded snacks, potato chips, and savory crackers',
      'Tomato-based sauces, chutneys, and burger seasonings',
      'Meat, poultry, and plant-based protein formulations',
      'Wholesale ingredient distribution and repacking',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected Red Onion)' },
      { label: 'Texture & Granulation', value: 'Fine free-flowing powder (80–100 mesh standard)' },
      { label: 'Color', value: 'Natural dusty burgundy to muted red-rose' },
      { label: 'Flavor Profile', value: 'Strong, robust, characteristic red onion pungency' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Additives', value: '100% Pure Red Onion — Clean-label ingredient' },
    ],
    packagingInfo:
      'Double-lined food-grade poly bags inside heavy-duty multi-wall kraft sacks or export cartons.',
    storageInfo:
      'Keep sealed in a cool, dry facility away from heat, direct light, and ambient moisture.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated Red Onion Powder Supplier | Vrudamm Global',
    seoDescription:
      'High-pungency Dehydrated Red Onion Powder exported by Vrudamm Global for spice blenders, snack manufacturers, and commercial food processors.',
  },
  {
    name: 'Dehydrated White Onion Powder',
    slug: 'dehydrated-white-onion-powder',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Silky, free-flowing dehydrated white onion powder milled for rapid dispersion, uniform flavor distribution, and clean-label seasoning blends.',
    description:
      'Our Dehydrated White Onion Powder is finely milled from thoroughly dried, sorted white onion flakes under hygienic processing conditions. Engineered for effortless blending in dry mixes and liquid emulsions alike, it offers food manufacturers concentrated onion flavor without the storage, peeling, or waste overhead of fresh bulbs.',
    image: '/images/onion-powder.jpg',
    gallery: ['/images/onion-powder.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Compound spice blends and ethnic masala formulations',
      'Potato chips, extruded snacks, and nut coatings',
      'Salad dressings, dips, ketchup, and table sauces',
      'Processed meats, sausages, and savory fillings',
      'Instant noodle and pasta seasoning sachets',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected White Onion)' },
      { label: 'Texture & Granulation', value: 'Fine free-flowing powder (80–100 mesh standard)' },
      { label: 'Color', value: 'Creamy white to pale ivory' },
      { label: 'Flavor Profile', value: 'Concentrated, clean, natural white onion aroma' },
      { label: 'Solubility & Dispersion', value: 'Rapid dispersion in dry and wet food systems' },
      { label: 'Additives', value: '100% Pure White Onion — Clean-label ingredient' },
    ],
    packagingInfo:
      'Packed in food-grade moisture-barrier inner poly liners inside durable outer multi-wall bags or cartons suitable for containerized sea and air freight.',
    storageInfo:
      'Maintain in a cool, dry environment below ambient humidity thresholds. Seal tightly after opening to prevent natural hygroscopic clumping.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated White Onion Powder Supplier | Vrudamm Global',
    seoDescription:
      'Fine, free-flowing Dehydrated White Onion Powder for seasoning companies, snack makers, and food processors. Request a bulk B2B quote from Vrudamm Global.',
  },
  {
    name: 'Dehydrated White Onion Flakes',
    slug: 'dehydrated-white-onion-flakes',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Crisp, uniform ivory-white dehydrated onion flakes delivering authentic aroma, clean rehydration, and consistent culinary performance for industrial food processing.',
    description:
      'Vrudamm Global supplies export-grade Dehydrated White Onion Flakes processed from carefully selected fresh white onions. Through controlled washing, precision slicing, and regulated hot-air dehydration, the flakes preserve natural pungency, clean visual appearance, and reliable rehydration characteristics suitable for commercial food formulations worldwide.',
    image: '/images/white-onion-chopped.jpg',
    gallery: ['/images/white-onion-chopped.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Dry soup mixes, broths, and bouillons',
      'Ready-to-eat meals and dehydrated meal kits',
      'Savory sauces, gravies, and marinades',
      'Meat, poultry, and plant-based protein seasonings',
      'Bakery toppings and savory snack formulations',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected White Onion)' },
      { label: 'Appearance & Color', value: 'Uniform ivory to creamy white flakes' },
      { label: 'Aroma & Taste', value: 'Characteristic pungent, sweet-savory onion profile' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Cut & Sizing', value: 'Standard Kibbled / Flakes (customizable per buyer spec)' },
      { label: 'Additives', value: '100% Pure White Onion — No artificial colors or preservatives' },
    ],
    packagingInfo:
      'Supplied in export-oriented multi-layer poly-lined kraft paper bags or corrugated cartons designed to protect against humidity and transit stress. Custom bulk packaging formats available on buyer request.',
    storageInfo:
      'Store in a cool, dry, well-ventilated warehouse away from direct sunlight and strong odors. Keep inner liners tightly sealed after partial use.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated White Onion Flakes Exporter | Vrudamm Global',
    seoDescription:
      'Bulk B2B supply of export-grade Dehydrated White Onion Flakes from Vrudamm Global. Clean white onion flakes with consistent moisture control for food manufacturers.',
  },
  {
    name: 'Dehydrated Red Onion Flakes',
    slug: 'dehydrated-red-onion-flakes',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Crisp, aromatic dehydrated red onion flakes crafted for rich savory depth, visual appeal, and reliable rehydration in global food applications.',
    description:
      'Vrudamm Global Dehydrated Red Onion Flakes are sliced from sound, mature red onions and dried under controlled hot-air conditions to retain bold flavor and natural purplish-red edges. They bring authentic texture, color contrast, and strong allium aroma to dry meal kits, pickles, and gourmet foodservice blends.',
    image: '/images/red-onion-flakes.jpg',
    gallery: ['/images/red-onion-flakes.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Gourmet dry soup mixes and rice/risotto kits',
      'Pickles, relishes, chutneys, and condiments',
      'Savory bakery toppings and flatbread mixes',
      'Meat marinades, burger blends, and sauces',
      'Foodservice and private-label spice repacking',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected Red Onion)' },
      { label: 'Appearance & Color', value: 'Crisp natural purplish-red & cream kibbled flakes' },
      { label: 'Aroma & Taste', value: 'Robust, pungent red onion flavor profile' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Cut & Sizing', value: 'Standard Kibbled / Flakes (custom sizing available)' },
      { label: 'Additives', value: '100% Pure Red Onion — No artificial colors or preservatives' },
    ],
    packagingInfo:
      'Export-ready food-grade inner poly liners heat-sealed inside durable kraft bags or corrugated cartons.',
    storageInfo:
      'Store in a cool, dry, pest-free warehouse away from direct sunlight and strong odors.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated Red Onion Flakes Exporter | Vrudamm Global',
    seoDescription:
      'Export-grade Dehydrated Red Onion Flakes from Vrudamm Global. Bold aroma, natural color, and controlled moisture for food processors and importers.',
  },
  {
    name: 'Dehydrated Pink Onion Flakes',
    slug: 'dehydrated-pink-onion-flakes',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Crisp, delicately sweet dehydrated pink onion flakes processed for clean rehydration and balanced aroma in soups, sauces, and meal kits.',
    description:
      'Vrudamm Global Dehydrated Pink Onion Flakes are prepared from selected mature pink onions that are cleaned, precision-sliced, and hot-air dehydrated under controlled temperatures. The flakes retain a gentle blush-ivory hue and balanced sweet-pungent onion taste suited for dry mixes, condiments, and commercial foodservice.',
    image: '/images/pink-onion-flakes.jpg',
    gallery: ['/images/pink-onion-flakes.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Dry soup blends, broths, and dehydrated meal kits',
      'Pickles, chutneys, and gourmet relishes',
      'Sauces, gravies, and ready-to-cook curry bases',
      'Savory bakery toppings and meat seasonings',
      'Wholesale repacking and foodservice supply',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected Pink Onion)' },
      { label: 'Appearance & Color', value: 'Crisp pale rose-blush to warm ivory kibbled flakes' },
      { label: 'Aroma & Taste', value: 'Balanced sweet-savory pink onion profile' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Cut & Sizing', value: 'Standard Kibbled / Flakes (customizable per buyer spec)' },
      { label: 'Additives', value: '100% Pure Pink Onion — No artificial colors or preservatives' },
    ],
    packagingInfo:
      'Export-oriented multi-layer poly-lined kraft paper bags or corrugated cartons engineered for moisture protection.',
    storageInfo:
      'Store in a cool, dry, well-ventilated warehouse away from direct sunlight and strong odors.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated Pink Onion Flakes Exporter | Vrudamm Global',
    seoDescription:
      'Bulk export supply of Dehydrated Pink Onion Flakes from Vrudamm Global. Clean sorting, balanced sweetness, and moisture-barrier packaging.',
  },
  {
    name: 'Dehydrated Garlic Powder',
    slug: 'dehydrated-garlic-powder',
    category: 'Dehydrated Garlic',
    categorySlug: 'dehydrated-garlic',
    shortDescription:
      'Consistent, high-aroma dehydrated garlic powder finely milled for industrial seasoning lines, savory snacks, and commercial sauces.',
    description:
      'Milled from carefully dehydrated garlic cloves, Vrudamm Global Dehydrated Garlic Powder provides uniform particle size and dependable pungency batch after batch. Designed for B2B food processors who require predictable flavor intensity, clean handling, and reliable export packaging.',
    image: '/images/garlic-powder.jpg',
    gallery: ['/images/garlic-powder.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Garlic bread spreads, savory batters, and coatings',
      'Snack dustings, popcorn seasonings, and cracker toppings',
      'Commercial sauces, mayonnaise, and pasta dressings',
      'Spice blends, curry powders, and dry rubs',
      'Institutional catering and foodservice spice packs',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium sativum (Selected Garlic Cloves)' },
      { label: 'Form', value: 'Fine, uniform free-flowing powder' },
      { label: 'Color', value: 'Pale cream to light golden ivory' },
      { label: 'Flavor Intensity', value: 'Rich, authentic, pungent garlic profile' },
      { label: 'Processing', value: 'Hygienically milled and sieved for consistency' },
      { label: 'Additives', value: '100% Pure Garlic — Unadulterated' },
    ],
    packagingInfo:
      'Double-lined moisture-resistant packaging inside export-grade cartons or bags to safeguard aroma and free-flowing texture across ocean transit.',
    storageInfo:
      'Store in a cool, dry area with sealed inner liners to preserve volatile garlic aromatics and prevent moisture absorption.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated Garlic Powder Manufacturer & Exporter | Vrudamm Global',
    seoDescription:
      'Export-grade Dehydrated Garlic Powder from Vrudamm Global. Fine granulation and consistent aroma for snack makers, seasoning blenders, and importers.',
  },
  {
    name: 'Dehydrated Garlic Flakes',
    slug: 'dehydrated-garlic-flakes',
    category: 'Dehydrated Garlic',
    categorySlug: 'dehydrated-garlic',
    shortDescription:
      'Aromatic golden-ivory dehydrated garlic flakes crafted from selected cloves for robust flavor release in soups, pickles, and culinary mixes.',
    description:
      'Vrudamm Global Dehydrated Garlic Flakes are produced from mature, sound garlic cloves that undergo meticulous peeling, optical sorting, slicing, and controlled dehydration. The resulting flakes retain garlic’s signature pungency and golden-ivory appearance while delivering extended shelf stability for global distribution.',
    image: '/images/garlic-minced.jpg',
    gallery: ['/images/garlic-minced.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Gourmet spice grinders, rubs, and dry marinades',
      'Pickles, chutneys, and specialty condiments',
      'Dehydrated soup bases and risotto/rice mixes',
      'Canned, frozen, and retort-packed prepared foods',
      'Repacking and private-label foodservice distribution',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium sativum (Selected Garlic Cloves)' },
      { label: 'Appearance', value: 'Clean, crisp golden-ivory sliced flakes' },
      { label: 'Aroma', value: 'Strong, characteristic pungent garlic aroma' },
      { label: 'Sorting', value: 'Cleaned and inspected to minimize husk or foreign matter' },
      { label: 'Moisture Control', value: 'Dehydrated for stable ambient export transit' },
      { label: 'Additives', value: '100% Pure Garlic — No preservatives' },
    ],
    packagingInfo:
      'Export-ready inner food-grade poly bags heat-sealed inside heavy-duty cartons or multi-wall kraft sacks, palletized upon buyer specification.',
    storageInfo:
      'Keep in a cool, dry, pest-free storage facility away from heat sources and direct sunlight.',
    isFeatured: true,
    isActive: true,
    seoTitle: 'Dehydrated Garlic Flakes Export | Vrudamm Global',
    seoDescription:
      'Premium B2B Dehydrated Garlic Flakes for food manufacturers and importers. Clean sorting, aroma retention, and export-oriented packaging by Vrudamm Global.',
  },
  {
    name: 'Dehydrated White Onion Granules',
    slug: 'dehydrated-white-onion-granules',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Uniform, free-flowing dehydrated white onion granules (40–80 mesh) ideal for dry seasoning blends, snack coatings, and spice rubs.',
    description:
      'Vrudamm Global produces Dehydrated White Onion Granules by precision-milling crisp white onion flakes into uniform granular fractions. Engineered for dust-free blending and steady flavor dispersion, our granules are widely used by commercial seasoning houses, savory snack manufacturers, and foodservice blenders.',
    image: '/images/white-onion-granules.jpg',
    gallery: ['/images/white-onion-granules.jpg', '/images/onion-flakes.jpg'],
    applications: [
      'Dry seasoning blends and spice rubs',
      'Savory snack coatings and extruded snacks',
      'Burger patties, sausages, and meat seasonings',
      'Instant soup and sauce dry mixes',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected White Onion)' },
      { label: 'Mesh / Sizing', value: '40–80 Mesh (customizable per buyer spec)' },
      { label: 'Appearance', value: 'Clean creamy-white free-flowing granules' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Additives', value: '100% Pure White Onion — No anti-caking agents' },
    ],
    packagingInfo:
      'Packed in 20 kg / 25 kg food-grade poly-lined multi-wall kraft bags or export cartons.',
    storageInfo:
      'Store in a cool, dry warehouse away from direct sunlight and ambient humidity.',
    isFeatured: false,
    isActive: true,
    seoTitle: 'Dehydrated White Onion Granules Exporter | Vrudamm Global',
    seoDescription:
      'Bulk B2B Dehydrated White Onion Granules for seasoning blenders and snack manufacturers. Uniform mesh sizing and export-grade purity.',
  },
  {
    name: 'Dehydrated White Onion Chopped',
    slug: 'dehydrated-white-onion-chopped',
    category: 'Dehydrated Onion',
    categorySlug: 'dehydrated-onion',
    shortDescription:
      'Precision-cut 3–5 mm dehydrated white onion chopped pieces for fast rehydration in sauces, salsas, and ready-to-eat meals.',
    description:
      'Our Dehydrated White Onion Chopped grade bridges the gap between whole flakes and minced cuts, offering rapid, even rehydration and clean visual texture in commercial sauces, gravies, salsas, and dehydrated meal kits.',
    image: '/images/white-onion-chopped.jpg',
    gallery: ['/images/white-onion-chopped.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Prepared sauces, salsas, and gravies',
      'Ready-to-eat meals and retort pouches',
      'Dry soup bases and instant noodle cups',
      'Stuffings, casseroles, and bakery fillings',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium cepa (Selected White Onion)' },
      { label: 'Cut & Sizing', value: '3–5 mm Chopped (uniform dice)' },
      { label: 'Appearance', value: 'Crisp ivory-white chopped pieces' },
      { label: 'Moisture Target', value: 'Controlled low-moisture export standard' },
      { label: 'Additives', value: '100% Pure White Onion — No preservatives' },
    ],
    packagingInfo:
      'Supplied in moisture-barrier poly-lined kraft bags or corrugated cartons for sea and air freight.',
    storageInfo:
      'Keep sealed in a cool, dry, pest-free storage environment.',
    isFeatured: false,
    isActive: true,
    seoTitle: 'Dehydrated White Onion Chopped Supplier | Vrudamm Global',
    seoDescription:
      'Export-grade Dehydrated White Onion Chopped for food processors and meal-kit brands. Consistent 3-5 mm cut and clean rehydration.',
  },
  {
    name: 'Dehydrated Garlic Granules',
    slug: 'dehydrated-garlic-granules',
    category: 'Dehydrated Garlic',
    categorySlug: 'dehydrated-garlic',
    shortDescription:
      'Aromatic, free-flowing dehydrated garlic granules (40–80 mesh) delivering balanced pungency for spice blends and dry rubs.',
    description:
      'Vrudamm Global Dehydrated Garlic Granules are milled from carefully sorted, dehydrated garlic cloves to achieve a uniform granular texture that resists clumping and disperses evenly in dry seasoning formulations, marinades, and snack coatings.',
    image: '/images/garlic-granules.jpg',
    gallery: ['/images/garlic-granules.jpg', '/images/garlic-flakes.jpg'],
    applications: [
      'BBQ rubs, dry marinades, and spice grinders',
      'Savory snack seasonings and cracker toppings',
      'Processed meats, sausages, and plant-based proteins',
      'Dry sauce mixes and culinary bouillons',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium sativum (Selected Garlic Cloves)' },
      { label: 'Mesh / Sizing', value: '40–80 Mesh (customizable per buyer spec)' },
      { label: 'Appearance', value: 'Golden-ivory free-flowing granules' },
      { label: 'Aroma', value: 'Rich, characteristic pungent garlic profile' },
      { label: 'Additives', value: '100% Pure Garlic — No preservatives' },
    ],
    packagingInfo:
      'Packed in 20 kg / 25 kg food-grade inner poly liners inside multi-wall kraft bags or cartons.',
    storageInfo:
      'Maintain in a cool, dry environment away from heat and moisture.',
    isFeatured: false,
    isActive: true,
    seoTitle: 'Dehydrated Garlic Granules Exporter | Vrudamm Global',
    seoDescription:
      'Bulk B2B Dehydrated Garlic Granules for seasoning companies and food manufacturers. Uniform mesh, strong aroma, and export-ready packaging.',
  },
  {
    name: 'Dehydrated Garlic Minced',
    slug: 'dehydrated-garlic-minced',
    category: 'Dehydrated Garlic',
    categorySlug: 'dehydrated-garlic',
    shortDescription:
      'Crisp, uniformly minced dehydrated garlic (8–16 / 16–26 mesh) for soups, pickles, dressings, and gourmet foodservice.',
    description:
      'Our Dehydrated Garlic Minced grade offers convenient, ready-to-use garlic texture without peeling or chopping labor. Processed under strict hygiene and optical sorting standards, it delivers reliable flavor release in sauces, dressings, pickles, and prepared meals.',
    image: '/images/garlic-minced.jpg',
    gallery: ['/images/garlic-minced.jpg', '/images/hero-spices.jpg'],
    applications: [
      'Salad dressings, dips, and specialty condiments',
      'Pickles, chutneys, and marinated vegetables',
      'Dehydrated soup mixes and pasta sauces',
      'Foodservice kitchens and spice repacking',
    ],
    specifications: [
      { label: 'Botanical Source', value: 'Allium sativum (Selected Garlic Cloves)' },
      { label: 'Mesh / Sizing', value: '8–16 Mesh / 16–26 Mesh Minced' },
      { label: 'Appearance', value: 'Clean golden-ivory minced pieces' },
      { label: 'Moisture Control', value: 'Dehydrated for extended ambient shelf life' },
      { label: 'Additives', value: '100% Pure Garlic — No artificial additives' },
    ],
    packagingInfo:
      'Export-oriented inner poly-lined cartons or kraft sacks, palletized on request.',
    storageInfo:
      'Store in a cool, dry warehouse away from direct sunlight.',
    isFeatured: false,
    isActive: true,
    seoTitle: 'Dehydrated Garlic Minced Supplier | Vrudamm Global',
    seoDescription:
      'Export-grade Dehydrated Garlic Minced for food manufacturers, condiment makers, and importers. Clean sorting and consistent mesh.',
  },
];

export const CORE_PRODUCTS = BASE_PRODUCTS.map((p) => {
  const compact = getVarietySpecBySlug(p.slug, p.name, p.image, true).spec;
  const full = getVarietySpecBySlug(p.slug, p.name, p.image, false).spec;
  return {
    ...p,
    badge: compact.badge,
    forms: compact.forms,
    fullForms: full.forms,
    metrics: compact.metrics,
    qualityGrades: compact.grades,
  };
});

export const CORE_PAGES = [
  {
    pageKey: 'home',
    title: 'Vrudamm Global — Naturally Sourced. Carefully Dehydrated. Globally Delivered.',
    subtitle: 'Dehydrated Food Ingredients for International B2B Buyers',
    heroHeading: 'Naturally Sourced. Carefully Dehydrated. Globally Delivered.',
    heroSubheading:
      'Vrudamm Global is an international food export partner dedicated to supplying clean, consistent dehydrated onion and garlic ingredients to food manufacturers, seasoning blenders, and global importers.',
    sections: {
      aboutTitle: 'Rooted in Agricultural Integrity, Built for Global Trade',
      aboutBody:
        'At Vrudamm Global, we bridge dependable agricultural sourcing with disciplined dehydration and export execution. Every lot is selected, cleaned, dehydrated, and packed with the precision that international food processors and ingredient buyers expect.',
      certificationsHeading: 'Accreditations & Quality Certifications',
      certifications: DEFAULT_CERTIFICATIONS,
    },
  },
  {
    pageKey: 'about',
    title: 'About Vrudamm Global',
    subtitle: 'A Focused B2B Partner in Dehydrated Allium Ingredients',
    heroHeading: 'Crafted for Consistency. Structured for International Supply.',
    heroSubheading:
      'Vrudamm Global focuses exclusively on delivering reliable dehydrated onion and garlic products with transparent communication and export-grade packaging.',
    sections: {
      story:
        'Vrudamm Global was established with a clear purpose: to give international food manufacturers, seasoning companies, and wholesale importers a dependable, straightforward sourcing partner for dehydrated onion and garlic ingredients.',
      mission:
        'To deliver pure, consistently processed dehydrated food ingredients backed by responsive communication, hygienic packaging, and disciplined export documentation.',
      vision:
        'To be recognized by global B2B food buyers as a trusted, transparent, and quality-driven export house for dehydrated agricultural ingredients.',
    },
  },
  {
    pageKey: 'quality',
    title: 'Quality Assurance',
    subtitle: 'Disciplined Controls from Raw Material to Sealed Export Carton',
    heroHeading: 'Uncompromising Focus on Purity, Moisture Control, and Traceability',
    heroSubheading:
      'Every stage of our workflow is structured to preserve natural flavor, visual cleanliness, and shelf stability.',
    sections: {
      philosophyTitle: 'Built Around Buyer-Ready Consistency',
      philosophyBody:
        'Food manufacturers and seasoning blenders rely on predictable aroma, color, and moisture levels in every incoming batch. Our quality workflow concentrates on raw material screening, hygienic processing, careful sorting, and moisture-barrier export packaging.',
      inspectionImage: '/images/quality-inspection.jpg',
      coaHeading: 'Certificate of Analysis (COA) & Laboratory Testing',
      coaSubtitle:
        'Every export lot is evaluated against physical, chemical, and microbiological benchmarks—backed by a batch-wise Certificate of Analysis upon buyer request.',
      coaImage: '/images/quality/certificate-of-analysis.png',
      labTests: DEFAULT_QUALITY_LABS,
    },
  },
  {
    pageKey: 'process',
    title: 'Our Dehydration Process',
    subtitle: 'Seven Controlled Stages from Farm Selection to Global Dispatch',
    heroHeading: 'Seven Controlled Stages from Farm Selection to Global Dispatch',
    heroSubheading:
      'Inside Vrudamm Global’s hygienic processing and dehydration workflow engineered for aroma retention, clean appearance, and international export readiness.',
    sections: {
      facilityTitle: 'Built for Clean-Label Consistency at Commercial Scale',
      facilityBody:
        'Every batch of Vrudamm Global dehydrated white, pink, and red onion—and garlic—moves through an integrated facility designed around food hygiene, stainless-steel handling, regulated hot-air dehydration, and laboratory moisture verification.',
      metrics: [
        { value: '7 Stages', label: 'End-to-End Controlled Workflow' },
        { value: 'SS 304', label: 'Food-Grade Processing Contact' },
        { value: 'Low Moisture', label: 'Export-Stable Shelf Protection' },
        { value: '100% Pure', label: 'Zero Additives or Preservatives' },
      ],
      stages: DEFAULT_PROCESS_STAGES,
    },
  },
  {
    pageKey: 'global',
    title: 'Global Presence & Export Readiness',
    subtitle: 'Export-Oriented Logistics, Documentation, and Buyer Support',
    heroHeading: 'Connecting Agricultural Origin to International Food Supply Chains',
    heroSubheading:
      'Structured container loading, moisture-protected packaging, and responsive international trade coordination.',
    sections: {},
  },
  {
    pageKey: 'settings',
    title: 'Site & Social Settings',
    subtitle: 'Global Contact Desk, Social Channels & Footer Configuration',
    heroHeading: 'Vrudamm Global Export Desk',
    heroSubheading: 'Naturally Sourced. Carefully Dehydrated. Globally Delivered.',
    sections: {
      email: 'exports@vrudammglobal.com',
      phone: '+91 (Export Desk — Demo)',
      location: 'Gujarat Agricultural Corridor, India',
      whatsappUrl: 'https://wa.me/919876543210',
      linkedinUrl: 'https://www.linkedin.com/company/vrudamm-global',
      instagramUrl: 'https://www.instagram.com/vrudammglobal',
      facebookUrl: 'https://www.facebook.com/vrudammglobal',
      footerTagline:
        'Naturally Sourced. Carefully Dehydrated. Globally Delivered. An export-focused B2B partner for dehydrated onion and garlic ingredients.',
    },
  },
];

export async function seedIfEmpty({ force = false }: { force?: boolean } = {}) {
  const existingCategories = await Repositories.categories.count();
  if (!force && existingCategories > 0) {
    return { seeded: false, message: 'Database already contains data.' };
  }

  // 1. Admin User
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@vrudammglobal.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'VrudammAdmin@2026';
  const existingAdmin = await Repositories.admins.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await Repositories.admins.create({
      email: adminEmail,
      passwordHash,
      name: 'Vrudamm Global Administrator',
      role: 'admin',
    });
  }

  // 2. Categories
  const categoryCount = await Repositories.categories.count();
  if (categoryCount === 0) {
    for (const cat of CORE_CATEGORIES) {
      await Repositories.categories.create(cat);
    }
  }

  // 3. Products (7 core dehydrated products)
  const productCount = await Repositories.products.count();
  if (productCount === 0) {
    const products = CORE_PRODUCTS;

    for (const p of products) {
      await Repositories.products.create(p);
    }
  }

  // 4. Page Content
  const pageCount = await Repositories.pages.count();
  if (pageCount === 0) {
    for (const page of CORE_PAGES) {
      await Repositories.pages.create(page);
    }
  }

  // 5. Blog / Insights
  const blogCount = await Repositories.blogs.count();
  if (blogCount === 0) {
    const blogs = [
      {
        title: 'Why Food Manufacturers Prefer Dehydrated Onion and Garlic Over Fresh Bulbs',
        slug: 'why-food-manufacturers-prefer-dehydrated-onion-garlic',
        excerpt:
          'Exploring operational consistency, reduced prep waste, extended ambient shelf life, and standardized flavor dosing in commercial food production.',
        content:
          'Commercial food production demands predictable flavor, controlled moisture, and streamlined warehouse handling. Fresh onions and garlic introduce seasonal variability, peeling labor, cold-chain dependency, and significant organic waste.\n\nDehydrated onion flakes, onion powder, garlic flakes, and garlic powder solve these challenges by offering a concentrated, shelf-stable ingredient with consistent pungency. Manufacturers can dose exact quantities into dry seasoning blends, sauces, and ready-to-eat meals without altering water activity unpredictably.\n\nAt Vrudamm Global, our focus is ensuring clean sorting, controlled dehydration, and moisture-barrier export packaging so buyers receive ingredients ready for direct integration into industrial production lines.',
        category: 'Food Manufacturing',
        author: 'Vrudamm Global Editorial',
        readTime: '4 min read',
        image: '/images/onion-flakes.jpg',
        isPublished: true,
      },
      {
        title: 'Moisture-Barrier Packaging Best Practices for Dehydrated Ingredients in Ocean Transit',
        slug: 'moisture-barrier-packaging-for-dehydrated-ingredients',
        excerpt:
          'How multi-layer inner liners and proper warehouse handling preserve free-flowing texture and aroma across international shipping lanes.',
        content:
          'Dehydrated onion and garlic products are naturally hygroscopic—meaning they readily absorb ambient moisture if exposed to humid air. During long-distance ocean freight, container temperature fluctuations can challenge poorly packaged cargo.\n\nExport-oriented packaging relies on clean, food-grade inner polyethylene liners sealed tightly inside sturdy multi-wall kraft bags or corrugated cartons. Combined with proper palletization and dry container inspection prior to loading, buyers receive crisp flakes and free-flowing powders upon arrival.\n\nVrudamm Global works closely with importers to align packaging weights and inner-liner specifications with each destination market’s handling requirements.',
        category: 'Export Logistics',
        author: 'Vrudamm Global Editorial',
        readTime: '5 min read',
        image: '/images/hero-spices.jpg',
        isPublished: true,
      },
      {
        title: 'Choosing Between Flakes and Powder: A Formulation Guide for Seasoning Blenders',
        slug: 'choosing-between-dehydrated-flakes-and-powder',
        excerpt:
          'Understanding particle size, visual texture, and rehydration behavior when selecting dehydrated allium formats for snacks, soups, and sauces.',
        content:
          'Selecting between dehydrated flakes and finely milled powder depends on your end product’s texture, cooking time, and visual presentation.\n\nDehydrated Onion Flakes and Garlic Flakes excel where visible botanical pieces, slow flavor release, or crisp textural contrast are desired—such as dry soup mixes, gourmet spice grinders, pickles, and bakery toppings.\n\nDehydrated Onion Powder and Garlic Powder are ideal for uniform seasoning adhesion on extruded snacks, smooth emulsions in sauces and dressings, and instant dispersion in bouillons. Vrudamm Global supplies both formats to support diverse R&D and commercial production needs.',
        category: 'Formulation Guide',
        author: 'Vrudamm Global Editorial',
        readTime: '4 min read',
        image: '/images/garlic-powder.jpg',
        isPublished: true,
      },
    ];
    for (const blog of blogs) {
      await Repositories.blogs.create(blog);
    }
  }

  // 6. FAQs
  const faqCount = await Repositories.faqs.count();
  if (faqCount === 0) {
    const faqs = [
      {
        question: 'What products does Vrudamm Global specialize in exporting?',
        answer:
          'Vrudamm Global specializes in B2B export of Dehydrated Onion Flakes, Dehydrated Onion Powder, Dehydrated Garlic Flakes, and Dehydrated Garlic Powder under our Dehydrated Products portfolio.',
        category: 'Products',
        order: 1,
        isActive: true,
      },
      {
        question: 'Who are Vrudamm Global’s primary customers?',
        answer:
          'We serve food manufacturers, seasoning companies, snack manufacturers, industrial food processing facilities, and international importers and wholesale distributors.',
        category: 'Business',
        order: 2,
        isActive: true,
      },
      {
        question: 'How are your dehydrated onion and garlic products packaged for export?',
        answer:
          'All products are packed in food-grade moisture-barrier inner poly liners inside durable outer multi-wall kraft bags or corrugated cartons to protect aroma, color, and free-flowing quality during international transit.',
        category: 'Packaging',
        order: 3,
        isActive: true,
      },
      {
        question: 'Can buyers request product specifications or samples before placing a bulk order?',
        answer:
          'Yes. International buyers can submit an inquiry through our Contact page or any Product Detail page to request specification sheets, packaging options, and sample coordination.',
        category: 'Orders & Quotes',
        order: 4,
        isActive: true,
      },
      {
        question: 'How should dehydrated onion and garlic products be stored after delivery?',
        answer:
          'Store in a cool, dry, well-ventilated warehouse away from direct sunlight, heat, and strong odors. Keep inner moisture-barrier liners tightly sealed after opening.',
        category: 'Storage',
        order: 5,
        isActive: true,
      },
      {
        question: 'How do I request a B2B quotation from Vrudamm Global?',
        answer:
          'Use the Request a Quote form on our Contact Us page or directly on any product page. Share your company name, destination country, product of interest, and required quantity so our export desk can prepare a tailored response.',
        category: 'Orders & Quotes',
        order: 6,
        isActive: true,
      },
      {
        question: 'Do your dehydrated products contain any artificial additives or preservatives?',
        answer:
          'No. Our dehydrated onion flakes, onion powder, garlic flakes, and garlic powder are 100% pure allium ingredients with no artificial colors or preservatives.',
        category: 'Quality',
        order: 7,
        isActive: true,
      },
    ];
    for (const faq of faqs) {
      await Repositories.faqs.create(faq);
    }
  }

  // 7. SEO Configs
  const seoCount = await Repositories.seo.count();
  if (seoCount === 0) {
    const seoEntries = [
      {
        pagePath: '/',
        title: 'Vrudamm Global | Premium Dehydrated Onion & Garlic Exporter',
        description:
          'Naturally Sourced. Carefully Dehydrated. Globally Delivered. Vrudamm Global supplies export-grade dehydrated onion flakes, onion powder, garlic flakes, and garlic powder to B2B buyers worldwide.',
        keywords: 'Vrudamm Global, dehydrated onion flakes exporter, dehydrated garlic powder supplier, B2B food export',
      },
      {
        pagePath: '/about',
        title: 'About Us | Vrudamm Global — B2B Dehydrated Food Exporter',
        description:
          'Learn about Vrudamm Global, our quality-focused agricultural sourcing, export-oriented packaging, and commitment to international food manufacturers.',
        keywords: 'about Vrudamm Global, dehydrated food export company, agricultural ingredients supplier',
      },
      {
        pagePath: '/products',
        title: 'Dehydrated Products | Vrudamm Global',
        description:
          'Explore Vrudamm Global’s dehydrated product collection: Dehydrated Onion Flakes, Dehydrated Onion Powder, Dehydrated Garlic Flakes, and Dehydrated Garlic Powder.',
        keywords: 'dehydrated products, dehydrated onion flakes, dehydrated onion powder, dehydrated garlic flakes, dehydrated garlic powder',
      },
      {
        pagePath: '/quality-assurance',
        title: 'Quality Assurance | Vrudamm Global',
        description:
          'Discover Vrudamm Global’s quality assurance standards, raw material selection, moisture control, and hygienic export packaging.',
        keywords: 'dehydrated food quality assurance, onion garlic export standards',
      },
      {
        pagePath: '/our-process',
        title: 'Our Dehydration Process | Vrudamm Global',
        description:
          'Follow Vrudamm Global’s 7-stage processing journey: Raw Material Selection, Cleaning, Cutting, Dehydration, Quality Inspection, Packaging, and Export.',
        keywords: 'dehydration process, onion dehydration workflow, garlic processing',
      },
      {
        pagePath: '/global-presence',
        title: 'Global Presence & Export Logistics | Vrudamm Global',
        description:
          'Partner with Vrudamm Global for international B2B food ingredient supply, export-oriented packaging, and reliable buyer communication.',
        keywords: 'global food export, international dehydrated ingredients logistics',
      },
      {
        pagePath: '/insights',
        title: 'Insights & Export Guides | Vrudamm Global',
        description:
          'Industry insights, formulation guides, and export packaging best practices for dehydrated onion and garlic buyers.',
        keywords: 'dehydrated food insights, seasoning formulation guide, food export blog',
      },
      {
        pagePath: '/faq',
        title: 'Frequently Asked Questions | Vrudamm Global',
        description:
          'Clear answers about Vrudamm Global’s dehydrated onion and garlic products, packaging, storage, and B2B quotation process.',
        keywords: 'Vrudamm Global FAQ, dehydrated onion garlic questions',
      },
      {
        pagePath: '/contact',
        title: 'Contact Us & Request a Quote | Vrudamm Global',
        description:
          'Submit a B2B export inquiry to Vrudamm Global for bulk dehydrated onion flakes, onion powder, garlic flakes, or garlic powder.',
        keywords: 'contact Vrudamm Global, request dehydrated onion quote, B2B food export inquiry',
      },
    ];
    for (const s of seoEntries) {
      await Repositories.seo.create(s);
    }
  }

  // 8. Chatbot Knowledge Base
  const chatbotCount = await Repositories.chatbot.count();
  if (chatbotCount === 0) {
    const knowledge = [
      {
        topic: 'Company Introduction',
        keywords: ['vrudamm', 'company', 'who are you', 'about', 'introduction', 'business'],
        questionSample: 'Tell me about Vrudamm Global',
        answer:
          'Vrudamm Global is a B2B food export company specializing in Dehydrated Onion Flakes, Dehydrated Onion Powder, Dehydrated Garlic Flakes, and Dehydrated Garlic Powder. We focus on quality-driven sourcing, consistent product standards, export-oriented packaging, and reliable buyer communication.',
        suggestedAction: '/about',
        isActive: true,
      },
      {
        topic: 'Available Products',
        keywords: ['products', 'catalog', 'offer', 'sell', 'range', 'dehydrated', 'pink onion', 'red onion', 'white onion'],
        questionSample: 'What products do you offer?',
        answer:
          'Under our Dehydrated Products category, we supply seven core B2B ingredients: 1) Dehydrated White Onion Powder, 2) Dehydrated Pink Onion Powder, 3) Dehydrated Red Onion Powder, 4) Dehydrated White Onion Flakes, 5) Dehydrated Red Onion Flakes, 6) Dehydrated Garlic Powder, and 7) Dehydrated Garlic Flakes.',
        suggestedAction: '/products',
        isActive: true,
      },
      {
        topic: 'Onion Flakes',
        keywords: ['onion flakes', 'kibbled onion', 'white onion flakes', 'red onion flakes'],
        questionSample: 'Tell me about Dehydrated Onion Flakes',
        answer:
          'We supply both Dehydrated White Onion Flakes and Dehydrated Red Onion Flakes—crisp, uniform kibbled flakes with clean aroma and reliable rehydration for dry soups, ready meals, sauces, pickles, and meat seasonings.',
        suggestedAction: '/products/dehydrated-white-onion-flakes',
        isActive: true,
      },
      {
        topic: 'Onion Powder',
        keywords: ['onion powder', 'milled onion', 'fine onion', 'white onion powder', 'pink onion powder', 'red onion powder'],
        questionSample: 'Tell me about Dehydrated Onion Powder',
        answer:
          'Vrudamm Global offers Dehydrated White Onion Powder, Pink Onion Powder, and Red Onion Powder—finely milled and free-flowing for rapid dispersion in compound spice blends, snack coatings, sauces, dressings, and instant seasoning sachets.',
        suggestedAction: '/products/dehydrated-white-onion-powder',
        isActive: true,
      },
      {
        topic: 'Garlic Flakes',
        keywords: ['garlic flakes', 'sliced garlic', 'dehydrated garlic flakes'],
        questionSample: 'Tell me about Dehydrated Garlic Flakes',
        answer:
          'Our Dehydrated Garlic Flakes are crisp, golden-ivory slices made from mature garlic cloves, ideal for spice grinders, dry rubs, pickles, chutneys, soup bases, and foodservice repacking.',
        suggestedAction: '/products/dehydrated-garlic-flakes',
        isActive: true,
      },
      {
        topic: 'Garlic Powder',
        keywords: ['garlic powder', 'milled garlic', 'fine garlic'],
        questionSample: 'Tell me about Dehydrated Garlic Powder',
        answer:
          'Our Dehydrated Garlic Powder is a uniform, high-aroma free-flowing powder crafted for snack dustings, savory batters, sauces, mayonnaise, and industrial spice formulations.',
        suggestedAction: '/products/dehydrated-garlic-powder',
        isActive: true,
      },
      {
        topic: 'Product Applications',
        keywords: ['applications', 'uses', 'industries', 'who buys', 'manufacturers'],
        questionSample: 'What are the applications of your products?',
        answer:
          'Our dehydrated onion and garlic products are used by Food Manufacturers, Seasoning Companies, Snack Manufacturers, Food Processing Industries, and Importers & Distributors across soups, sauces, snacks, spice blends, and ready meals.',
        suggestedAction: '/products',
        isActive: true,
      },
      {
        topic: 'Packaging & Storage',
        keywords: ['packaging', 'packing', 'bags', 'cartons', 'storage', 'shelf'],
        questionSample: 'How are products packaged for export?',
        answer:
          'We use export-oriented multi-layer poly-lined kraft bags or corrugated cartons with moisture-barrier inner liners to preserve aroma and free-flowing texture during international transit. Store in a cool, dry, well-ventilated warehouse.',
        suggestedAction: '/quality-assurance',
        isActive: true,
      },
      {
        topic: 'Quality & Processing',
        keywords: ['quality', 'process', 'dehydration', 'cleaning', 'inspection', 'how is it made'],
        questionSample: 'What is your quality and processing workflow?',
        answer:
          'Every stage follows our 7-stage process: Raw Material Selection → Cleaning → Cutting → Dehydration → Quality Inspection → Packaging → Export. This ensures consistent color, moisture control, and clean-label purity.',
        suggestedAction: '/our-process',
        isActive: true,
      },
      {
        topic: 'Bulk Inquiries & Quotations',
        keywords: ['quote', 'quotation', 'price', 'bulk', 'moq', 'order', 'contact', 'email', 'whatsapp', 'inquiry'],
        questionSample: 'How can I request a bulk quotation?',
        answer:
          'You can request a B2B quotation directly through our Inquiry Form by sharing your company name, country, product of interest, and required quantity. Our export team will respond promptly.',
        suggestedAction: '/contact',
        isActive: true,
      },
    ];
    for (const k of knowledge) {
      await Repositories.chatbot.create(k);
    }
  }

  return { seeded: true, message: 'Seeded Vrudamm Global demo database successfully.' };
}

