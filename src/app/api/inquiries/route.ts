import { NextRequest, NextResponse } from 'next/server';
import { ensureInitialized } from '@/lib/init';
import { Repositories } from '@/lib/models/repository';
import { sendInquiryNotification } from '@/lib/services/emailService';
import { syncInquiryToCrm } from '@/lib/services/crmService';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import { handleRouteError, jsonError } from '@/lib/apiHandler';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req.headers);
    const rate = checkRateLimit(`inquiry:${ip}`, {
      windowMs: 15 * 60 * 1000,
      max: 15,
    });
    if (!rate.allowed) {
      return jsonError(
        'Too many inquiries submitted from this IP. Please try again shortly.',
        429
      );
    }

    await ensureInitialized();
    const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
    const {
      fullName,
      companyName,
      businessEmail,
      country,
      phoneWhatsapp,
      productInterestedIn,
      productSlug,
      requiredQuantity,
      message,
      sourcePage,
      website,
    } = body;

    // Honeypot spam protection
    if (website && String(website).trim().length > 0) {
      return jsonError('Invalid submission detected.', 400);
    }

    const errors: string[] = [];
    if (!fullName || String(fullName).trim().length < 2) errors.push('Full Name is required.');
    if (!companyName || String(companyName).trim().length < 2) errors.push('Company Name is required.');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!businessEmail || !emailRegex.test(String(businessEmail).trim())) {
      errors.push('A valid Business Email is required.');
    }
    if (!country || String(country).trim().length < 2) errors.push('Country is required.');
    if (!phoneWhatsapp || String(phoneWhatsapp).trim().length < 6) {
      errors.push('Phone / WhatsApp number is required.');
    }
    if (!productInterestedIn || String(productInterestedIn).trim().length < 2) {
      errors.push('Please select a product of interest.');
    }
    if (!requiredQuantity || String(requiredQuantity).trim().length < 1) {
      errors.push('Required Quantity is required.');
    }

    if (errors.length > 0) {
      return jsonError(errors.join(' '), 400, { errors });
    }

    const inquiryRecord = await Repositories.inquiries.create({
      fullName: String(fullName).trim(),
      companyName: String(companyName).trim(),
      businessEmail: String(businessEmail).trim().toLowerCase(),
      country: String(country).trim(),
      phoneWhatsapp: String(phoneWhatsapp).trim(),
      productInterestedIn: String(productInterestedIn).trim(),
      productSlug: productSlug ? String(productSlug).trim() : '',
      requiredQuantity: String(requiredQuantity).trim(),
      message: message ? String(message).trim() : '',
      sourcePage: sourcePage ? String(sourcePage).trim() : 'contact',
      status: 'new',
      crmSyncStatus: 'pending',
      emailNotificationSent: false,
    });

    const [emailResult, crmResult] = await Promise.all([
      sendInquiryNotification({
        fullName: inquiryRecord.fullName,
        companyName: inquiryRecord.companyName,
        businessEmail: inquiryRecord.businessEmail,
        country: inquiryRecord.country,
        phoneWhatsapp: inquiryRecord.phoneWhatsapp,
        productInterestedIn: inquiryRecord.productInterestedIn,
        requiredQuantity: inquiryRecord.requiredQuantity,
        sourcePage: inquiryRecord.sourcePage,
        message: inquiryRecord.message,
        createdAt: inquiryRecord.createdAt,
      }),
      syncInquiryToCrm(inquiryRecord),
    ]);

    const updated = await Repositories.inquiries.updateById(inquiryRecord.id, {
      emailNotificationSent: Boolean(emailResult.sent),
      crmSyncStatus: crmResult.crmSyncStatus,
      crmReferenceId: crmResult.crmReferenceId,
    });

    return NextResponse.json(
      {
        message:
          'Thank you. Your B2B inquiry has been recorded and our export desk will respond shortly.',
        data: {
          id: updated?.id || inquiryRecord.id,
          createdAt: updated?.createdAt || inquiryRecord.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleRouteError(err);
  }
}

