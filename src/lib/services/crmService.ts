import type { RecordDoc } from '../models/repository';

export function buildCrmLeadPayload(inquiry: RecordDoc) {
  return {
    source: 'vrudamm-global-web',
    submittedAt: inquiry.createdAt || new Date().toISOString(),
    contact: {
      fullName: inquiry.fullName,
      email: inquiry.businessEmail,
      phoneWhatsapp: inquiry.phoneWhatsapp,
    },
    organization: {
      companyName: inquiry.companyName,
      country: inquiry.country,
    },
    opportunity: {
      productName: inquiry.productInterestedIn,
      productSlug: inquiry.productSlug || '',
      requiredQuantity: inquiry.requiredQuantity,
      notes: inquiry.message || '',
      sourcePage: inquiry.sourcePage || 'contact',
    },
  };
}

export async function syncInquiryToCrm(inquiry: RecordDoc) {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return {
      crmSyncStatus: 'not_configured' as const,
      crmReferenceId: '',
    };
  }

  const payload = buildCrmLeadPayload(inquiry);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (process.env.CRM_API_KEY) {
    headers.Authorization = `Bearer ${process.env.CRM_API_KEY}`;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { crmSyncStatus: 'failed' as const, crmReferenceId: '' };
    }

    const data = (await response.json().catch(() => ({}))) as { id?: string; referenceId?: string };
    return {
      crmSyncStatus: 'synced' as const,
      crmReferenceId: data.id || data.referenceId || `crm_${Date.now()}`,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[CRMService] Sync failed:', msg);
    return { crmSyncStatus: 'failed' as const, crmReferenceId: '' };
  }
}
