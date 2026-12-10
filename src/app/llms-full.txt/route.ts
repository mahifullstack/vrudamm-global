import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function GET() {
  await ensureInitialized();
  const siteUrl = getSiteUrl();
  const [products, faqs] = await Promise.all([
    Repositories.products.findAll({ isActive: true }),
    Repositories.faqs.findAll({ isActive: true }, { order: 1 }),
  ]);

  const body = `# Vrudamm Global — Complete B2B Product & Export Overview

## Company Overview
Brand: Vrudamm Global
Industry: Dehydrated Food Products & International Food Export
Target Buyers: Food Manufacturers, Seasoning Companies, Snack Manufacturers, Food Processing Industries, Importers & Distributors.

## Products
${products
  .map(
    (p) => `### ${p.name}
URL: ${siteUrl}/products/${p.slug}
Description: ${p.description}
Applications: ${(p.applications || []).join(', ')}
Packaging: ${p.packagingInfo}
Storage: ${p.storageInfo}
`
  )
  .join('\n')}

## Frequently Asked Questions
${faqs.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n')}
`;

  return new NextResponse(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

