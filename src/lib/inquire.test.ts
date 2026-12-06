import { describe, expect, it } from 'vitest';
import {
  buildInquiryEmail,
  sendViaResend,
  validateInquiryPayload,
} from './inquire';

describe('validateInquiryPayload', () => {
  it('rejects missing or invalid reply email', () => {
    const res1 = validateInquiryPayload({ name: 'Alex', email: '' });
    expect(res1.ok).toBe(false);

    const res2 = validateInquiryPayload({ name: 'Alex', email: 'not-an-email' });
    expect(res2.ok).toBe(false);
  });

  it('silently flags honeypot bot submissions', () => {
    const res = validateInquiryPayload({
      name: 'Bot',
      email: 'bot@spam.example',
      honeypot: 'http://spam-link.example',
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.isSpam).toBe(true);
    }
  });

  it('accepts a valid production inquiry and normalizes fields', () => {
    const res = validateInquiryPayload({
      name: '  Jordan Lee ',
      email: 'Jordan@Venue.org ',
      inquiryType: 'Live Sound / Event Production',
      tierId: 'event-day-full',
      organization: 'Mohawk Austin',
      eventDate: '2026-12-20',
      location: 'Austin, TX',
      notes: '3-band bill, need FOH + advancing.',
    });

    expect(res.ok).toBe(true);
    if (res.ok && !res.isSpam) {
      expect(res.data.email).toBe('Jordan@Venue.org');
      expect(res.data.name).toBe('Jordan Lee');
    } else {
      throw new Error('Expected valid non-spam payload');
    }
  });
});

describe('buildInquiryEmail', () => {
  it('generates subject, escaped HTML body, plain-text body, and replyTo', () => {
    const mail = buildInquiryEmail({
      name: 'Jordan <Script>',
      email: 'jordan@venue.org',
      inquiryType: 'Live Sound / Event Production',
      tierId: 'full-cycle',
      organization: 'Legacy Hall',
      location: 'Plano, TX',
      notes: 'Checking availability for spring series.',
    });

    expect(mail.replyTo).toBe('jordan@venue.org');
    expect(mail.subject).toContain('Live Sound / Event Production');
    expect(mail.subject).toContain('Legacy Hall');
    expect(mail.html).toContain('Jordan &lt;Script&gt;');
    expect(mail.html).not.toContain('<Script>');
    expect(mail.text).toContain('Checking availability for spring series.');
  });
});

describe('sendViaResend', () => {
  it('posts properly formatted payload to Resend REST API', async () => {
    let capturedUrl = '';
    let capturedAuth = '';
    let capturedBody: Record<string, unknown> = {};

    const mockFetch: typeof fetch = async (input, init) => {
      capturedUrl = String(input);
      const headers = init?.headers as Record<string, string>;
      capturedAuth = headers?.Authorization || '';
      capturedBody = JSON.parse(String(init?.body || '{}'));
      return new Response(JSON.stringify({ id: 'email_123' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    };

    const result = await sendViaResend(
      {
        apiKey: 're_test_key',
        from: 'Chad Weiske Website <booking@chadweiske.com>',
        to: 'chadweiske@gmail.com',
        replyTo: 'client@example.com',
        subject: '[Inquiry] Test',
        text: 'Hello',
        html: '<p>Hello</p>',
      },
      mockFetch,
    );

    expect(result.ok).toBe(true);
    expect(result.id).toBe('email_123');
    expect(capturedUrl).toBe('https://api.resend.com/emails');
    expect(capturedAuth).toBe('Bearer re_test_key');
    expect(capturedBody.reply_to).toBe('client@example.com');
    expect(capturedBody.to).toEqual(['chadweiske@gmail.com']);
  });
});
