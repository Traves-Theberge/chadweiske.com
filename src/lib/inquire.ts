import {
  formatQuoteBrief,
  INQUIRY_TYPES,
  type InquiryType,
  type QuoteBriefInput,
} from './brief';

export interface RawInquiryPayload extends QuoteBriefInput {
  honeypot?: string;
}

export type ValidationResult =
  | { ok: false; error: string }
  | { ok: true; isSpam: true }
  | { ok: true; isSpam: false; data: QuoteBriefInput & { email: string } };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function validateInquiryPayload(
  raw: RawInquiryPayload | null | undefined,
): ValidationResult {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Invalid request payload.' };
  }

  // Silent honeypot drop for bots
  if (typeof raw.honeypot === 'string' && raw.honeypot.trim().length > 0) {
    return { ok: true, isSpam: true };
  }

  const email = clean(raw.email, 200);
  if (!email || !EMAIL_RE.test(email)) {
    return {
      ok: false,
      error: 'Please enter a valid reply email address so Chad can respond.',
    };
  }

  const rawType = clean(raw.inquiryType, 120);
  const inquiryType: InquiryType = (INQUIRY_TYPES as readonly string[]).includes(
    rawType,
  )
    ? (rawType as InquiryType)
    : INQUIRY_TYPES[0];

  return {
    ok: true,
    isSpam: false,
    data: {
      name: clean(raw.name, 140),
      email,
      inquiryType,
      tierId: clean(raw.tierId, 80),
      organization: clean(raw.organization, 180),
      eventDate: clean(raw.eventDate, 40),
      location: clean(raw.location, 180),
      eventType: clean(raw.eventType, 120),
      expectedScale: clean(raw.expectedScale, 120),
      budgetRange: clean(raw.budgetRange, 120),
      notes: clean(raw.notes, 3000),
    },
  };
}

function escapeHtml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export interface BuiltInquiryEmail {
  subject: string;
  replyTo: string;
  text: string;
  html: string;
}

export function buildInquiryEmail(
  data: QuoteBriefInput & { email: string },
  now: Date = new Date(),
): BuiltInquiryEmail {
  const brief = formatQuoteBrief(data, now);

  const rows: Array<[string, string]> = [
    ['Inquiry Type', brief.inquiryType],
    ...(brief.selectedTier
      ? [['Scope / Starting Rate', `${brief.selectedTier.label} (${brief.selectedTier.startingRateDisplay})`] as [string, string]]
      : []),
    ...(data.name ? [['Name', data.name] as [string, string]] : []),
    ['Reply Email', data.email],
    ...(data.organization ? [['Organization / Venue', data.organization] as [string, string]] : []),
    ['Date / Timeframe', data.eventDate || 'Early-stage / TBD'],
    ['Location', data.location || 'Dallas–Fort Worth / TBD'],
    ...(data.eventType ? [['Event / Format', data.eventType] as [string, string]] : []),
    ...(data.expectedScale ? [['Expected Scale', data.expectedScale] as [string, string]] : []),
    ...(data.budgetRange ? [['Budget Range', data.budgetRange] as [string, string]] : []),
  ];

  const rowsHtml = rows
    .map(
      ([label, val]) => `
        <tr>
          <td style="padding:10px 12px;border-bottom:1px dashed #333;color:#a8a69f;font-family:monospace;font-size:12px;text-transform:uppercase;width:190px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 12px;border-bottom:1px dashed #333;color:#f3f2ec;font-family:sans-serif;font-size:14px;vertical-align:top;">${escapeHtml(val)}</td>
        </tr>`,
    )
    .join('');

  const advisoriesHtml =
    brief.advisories.length > 0
      ? `<div style="margin-top:18px;padding:12px 14px;border:1px dashed #e5a43b;border-radius:10px;background:#1b1812;color:#f3f2ec;font-family:monospace;font-size:12px;">
          <strong style="color:#e5a43b;">AUTO-FLAGGED NOTES:</strong><br/>
          ${brief.advisories.map((a) => `• ${escapeHtml(a.message)}`).join('<br/>')}
        </div>`
      : '';

  const notesEscaped = escapeHtml(
    data.notes ||
      'Early-stage inquiry — happy to share more context on a quick advance call.',
  ).replaceAll('\n', '<br/>');

  const html = `
  <div style="background:#0f0e10;color:#e6e5dd;padding:28px;font-family:Inter,Arial,sans-serif;max-width:640px;margin:0 auto;border-radius:14px;border:1px dashed #4a4946;">
    <p style="margin:0;font-family:monospace;font-size:11px;letter-spacing:0.16em;color:#a8a69f;text-transform:uppercase;">
      CHADWEISKE.COM · NEW INQUIRY
    </p>
    <h1 style="margin:8px 0 20px;font-size:24px;line-height:1.15;color:#f3f2ec;">
      ${escapeHtml(brief.subject.replace(/^\[Inquiry\]\s*/, ''))}
    </h1>
    <table style="width:100%;border-collapse:collapse;border-top:1px dashed #333;">
      ${rowsHtml}
    </table>
    ${advisoriesHtml}
    <div style="margin-top:20px;padding:16px;border-radius:10px;background:#171619;border:1px dashed #3a3936;">
      <p style="margin:0 0 8px;font-family:monospace;font-size:11px;letter-spacing:0.14em;color:#a8a69f;text-transform:uppercase;">
        OUTLINE / DETAILS
      </p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#f3f2ec;">${notesEscaped}</p>
    </div>
    <p style="margin:20px 0 0;font-family:monospace;font-size:11px;color:#787670;">
      Hit Reply to respond directly to ${escapeHtml(data.email)}.
    </p>
  </div>`;

  return {
    subject: brief.subject,
    replyTo: data.email,
    text: brief.text,
    html,
  };
}

export interface ResendSendParams {
  apiKey: string;
  from: string;
  to: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
}

export interface ResendSendResult {
  ok: boolean;
  id?: string;
  error?: string;
}

export async function sendViaResend(
  params: ResendSendParams,
  fetchImpl: typeof fetch = fetch,
): Promise<ResendSendResult> {
  const response = await fetchImpl('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      text: params.text,
      html: params.html,
    }),
  });

  const body = (await response.json().catch(() => ({}))) as {
    id?: string;
    message?: string;
    error?: string;
  };

  if (!response.ok) {
    return {
      ok: false,
      error: body.message || body.error || `Email service returned ${response.status}.`,
    };
  }

  return { ok: true, id: body.id };
}
