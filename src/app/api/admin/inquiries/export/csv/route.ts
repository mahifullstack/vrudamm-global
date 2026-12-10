import { NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { handleRouteError } from '@/lib/apiHandler';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await ensureInitialized();
    const inquiries = await Repositories.inquiries.findAll({}, { createdAt: -1 });
    const headers = [
      'ID',
      'Full Name',
      'Company',
      'Email',
      'Country',
      'Phone/WhatsApp',
      'Product',
      'Quantity',
      'Status',
      'Created At',
    ];
    const escapeCsv = (val: unknown) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = inquiries.map((i) =>
      [
        i.id,
        i.fullName,
        i.companyName,
        i.businessEmail,
        i.country,
        i.phoneWhatsapp,
        i.productInterestedIn,
        i.requiredQuantity,
        i.status,
        i.createdAt,
      ]
        .map(escapeCsv)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');

    return new NextResponse(csv, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="vrudamm-global-inquiries.csv"',
      },
    });
  } catch (err) {
    return handleRouteError(err);
  }
}

