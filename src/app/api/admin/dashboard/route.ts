import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureInitialized();
    const [products, categories, inquiries, blogs, faqs, knowledge] = await Promise.all([
      Repositories.products.count(),
      Repositories.categories.count(),
      Repositories.inquiries.findAll({}, { createdAt: -1 }),
      Repositories.blogs.count(),
      Repositories.faqs.count(),
      Repositories.chatbot.count(),
    ]);

    const newInquiries = inquiries.filter((i) => i.status === 'new').length;
    return NextResponse.json({
      data: {
        counts: {
          products,
          categories,
          inquiries: inquiries.length,
          newInquiries,
          blogs,
          faqs,
          knowledge,
        },
        recentInquiries: inquiries.slice(0, 6),
      },
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

