import type { APIRoute } from 'astro';
import {
  buildInquiryEmail,
  sendViaResend,
  validateInquiryPayload,
  type RawInquiryPayload,
} from '../../lib/inquire';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  let raw: RawInquiryPayload;
  try {
    raw = (await request.json()) as RawInquiryPayload;
  } catch {
    return new Response(
      JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const validation = validateInquiryPayload(raw);
  if (!validation.ok) {
    return new Response(
      JSON.stringify({ ok: false, error: validation.error }),
      { status: 400, headers: { 'Content-Type': 'application/json' } },
    );
  }

  // Silently accept honeypot bot submissions without sending mail
  if (validation.isSpam) {
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const apiKey = process.env.RESEND_API_KEY || import.meta.env.RESEND_API_KEY;
  const toEmail =
    process.env.CONTACT_TO_EMAIL ||
    import.meta.env.CONTACT_TO_EMAIL ||
    'chadweiske@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL ||
    import.meta.env.CONTACT_FROM_EMAIL ||
    'Chad Weiske Website <booking@chadweiske.com>';

  if (!apiKey) {
    return new Response(
      JSON.stringify({
        ok: false,
        fallbackMailto: true,
        error:
          'Direct email delivery is not yet configured on this environment — opening your email app instead.',
      }),
      { status: 503, headers: { 'Content-Type': 'application/json' } },
    );
  }

  const built = buildInquiryEmail(validation.data);

  try {
    const result = await sendViaResend({
      apiKey,
      from: fromEmail,
      to: toEmail,
      replyTo: built.replyTo,
      subject: built.subject,
      text: built.text,
      html: built.html,
    });

    if (!result.ok) {
      return new Response(
        JSON.stringify({
          ok: false,
          fallbackMailto: true,
          error: result.error || 'Unable to deliver inquiry right now.',
        }),
        { status: 502, headers: { 'Content-Type': 'application/json' } },
      );
    }

    return new Response(JSON.stringify({ ok: true, id: result.id }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch {
    return new Response(
      JSON.stringify({
        ok: false,
        fallbackMailto: true,
        error: 'Network error contacting email service.',
      }),
      { status: 502, headers: { 'Content-Type': 'application/json' } },
    );
  }
};
