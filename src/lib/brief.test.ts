import { describe, expect, it } from 'vitest';
import {
  buildMailtoHref,
  formatQuoteBrief,
  INQUIRY_TYPES,
  isLikelyOutsideDfw,
  isPastDate,
  isRushBooking,
  LIVE_SOUND_TIERS,
  STUDIO_TIERS,
} from './brief';

const FIXED_NOW = new Date('2026-12-10T12:00:00Z');

describe('date & location heuristics', () => {
  it('flags rush bookings strictly within 72 hours in the future', () => {
    expect(isRushBooking('2026-12-12', FIXED_NOW)).toBe(true);
    expect(isRushBooking('2026-12-15', FIXED_NOW)).toBe(false);
    expect(isRushBooking('2026-12-08', FIXED_NOW)).toBe(false);
    expect(isRushBooking('', FIXED_NOW)).toBe(false);
    expect(isRushBooking('not-a-date', FIXED_NOW)).toBe(false);
  });

  it('detects past dates safely without throwing on malformed strings', () => {
    expect(isPastDate('2026-12-01', FIXED_NOW)).toBe(true);
    expect(isPastDate('2026-12-20', FIXED_NOW)).toBe(false);
    expect(isPastDate('', FIXED_NOW)).toBe(false);
    expect(isPastDate('TBD next spring', FIXED_NOW)).toBe(false);
  });

  it('recognizes Dallas-Fort Worth metroplex cities and flags outside locations', () => {
    expect(isLikelyOutsideDfw('Legacy Hall, Plano, TX')).toBe(false);
    expect(isLikelyOutsideDfw('Deep Ellum, Dallas')).toBe(false);
    expect(isLikelyOutsideDfw('Fort Worth, TX')).toBe(false);
    expect(isLikelyOutsideDfw('Denton')).toBe(false);
    expect(isLikelyOutsideDfw('DFW')).toBe(false);
    expect(isLikelyOutsideDfw('')).toBe(false);
    expect(isLikelyOutsideDfw('Austin, TX')).toBe(true);
    expect(isLikelyOutsideDfw('Nashville, TN')).toBe(true);
  });
});

describe('formatQuoteBrief', () => {
  it('handles an empty early-stage inquiry gracefully with no undefined fields', () => {
    const result = formatQuoteBrief({}, FIXED_NOW);
    expect(result.inquiryType).toBe(INQUIRY_TYPES[0]);
    expect(result.startingRateLabel).toBe('Starting at $1,250');
    expect(result.advisories).toEqual([]);
    expect(result.text).toContain('Inquiry Type: Live Sound / Event Production');
    expect(result.text).toContain('Scope: Full-cycle event support (Starting at $1,250)');
    expect(result.text).toContain('Date / Timeframe: Early-stage / TBD');
    expect(result.text).not.toContain('undefined');
    expect(result.text).not.toContain('NaN');
  });

  it('includes rush and travel advisories for urgent out-of-DFW live production inquiries', () => {
    const result = formatQuoteBrief(
      {
        name: 'Jordan Lee',
        email: 'jordan@venue.org',
        inquiryType: 'Live Sound / Event Production',
        tierId: 'event-day-full',
        organization: 'Mohawk Austin',
        eventDate: '2026-12-12',
        location: 'Austin, TX',
        eventType: 'Concert',
        expectedScale: '250–1,000',
        budgetRange: '$1,000–$1,500',
        notes: 'Need FOH + advancing for 3-band showcase.',
      },
      FIXED_NOW,
    );

    expect(result.startingRateLabel).toBe('Starting at $750');
    expect(result.advisories.some((a) => a.code === 'rush')).toBe(true);
    expect(result.advisories.some((a) => a.code === 'travel')).toBe(true);
    expect(result.text).toContain('Name: Jordan Lee');
    expect(result.text).toContain('Organization / Venue: Mohawk Austin');
    expect(result.text).toContain('Location: Austin, TX');
    expect(result.text).toContain('Need FOH + advancing for 3-band showcase.');
  });

  it('switches tier lookup cleanly for Studio Production / Mixing inquiries', () => {
    const result = formatQuoteBrief(
      {
        inquiryType: 'Studio Production / Mixing',
        tierId: 'studio-full-mix',
        notes: '4-track indie/electronic EP stems ready in REAPER.',
      },
      FIXED_NOW,
    );

    expect(result.startingRateLabel).toBe('Starting at $400 per song');
    expect(result.text).toContain('Inquiry Type: Studio Production / Mixing');
    expect(result.text).toContain('Full mix (Starting at $400 per song)');
    expect(STUDIO_TIERS.length).toBeGreaterThanOrEqual(5);
    expect(LIVE_SOUND_TIERS.length).toBe(5);
  });

  it('builds a properly encoded mailto href with subject and body', () => {
    const brief = formatQuoteBrief({
      inquiryType: 'Audio Technology / Software',
      organization: 'Synth Labs',
      notes: 'Workflow review ahead of v2 beta.',
    });
    const href = buildMailtoHref('chadweiske@gmail.com', brief);
    expect(href.startsWith('mailto:chadweiske@gmail.com?subject=')).toBe(true);
    expect(href).toContain('body=');
    expect(decodeURIComponent(href)).toContain('Audio Technology / Software');
    expect(decodeURIComponent(href)).toContain('Synth Labs');
  });
});
