import bcrypt from 'bcryptjs';
import { Repositories } from '../models/repository.js';

export async function seedIfEmpty({ force = false } = {}) {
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
    await Repositories.categories.create({
      name: 'Dehydrated Products',
      slug: 'dehydrated-products',
      description:
        'Carefully sourced and controlled-temperature dehydrated onion and garlic ingredients engineered for international food manufacturing, seasoning blends, and bulk B2B supply.',
      isActive: true,
    });
  }

  // 3. Products (4 core dehydrated products)
  const productCount = await Repositories.products.count();
  if (productCount === 0) {
    const products = [
      {
        name: 'Dehydrated Onion Flakes',
        slug: 'dehydrated-onion-flakes',
        category: 'Dehydrated Products',
        categorySlug: 'dehydrated-products',
        shortDescription:
          'Crisp, uniform ivory-white dehydrated onion flakes delivering authentic aroma, clean rehydration, and consistent culinary performance for industrial food processing.',
        description:
          'Vrudamm Global supplies export-grade Dehydrated Onion Flakes processed from carefully selected fresh white onions. Through controlled washing, precision slicing, and regulated hot-air dehydration, the flakes preserve natural pungency, clean visual appearance, and reliable rehydration characteristics suitable for commercial food formulations worldwide.',
        image: '/images/onion-flakes.jpg',
        gallery: ['/images/onion-flakes.jpg', '/images/hero-spices.jpg'],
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
          { label: 'Additives', value: '100% Pure Onion — No artificial colors or preservatives' },
        ],
        packagingInfo:
          'Supplied in export-oriented multi-layer poly-lined kraft paper bags or corrugated cartons designed to protect against humidity and transit stress. Custom bulk packaging formats available on buyer request.',
        storageInfo:
          'Store in a cool, dry, well-ventilated warehouse away from direct sunlight and strong odors. Keep inner liners tightly sealed after partial use.',
        isFeatured: true,
        isActive: true,
        seoTitle: 'Dehydrated Onion Flakes Exporter | Vrudamm Global',
        seoDescription:
          'Bulk B2B supply of export-grade Dehydrated Onion Flakes from Vrudamm Global. Clean white onion flakes with consistent moisture control for food manufacturers.',
      },
      {
        name: 'Dehydrated Onion Powder',
        slug: 'dehydrated-onion-powder',
        category: 'Dehydrated Products',
        categorySlug: 'dehydrated-products',
        shortDescription:
          'Silky, free-flowing dehydrated onion powder milled for rapid dispersion, uniform flavor distribution, and clean-label seasoning blends.',
        description:
          'Our Dehydrated Onion Powder is finely milled from thoroughly dried, sorted white onion flakes under hygienic processing conditions. Engineered for effortless blending in dry mixes and liquid emulsions alike, it offers food manufacturers concentrated onion flavor without the storage, peeling, or waste overhead of fresh bulbs.',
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
          { label: 'Texture & Granulation', value: 'Fine free-flowing powder (standard & custom mesh)' },
          { label: 'Color', value: 'Creamy white to pale ivory' },
          { label: 'Flavor Profile', value: 'Concentrated, clean, natural onion aroma' },
          { label: 'Solubility & Dispersion', value: 'Rapid dispersion in dry and wet food systems' },
          { label: 'Additives', value: '100% Pure Onion — Clean-label ingredient' },
        ],
        packagingInfo:
          'Packed in food-grade moisture-barrier inner poly liners inside durable outer multi-wall bags or cartons suitable for containerized sea and air freight.',
        storageInfo:
          'Maintain in a cool, dry environment below ambient humidity thresholds. Seal tightly after opening to prevent natural hygroscopic clumping.',
        isFeatured: true,
        isActive: true,
        seoTitle: 'Dehydrated Onion Powder Supplier | Vrudamm Global',
        seoDescription:
          'Fine, free-flowing Dehydrated Onion Powder for seasoning companies, snack makers, and food processors. Request a bulk B2B quote from Vrudamm Global.',
      },
      {
        name: 'Dehydrated Garlic Flakes',
        slug: 'dehydrated-garlic-flakes',
        category: 'Dehydrated Products',
        categorySlug: 'dehydrated-products',
        shortDescription:
          'Aromatic golden-ivory dehydrated garlic flakes crafted from selected cloves for robust flavor release in soups, pickles, and culinary mixes.',
        description:
          'Vrudamm Global Dehydrated Garlic Flakes are produced from mature, sound garlic cloves that undergo meticulous peeling, optical sorting, slicing, and controlled dehydration. The resulting flakes retain garlic’s signature pungency and golden-ivory appearance while delivering extended shelf stability for global distribution.',
        image: '/images/garlic-flakes.jpg',
        gallery: ['/images/garlic-flakes.jpg', '/images/hero-spices.jpg'],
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
        name: 'Dehydrated Garlic Powder',
        slug: 'dehydrated-garlic-powder',
        category: 'Dehydrated Products',
        categorySlug: 'dehydrated-products',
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
    ];

    for (const p of products) {
      await Repositories.products.create(p);
    }
  }

  // 4. Page Content
  const pageCount = await Repositories.pages.count();
  if (pageCount === 0) {
    const pages = [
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
        sections: {},
      },
      {
        pageKey: 'process',
        title: 'Our Dehydration Process',
        subtitle: 'Seven Controlled Stages from Farm Selection to Global Dispatch',
        heroHeading: 'Precision Dehydration Engineered for Aroma and Stability',
        heroSubheading:
          'Discover how Vrudamm Global transforms fresh agricultural harvests into stable, export-ready ingredients.',
        sections: {},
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
    ];
    for (const page of pages) {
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
        keywords: ['products', 'catalog', 'offer', 'sell', 'range', 'dehydrated'],
        questionSample: 'What products do you offer?',
        answer:
          'Under our Dehydrated Products category, we supply four core B2B ingredients: 1) Dehydrated Onion Flakes, 2) Dehydrated Onion Powder, 3) Dehydrated Garlic Flakes, and 4) Dehydrated Garlic Powder.',
        suggestedAction: '/products',
        isActive: true,
      },
      {
        topic: 'Onion Flakes',
        keywords: ['onion flakes', 'kibbled onion', 'white onion flakes'],
        questionSample: 'Tell me about Dehydrated Onion Flakes',
        answer:
          'Our Dehydrated Onion Flakes are produced from selected white onions, offering uniform ivory-white flakes, clean aroma, and reliable rehydration for dry soups, ready meals, sauces, and meat seasonings.',
        suggestedAction: '/products/dehydrated-onion-flakes',
        isActive: true,
      },
      {
        topic: 'Onion Powder',
        keywords: ['onion powder', 'milled onion', 'fine onion'],
        questionSample: 'Tell me about Dehydrated Onion Powder',
        answer:
          'Vrudamm Global Dehydrated Onion Powder is finely milled and free-flowing, designed for rapid dispersion in compound spice blends, snack coatings, sauces, dressings, and instant seasoning sachets.',
        suggestedAction: '/products/dehydrated-onion-powder',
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
          'Every batch follows our 7-stage process: Raw Material Selection → Cleaning → Cutting → Dehydration → Quality Inspection → Packaging → Export. This ensures consistent color, moisture control, and clean-label purity.',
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
