import nodemailer from 'nodemailer';

export interface InquiryEmailPayload {
  fullName: string;
  companyName: string;
  businessEmail: string;
  country: string;
  phoneWhatsapp: string;
  productInterestedIn: string;
  requiredQuantity: string;
  sourcePage?: string;
  message?: string;
  createdAt?: string | Date;
}

function createTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT || 587),
    secure: SMTP_SECURE === 'true',
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function sendInquiryNotification(inquiry: InquiryEmailPayload) {
  const transporter = createTransporter();
  const toEmail = process.env.INQUIRY_TO_EMAIL || 'Sales@vrundammglobal.com';
  const fromEmail = process.env.INQUIRY_FROM_EMAIL || 'Vrudamm Global <Sales@vrundammglobal.com>';

  const subject = `[B2B Export Inquiry] ${inquiry.productInterestedIn} — ${inquiry.companyName} (${inquiry.country})`;
  const text = [
    'New B2B Export Inquiry Received — Vrudamm Global',
    '--------------------------------------------------------',
    `Full Name: ${inquiry.fullName}`,
    `Company Name: ${inquiry.companyName}`,
    `Business Email: ${inquiry.businessEmail}`,
    `Country: ${inquiry.country}`,
    `Phone / WhatsApp: ${inquiry.phoneWhatsapp}`,
    `Product Interested In: ${inquiry.productInterestedIn}`,
    `Required Quantity: ${inquiry.requiredQuantity}`,
    `Source Page: ${inquiry.sourcePage || 'contact'}`,
    `Message: ${inquiry.message || 'N/A'}`,
    `Submitted At: ${inquiry.createdAt || new Date().toISOString()}`,
  ].join('\n');

  const html = `
    <div style="font-family: Georgia, serif; color: #252B27; background: #F8F6EF; padding: 24px;">
      <div style="max-width: 640px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E2DDD0; padding: 28px;">
        <h2 style="color: #173D32; margin-top: 0; border-bottom: 2px solid #C5A46D; padding-bottom: 12px;">
          New B2B Export Inquiry — Vrudamm Global
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Full Name</td><td style="padding: 8px 0;">${inquiry.fullName}</td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Company Name</td><td style="padding: 8px 0;">${inquiry.companyName}</td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Business Email</td><td style="padding: 8px 0;">${inquiry.businessEmail}</td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Country</td><td style="padding: 8px 0;">${inquiry.country}</td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Phone / WhatsApp</td><td style="padding: 8px 0;">${inquiry.phoneWhatsapp}</td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Product Interested In</td><td style="padding: 8px 0;"><strong>${inquiry.productInterestedIn}</strong></td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Required Quantity</td><td style="padding: 8px 0;">${inquiry.requiredQuantity}</td></tr>
          <tr><td style="padding: 8px 0; color: #657C50; font-weight: bold;">Message</td><td style="padding: 8px 0;">${inquiry.message || 'N/A'}</td></tr>
        </table>
      </div>
    </div>
  `;

  if (!transporter) {
    console.info('[EmailService] SMTP not configured; inquiry logged locally:', {
      to: toEmail,
      subject,
    });
    return { sent: false, mode: 'demo-log' };
  }

  try {
    await transporter.sendMail({
      from: fromEmail,
      to: toEmail,
      replyTo: inquiry.businessEmail,
      replyTo: inquiry.businessEmail,
      subject,
      text,
      html,
    });
    return { sent: true, mode: 'smtp' };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error('[EmailService] Failed to send inquiry email:', msg);
    return { sent: false, mode: 'smtp-error', error: msg };
  }
}
