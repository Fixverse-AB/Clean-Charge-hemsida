import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { validateContact } from '@/lib/contact';
import { getProduct } from '@/lib/catalog';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TO = 'ravon.strawder@cleancharge.se';
const FROM = 'Clean Charge <kontakt@cleancharge.se>';

function escapeHtml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(req: Request) {
  try {
    const raw = await req.text();
    if (raw.length > 16000) {
      return NextResponse.json({ error: 'Meddelandet är för stort.' }, { status: 413 });
    }
    let body: unknown;
    try { body = JSON.parse(raw); } catch {
      return NextResponse.json({ error: 'Ogiltig data.' }, { status: 400 });
    }
    if (body && typeof body === 'object' && 'website' in body && body.website) {
      return NextResponse.json({ ok: true });
    }
    const result = validateContact(body);
    if (!result.ok) {
      return NextResponse.json({ error: result.error, field: result.field }, { status: 400 });
    }
    const { name: trimmedName, email: trimmedEmail, phone, subject, message: trimmedMessage, organization, organizationNumber, organizationType, productId, quantity } = result.data;
    const product = getProduct(productId);
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('Kontaktflödets e-posttjänst är inte konfigurerad');
      return NextResponse.json({ error: 'Kunde inte skicka just nu. Ring 019-760 42 90 eller mejla info@cleancharge.se.' }, { status: 500 });
    }
    const resend = new Resend(apiKey);

    const safeName = escapeHtml(trimmedName);
    const safeEmail = escapeHtml(trimmedEmail);
    const safePhone = escapeHtml((phone ?? '').toString().trim().slice(0, 40));
    const safeSubject = escapeHtml((subject ?? 'Ingen kategori').toString().trim().slice(0, 200));
    const safeOrganization = escapeHtml(organization);
    const safeOrganizationNumber = escapeHtml(organizationNumber);
    const safeOrganizationType = escapeHtml(organizationType);
    const safeProduct = product ? escapeHtml(`${product.name} — ${product.variant} (${product.id})`) : '';
    const safeMessage = escapeHtml(trimmedMessage).replace(/\n/g, '<br>');

    const html = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;background:#f8fafc;padding:24px;color:#0f172a;">
        <div style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;padding:32px;border:1px solid #e2e8f0;">
          <p style="margin:0 0 4px;font-size:11px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:#10b981;">Nytt lead — cleancharge.se</p>
          <h1 style="margin:0 0 24px;font-size:22px;font-weight:800;color:#0f172a;">${safeSubject}</h1>
          <table style="width:100%;border-collapse:collapse;font-size:14px;">
            ${safeProduct ? `<tr><td style="padding:8px 0;color:#64748b;">Produktförfrågan</td><td style="padding:8px 0;">${safeProduct}<br>Antal: ${quantity}</td></tr>` : ''}
            ${safeOrganization ? `<tr><td style="padding:8px 0;color:#64748b;">Organisation</td><td style="padding:8px 0;">${safeOrganization}</td></tr>` : ''}
            ${safeOrganizationNumber ? `<tr><td style="padding:8px 0;color:#64748b;">Organisationsnummer</td><td style="padding:8px 0;">${safeOrganizationNumber}</td></tr>` : ''}
            ${safeOrganizationType ? `<tr><td style="padding:8px 0;color:#64748b;">Organisationstyp</td><td style="padding:8px 0;">${safeOrganizationType}</td></tr>` : ''}
            <tr><td style="padding:8px 0;color:#64748b;width:120px;">Namn</td><td style="padding:8px 0;font-weight:600;">${safeName}</td></tr>
            <tr><td style="padding:8px 0;color:#64748b;">E-post</td><td style="padding:8px 0;font-weight:600;"><a href="mailto:${safeEmail}" style="color:#10b981;text-decoration:none;">${safeEmail}</a></td></tr>
            ${safePhone ? `<tr><td style="padding:8px 0;color:#64748b;">Telefon</td><td style="padding:8px 0;font-weight:600;"><a href="tel:${safePhone}" style="color:#10b981;text-decoration:none;">${safePhone}</a></td></tr>` : ''}
          </table>
          <div style="margin-top:24px;padding-top:24px;border-top:1px solid #e2e8f0;">
            <p style="margin:0 0 8px;font-size:11px;font-weight:800;letter-spacing:0.2em;text-transform:uppercase;color:#64748b;">Meddelande</p>
            <p style="margin:0;line-height:1.6;color:#1e293b;">${safeMessage}</p>
          </div>
          <p style="margin:24px 0 0;font-size:11px;color:#94a3b8;">Svara direkt på det här mejlet — det går till ${safeEmail}.</p>
        </div>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      replyTo: trimmedEmail,
      subject: `[${subject === 'Kundansökan' ? 'Kundansökan' : 'Kontakt'}] ${subject} — ${trimmedName}`,
      html,
    });

    if (error) {
      console.error('Resend error');
      return NextResponse.json({ error: 'Kunde inte skicka just nu.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Kunde inte skicka just nu.' }, { status: 500 });
  }
}
