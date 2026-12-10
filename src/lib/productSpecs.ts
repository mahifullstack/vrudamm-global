export interface ProductFormRow {
  form: string;
  size: string;
  packing: string;
}

export interface ProductSpecMetric {
  label: string;
  value: string;
}

export interface ProductVarietySpec {
  key: string;
  title: string;
  categorySlug: 'dehydrated-onion' | 'dehydrated-garlic';
  badge: string;
  image: string;
  imageAlt: string;
  forms: ProductFormRow[];
  metrics: ProductSpecMetric[];
  grades: string[];
  enquiryProduct: string;
}

export interface CertificationLogoItem {
  id: string;
  alt: string;
  src: string;
  roundFill?: boolean;
}

export interface ProcessStageItem {
  num: string;
  title: string;
  unitTag: string;
  image: string;
  imageAlt: string;
  detail: string;
  checks: string[];
}

export interface QualityLabItem {
  badge: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const DEFAULT_CERTIFICATIONS: CertificationLogoItem[] = [
  { id: 'iec', alt: 'DGFT Import Export Code (IEC)', src: '/images/certs/dgft-iec.png?v=2', roundFill: true },
  { id: 'apeda', alt: 'APEDA Certified', src: '/images/certs/apeda.png' },
  { id: 'fieo', alt: 'FIEO Registered Exporter', src: '/images/certs/fieo.png' },
  { id: 'halal', alt: 'Halal Certified', src: '/images/certs/halal.svg' },
  { id: 'fssai', alt: 'FSSAI Licensed', src: '/images/certs/fssai.png' },
  { id: 'msme', alt: 'MSME Registered', src: '/images/certs/msme.svg' },
  { id: 'iso22000', alt: 'ISO 22000 Certified', src: '/images/certs/iso22000.png' },
  { id: 'haccp', alt: 'HACCP Certified', src: '/images/certs/haccp.png' },
  { id: 'spices-board', alt: 'Spices Board India', src: '/images/certs/spices-board.png' },
];

export const DEFAULT_PROCESS_STAGES: ProcessStageItem[] = [
  {
    num: '01',
    title: 'Raw Material Selection',
    unitTag: 'Farm Gate & Receiving Yard',
    image: '/images/process/harvest-lots.jpg',
    imageAlt: 'Fresh red, pink, and white onion harvest lots graded in receiving crates',
    detail:
      'Fresh white, pink, and red onions along with mature garlic bulbs are procured from trusted agricultural belts and inspected at our receiving bay for soundness, firmness, dry-matter content, and natural pungency.',
    checks: [
      'Lot-wise bulb soundness check',
      'Varietal sorting (White / Pink / Red)',
      'Pungency & dry-matter evaluation',
      'Clean ventilated raw storage',
    ],
  },
  {
    num: '02',
    title: 'Cleaning, Peeling & Conveyor Sorting',
    unitTag: 'Pre-Processing & Wash Line',
    image: '/images/process/plant-1559.jpg',
    imageAlt: 'Processing plant personnel sorting and inspecting onions on hygienic conveyor line',
    detail:
      'Outer dry skins, roots, and field dust are systematically trimmed and removed before bulbs move along food-grade conveyors through multi-stage potable water washing and visual pre-sorting.',
    checks: [
      'Root & outer skin trimming',
      'Multi-stage potable water wash',
      'Hygienic conveyor hand-sorting',
      'Foreign-matter elimination',
    ],
  },
  {
    num: '03',
    title: 'Precision Roller Grading & Cutting',
    unitTag: 'Automated Slicing & Feed Unit',
    image: '/images/process/raw-selection.jpg',
    imageAlt: 'Stainless steel roller conveyor grading fresh onions before precision slicing',
    detail:
      'Washed bulbs and cloves pass over stainless-steel roller graders into high-speed rotary slicers engineered to produce uniform flake thickness so heat transfer and moisture loss remain consistent across every piece.',
    checks: [
      'Stainless-steel roller grading',
      'Uniform slice thickness control',
      'Flakes, chopped & minced cuts',
      'Minimal cell bruising for aroma',
    ],
  },
  {
    num: '04',
    title: 'Controlled Hot-Air Dehydration',
    unitTag: 'Dehydration & Thermal Processing Unit',
    image: '/images/process/plant-lakota.jpg',
    imageAlt: 'Industrial stainless steel food processing and hot-air dehydration plant interior',
    detail:
      'Sliced allium beds travel through temperature-regulated hot-air dehydration zones that gently lower moisture down to stable export levels without scorching natural sugars—preserving crispness and signature ivory, pink, or red hues.',
    checks: [
      'Regulated multi-zone hot air',
      'Controlled low-moisture target',
      'Natural color & aroma retention',
      'Continuous hygienic airflow',
    ],
  },
  {
    num: '05',
    title: 'Quality Inspection & Fine Milling',
    unitTag: 'QC Lab & Pulverizing Section',
    image: '/images/quality-inspection.jpg',
    imageAlt: 'Quality control laboratory inspecting dehydrated onion and garlic flakes on stainless trays',
    detail:
      'Dehydrated flakes undergo optical and manual inspection alongside moisture verification in our quality lab. Dedicated milling and sifting lines convert graded flakes into silky, free-flowing 80–100 mesh powders.',
    checks: [
      'Moisture balance verification',
      'Optical & manual defect sorting',
      'Sieve & mesh granulation control',
      '100% pure clean-label output',
    ],
  },
  {
    num: '06',
    title: 'Moisture-Barrier Export Packaging',
    unitTag: 'Automated Packing & Palletizing Bay',
    image: '/images/export-packaging.jpg',
    imageAlt: 'Palletized multi-wall kraft bags and export cartons staged inside clean warehouse',
    detail:
      'Finished flakes and powders are heat-sealed inside food-grade moisture-barrier inner poly liners within multi-wall kraft paper bags or corrugated export cartons—protecting free-flowing texture against transit humidity.',
    checks: [
      'Heat-sealed inner poly liners',
      'Heavy-duty kraft bags & cartons',
      'Batch-coded export labeling',
      'Stretch-wrapped palletization',
    ],
  },
  {
    num: '07',
    title: 'Global Export Dispatch',
    unitTag: 'Container Loading & Port Logistics',
    image: '/images/process/export-dispatch.jpg',
    imageAlt: 'Ocean container terminal loading export cargo for international buyers',
    detail:
      'Finished lots are staged in dry, pest-free export warehousing prior to clean container stuffing and coordinated port dispatch—backed by complete commercial invoices, packing lists, and inspection documentation.',
    checks: [
      'Clean dry container inspection',
      '20ft & 40ft FCL / LCL loading',
      'APEDA / FSSAI / Phytosanitary docs',
      'Real-time dispatch tracking',
    ],
  },
];

export const DEFAULT_QUALITY_LABS: QualityLabItem[] = [
  {
    badge: 'Analytical Lab Testing',
    title: 'Moisture, Mesh & Chemical Analysis',
    description:
      'Composite lot samples undergo precision moisture testing, sieve granulation checks, total ash, and acid-insoluble ash verification before release.',
    image: '/images/quality/lab-analytical.jpg',
    imageAlt: 'Laboratory scientist performing analytical testing on food samples',
  },
  {
    badge: 'Microbiological Testing',
    title: 'Pathogen & Hygiene Screening',
    description:
      'Batch testing for Total Plate Count, Yeast & Mold, Coliforms, E. coli, and Salmonella under ISO microbiological standards for clean global dispatch.',
    image: '/images/quality/lab-microbiology.jpg',
    imageAlt: 'Microbiologist testing dehydrated food samples inside biosafety laboratory',
  },
];

export const ONION_FLAKES_FORMS: ProductFormRow[] = [
  { form: 'Flakes', size: '10–25 mm', packing: 'Packing: 14 kg' },
  { form: 'Chopped', size: '3–6 mm & 6–8 mm', packing: 'Packing: 14 kg' },
  { form: 'Minced', size: '1–3 mm & 2–4 mm', packing: 'Packing: 20 kg' },
  { form: 'Granules', size: '0.2–0.5 mm & 0.5–1 mm', packing: 'Packing: 20 kg' },
  { form: 'Powder', size: '80–100 Mesh', packing: 'Packing: 20 kg' },
];

export const ONION_POWDER_FORMS: ProductFormRow[] = [
  { form: 'Powder', size: '80–100 Mesh (Standard)', packing: 'Packing: 20 kg' },
  { form: 'Ultra Fine', size: '100–120 Mesh', packing: 'Packing: 20 kg' },
  { form: 'Granules', size: '0.2–0.5 mm & 0.5–1 mm', packing: 'Packing: 20 kg' },
  { form: 'Minced', size: '1–3 mm & 2–4 mm', packing: 'Packing: 20 kg' },
  { form: 'Flakes', size: '10–25 mm', packing: 'Packing: 14 kg' },
];

export const GARLIC_FLAKES_FORMS: ProductFormRow[] = [
  { form: 'Flakes', size: '8–15 mm', packing: 'Packing: 20 kg' },
  { form: 'Chopped', size: '3–5 mm', packing: 'Packing: 20 kg' },
  { form: 'Minced', size: '1–3 mm', packing: 'Packing: 25 kg' },
  { form: 'Granules', size: '0.2–0.5 mm & 0.5–1 mm', packing: 'Packing: 25 kg' },
  { form: 'Powder', size: '80–100 Mesh', packing: 'Packing: 25 kg' },
];

export const GARLIC_POWDER_FORMS: ProductFormRow[] = [
  { form: 'Powder', size: '80–100 Mesh (Standard)', packing: 'Packing: 25 kg' },
  { form: 'Ultra Fine', size: '100–120 Mesh', packing: 'Packing: 25 kg' },
  { form: 'Granules', size: '0.2–0.5 mm & 0.5–1 mm', packing: 'Packing: 25 kg' },
  { form: 'Minced', size: '1–3 mm', packing: 'Packing: 25 kg' },
  { form: 'Flakes', size: '8–15 mm', packing: 'Packing: 20 kg' },
];

export const ONION_FLAKES_COMPACT: ProductFormRow[] = [
  { form: 'Flakes', size: '10–25 mm', packing: 'Packing: 14 kg' },
  { form: 'Chopped / Minced', size: '1–3 mm & 3–8 mm', packing: 'Packing: 14–20 kg' },
];

export const ONION_POWDER_COMPACT: ProductFormRow[] = [
  { form: 'Standard Powder', size: '80–100 Mesh', packing: 'Packing: 20 kg' },
  { form: 'Ultra Fine', size: '100–120 Mesh', packing: 'Packing: 20 kg' },
];

export const GARLIC_FLAKES_COMPACT: ProductFormRow[] = [
  { form: 'Flakes', size: '8–15 mm', packing: 'Packing: 20 kg' },
  { form: 'Chopped / Minced', size: '1–5 mm', packing: 'Packing: 20–25 kg' },
];

export const GARLIC_POWDER_COMPACT: ProductFormRow[] = [
  { form: 'Standard Powder', size: '80–100 Mesh', packing: 'Packing: 25 kg' },
  { form: 'Ultra Fine', size: '100–120 Mesh', packing: 'Packing: 25 kg' },
];

export const VARIETY_METRICS: Record<
  'white-onion' | 'pink-onion' | 'red-onion' | 'garlic',
  ProductSpecMetric[]
> = {
  'white-onion': [
    { label: 'Moisture:', value: 'Max 6.0 – 6.5%' },
    { label: 'Total Ash:', value: 'Max 4.0 – 5.0%' },
    { label: 'Origin:', value: 'Gujarat, India' },
    { label: 'Color:', value: 'White' },
    { label: 'Aroma:', value: 'Balanced Flavor' },
    { label: 'Taste:', value: 'Mild & Slightly Pungent' },
  ],
  'pink-onion': [
    { label: 'Moisture:', value: 'Max 6.0 – 6.5%' },
    { label: 'Total Ash:', value: 'Max 4.0 – 5.0%' },
    { label: 'Origin:', value: 'Gujarat, India' },
    { label: 'Color:', value: 'Light Pink' },
    { label: 'Aroma:', value: 'Sweet & Aromatic' },
    { label: 'Taste:', value: 'Balanced Sweet-Pungent' },
  ],
  'red-onion': [
    { label: 'Moisture:', value: 'Max 6.0 – 6.5%' },
    { label: 'Total Ash:', value: 'Max 4.0 – 5.0%' },
    { label: 'Origin:', value: 'Gujarat, India' },
    { label: 'Color:', value: 'Red' },
    { label: 'Aroma:', value: 'Strong' },
    { label: 'Taste:', value: 'Strong & Bold' },
  ],
  garlic: [
    { label: 'Moisture:', value: 'Max 5.0 – 6.0%' },
    { label: 'Total Ash:', value: 'Max 3.5 – 4.5%' },
    { label: 'Origin:', value: 'Gujarat, India' },
    { label: 'Color:', value: 'Golden Ivory' },
    { label: 'Aroma:', value: 'Rich & Pungent' },
    { label: 'Taste:', value: 'Strong Characteristic Garlic' },
  ],
};

export const DEFAULT_GRADES = ['Pre-Grade', 'A-Grade', 'Commercial Grade'];

export const PRODUCT_VARIETY_SPECS: ProductVarietySpec[] = [
  {
    key: 'white-onion',
    title: 'Dehydrated White Onion',
    categorySlug: 'dehydrated-onion',
    badge: 'Export Quality',
    image: '/images/onion-flakes.jpg',
    imageAlt: 'Export-grade Dehydrated White Onion flakes and powder',
    forms: ONION_FLAKES_FORMS,
    metrics: VARIETY_METRICS['white-onion'],
    grades: DEFAULT_GRADES,
    enquiryProduct: 'Dehydrated White Onion',
  },
  {
    key: 'red-onion',
    title: 'Dehydrated Red Onion',
    categorySlug: 'dehydrated-onion',
    badge: 'Export Quality',
    image: '/images/red-onion-flakes.jpg',
    imageAlt: 'Export-grade Dehydrated Red Onion flakes and powder',
    forms: ONION_FLAKES_FORMS,
    metrics: VARIETY_METRICS['red-onion'],
    grades: DEFAULT_GRADES,
    enquiryProduct: 'Dehydrated Red Onion',
  },
  {
    key: 'pink-onion',
    title: 'Dehydrated Pink Onion',
    categorySlug: 'dehydrated-onion',
    badge: 'Export Quality',
    image: '/images/pink-onion-flakes.jpg',
    imageAlt: 'Export-grade Dehydrated Pink Onion flakes and powder',
    forms: ONION_FLAKES_FORMS,
    metrics: VARIETY_METRICS['pink-onion'],
    grades: DEFAULT_GRADES,
    enquiryProduct: 'Dehydrated Pink Onion',
  },
  {
    key: 'garlic',
    title: 'Dehydrated Garlic',
    categorySlug: 'dehydrated-garlic',
    badge: 'Export Quality',
    image: '/images/garlic-flakes.jpg',
    imageAlt: 'Export-grade Dehydrated Garlic flakes and powder',
    forms: GARLIC_FLAKES_FORMS,
    metrics: VARIETY_METRICS.garlic,
    grades: DEFAULT_GRADES,
    enquiryProduct: 'Dehydrated Garlic',
  },
];

export function getVarietySpecBySlug(
  slug: string,
  productName?: string,
  image?: string,
  compact = false
): {
  spec: ProductVarietySpec;
  activeForm?: string;
} {
  const s = String(slug || '').toLowerCase();
  const isPowder = s.includes('powder');
  const activeForm = isPowder ? 'Powder' : s.includes('flakes') ? 'Flakes' : undefined;

  let variety: 'white-onion' | 'pink-onion' | 'red-onion' | 'garlic' = 'white-onion';
  if (s.includes('red-onion')) variety = 'red-onion';
  else if (s.includes('pink-onion')) variety = 'pink-onion';
  else if (s.includes('garlic')) variety = 'garlic';

  const base = PRODUCT_VARIETY_SPECS.find((v) => v.key === variety)!;
  const forms = compact
    ? variety === 'garlic'
      ? isPowder
        ? GARLIC_POWDER_COMPACT
        : GARLIC_FLAKES_COMPACT
      : isPowder
      ? ONION_POWDER_COMPACT
      : ONION_FLAKES_COMPACT
    : variety === 'garlic'
    ? isPowder
      ? GARLIC_POWDER_FORMS
      : GARLIC_FLAKES_FORMS
    : isPowder
    ? ONION_POWDER_FORMS
    : ONION_FLAKES_FORMS;

  return {
    spec: {
      ...base,
      key: slug,
      title: productName || base.title,
      image: image || base.image,
      imageAlt: productName ? `${productName} — Export Quality` : base.imageAlt,
      forms,
      enquiryProduct: productName || base.enquiryProduct,
    },
    activeForm,
  };
}

export function resolveProductSpec(
  product: {
    slug: string;
    name: string;
    image: string;
    categorySlug?: string;
    badge?: string;
    forms?: ProductFormRow[];
    fullForms?: ProductFormRow[];
    metrics?: ProductSpecMetric[];
    qualityGrades?: string[];
  },
  compact = false
): { spec: ProductVarietySpec; activeForm?: string } {
  const fallback = getVarietySpecBySlug(product.slug, product.name, product.image, compact);
  const dbForms = compact
    ? product.forms && product.forms.length > 0
      ? product.forms
      : fallback.spec.forms
    : product.fullForms && product.fullForms.length > 0
    ? product.fullForms
    : product.forms && product.forms.length > 0
    ? product.forms
    : fallback.spec.forms;

  const dbMetrics =
    product.metrics && product.metrics.length > 0 ? product.metrics : fallback.spec.metrics;

  const dbGrades =
    product.qualityGrades && product.qualityGrades.length > 0
      ? product.qualityGrades
      : fallback.spec.grades;

  return {
    spec: {
      ...fallback.spec,
      categorySlug:
        product.categorySlug === 'dehydrated-garlic' ? 'dehydrated-garlic' : 'dehydrated-onion',
      badge: product.badge || fallback.spec.badge,
      forms: dbForms,
      metrics: dbMetrics,
      grades: dbGrades,
    },
    activeForm: fallback.activeForm,
  };
}
