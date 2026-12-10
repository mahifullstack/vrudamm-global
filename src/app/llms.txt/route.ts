import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { getSiteUrl } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function GET() {
  await ensureInitialized();
  const siteUrl = getSiteUrl();
  const products = await Repositories.products.findAll({ isActive: true });

  const body = `# Vrudamm Global
> Naturally Sourced. Carefully Dehydrated. Globally Delivered.

Vrudamm Global is an international B2B food export company specializing in dehydrated onion and garlic ingredients for food manufacturers, seasoning companies, snack makers, and wholesale importers.

## Core Product Catalog (Dehydrated Products)
${products.map((p) => `- [${p.name}](${siteUrl}/products/${p.slug}): ${p.shortDescription}`).join('\n')}

## Key Pages
- [About Us](${siteUrl}/about)
- [Products](${siteUrl}/products)
- [Quality Assurance](${siteUrl}/quality-assurance)
- [Our Process](${siteUrl}/our-process)
- [Global Presence](${siteUrl}/global-presence)
- [Insights](${siteUrl}/insights)
- [FAQ](${siteUrl}/faq)
- [Contact & B2B Quotes](${siteUrl}/contact)
`;

  return new NextResponse(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

