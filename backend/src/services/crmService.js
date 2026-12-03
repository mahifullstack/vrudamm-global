/**
 * CRM Integration Service
 * Structured to support future external CRM synchronization (HubSpot, Zoho, Salesforce, custom ERP)
 * without requiring changes to the frontend or core inquiry controller.
 */
export function buildCrmLeadPayload(inquiry) {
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

export async function syncInquiryToCrm(inquiry) {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;
  if (!webhookUrl) {
    return {
      crmSyncStatus: 'not_configured',
      crmReferenceId: '',
    };
  }

  const payload = buildCrmLeadPayload(inquiry);
  const headers = {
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
      return { crmSyncStatus: 'failed', crmReferenceId: '' };
    }

    const data = await response.json().catch(() => ({}));
    return {
      crmSyncStatus: 'synced',
      crmReferenceId: data.id || data.referenceId || `crm_${Date.now()}`,
    };
  } catch (err) {
    console.error('[CRMService] Sync failed:', err.message);
    return { crmSyncStatus: 'failed', crmReferenceId: '' };
  }
}
