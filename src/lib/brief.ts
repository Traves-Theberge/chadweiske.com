export const INQUIRY_TYPES = [
  'Live Sound / Event Production',
  'Studio Production / Mixing',
  'Audio Technology / Software',
  'Contract or Employment Opportunity',
  'Artist Booking / Performance',
  'Press / Media',
  'Collaboration',
  'Other',
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

export interface RateTierOption {
  id: string;
  label: string;
  rateLabel: string;
  startingRateDisplay: string;
}

export const LIVE_SOUND_TIERS: readonly RateTierOption[] = [
  {
    id: 'pre-production',
    label: 'Pre-production / advance support',
    rateLabel: '$500',
    startingRateDisplay: 'Starting at $500',
  },
  {
    id: 'event-day-half',
    label: 'Event day — half day, up to 6 hours',
    rateLabel: '$450',
    startingRateDisplay: 'Starting at $450',
  },
  {
    id: 'event-day-full',
    label: 'Event day — full day, up to 10 hours',
    rateLabel: '$750',
    startingRateDisplay: 'Starting at $750',
  },
  {
    id: 'full-cycle',
    label: 'Full-cycle event support',
    rateLabel: '$1,250',
    startingRateDisplay: 'Starting at $1,250',
  },
  {
    id: 'custom',
    label: 'Multi-day, touring, or complex productions',
    rateLabel: 'Custom quote',
    startingRateDisplay: 'Custom quote',
  },
] as const;

export const STUDIO_TIERS: readonly RateTierOption[] = [
  {
    id: 'studio-session',
    label: 'Studio session (2-hour minimum)',
    rateLabel: '$85/hour',
    startingRateDisplay: '$85/hour · 2-hour minimum',
  },
  {
    id: 'studio-day',
    label: 'Studio / production day (up to 8 hours)',
    rateLabel: '$575/day',
    startingRateDisplay: '$575/day · up to 8 hours',
  },
  {
    id: 'studio-hardware-day',
    label: 'Hardware production day',
    rateLabel: '$700/day',
    startingRateDisplay: '$700/day',
  },
  {
    id: 'studio-sound-design',
    label: 'Sound-design intensive',
    rateLabel: '$850/day',
    startingRateDisplay: '$850/day',
  },
  {
    id: 'studio-reamp',
    label: 'Re-amp / tone capture',
    rateLabel: 'Starting at $125',
    startingRateDisplay: 'Starting at $125',
  },
  {
    id: 'studio-overdubs',
    label: 'Synth overdubs / texture passes',
    rateLabel: '$150–$300 per song',
    startingRateDisplay: '$150–$300 per song',
  },
  {
    id: 'studio-stem-mix',
    label: 'Mix finishing / stem mix',
    rateLabel: 'Starting at $250 per song',
    startingRateDisplay: 'Starting at $250 per song',
  },
  {
    id: 'studio-full-mix',
    label: 'Full mix',
    rateLabel: 'Starting at $400 per song',
    startingRateDisplay: 'Starting at $400 per song',
  },
  {
    id: 'studio-mastering',
    label: 'Mastering / release preparation',
    rateLabel: '$75–$150 per song',
    startingRateDisplay: '$75–$150 per song',
  },
  {
    id: 'studio-consult',
    label: 'Mix / arrangement consult',
    rateLabel: '$100/hour',
    startingRateDisplay: '$100/hour',
  },
  {
    id: 'studio-custom',
    label: 'Custom project quote',
    rateLabel: 'By scope',
    startingRateDisplay: 'Quoted by scope',
  },
] as const;

export interface QuoteBriefInput {
  name?: string;
  email?: string;
  inquiryType?: InquiryType;
  tierId?: string;
  organization?: string;
  eventDate?: string;
  location?: string;
  eventType?: string;
  expectedScale?: string;
  budgetRange?: string;
  notes?: string;
}

export interface BriefAdvisory {
  code: 'rush' | 'past-date' | 'travel';
  message: string;
}

export interface FormattedQuoteBrief {
  inquiryType: InquiryType;
  selectedTier: RateTierOption | null;
  startingRateLabel: string;
  advisories: BriefAdvisory[];
  subject: string;
  text: string;
}

const DFW_KEYWORDS = [
  'dfw',
  'dallas',
  'fort worth',
  'ft worth',
  'ft. worth',
  'plano',
  'frisco',
  'mckinney',
  'allen',
  'richardson',
  'garland',
  'irving',
  'arlington',
  'denton',
  'lewisville',
  'carrollton',
  'addison',
  'grapevine',
  'southlake',
  'colleyville',
  'coppell',
  'flower mound',
  'grand prairie',
  'mesquite',
  'rowlett',
  'rockwall',
  'mansfield',
  'keller',
  'euless',
  'bedford',
  'hurst',
  'the colony',
  'little elm',
  'prosper',
  'celina',
  'legacy hall',
  'north texas',
  'deep ellum',
  'bishop arts',
  'las colinas',
  'remote',
];

function parseIsoDateOnly(dateIso: string): Date | null {
  const trimmed = dateIso.trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return null;
  }
  const [y, m, d] = trimmed.split('-').map(Number);
  const parsed = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.getUTCFullYear() !== y ||
    parsed.getUTCMonth() !== m - 1 ||
    parsed.getUTCDate() !== d
  ) {
    return null;
  }
  return parsed;
}

export function isPastDate(dateIso: string, now: Date = new Date()): boolean {
  const parsed = parseIsoDateOnly(dateIso);
  if (!parsed) return false;
  const todayUtc = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate(),
    0,
    0,
    0,
  );
  return parsed.getTime() < todayUtc;
}

export function isRushBooking(dateIso: string, now: Date = new Date()): boolean {
  const parsed = parseIsoDateOnly(dateIso);
  if (!parsed) return false;
  const diffMs = parsed.getTime() - now.getTime();
  const seventyTwoHoursMs = 72 * 60 * 60 * 1000;
  return diffMs >= 0 && diffMs <= seventyTwoHoursMs;
}

export function isLikelyOutsideDfw(location: string): boolean {
  const cleaned = location.trim().toLowerCase();
  if (!cleaned) return false;
  return !DFW_KEYWORDS.some((kw) => cleaned.includes(kw));
}

function resolveTier(
  inquiryType: InquiryType,
  tierId?: string,
): RateTierOption | null {
  if (inquiryType === 'Live Sound / Event Production') {
    return (
      LIVE_SOUND_TIERS.find((t) => t.id === tierId) ||
      LIVE_SOUND_TIERS.find((t) => t.id === 'full-cycle') ||
      LIVE_SOUND_TIERS[0]
    );
  }
  if (inquiryType === 'Studio Production / Mixing') {
    return (
      STUDIO_TIERS.find((t) => t.id === tierId) ||
      STUDIO_TIERS.find((t) => t.id === 'studio-day') ||
      STUDIO_TIERS[0]
    );
  }
  return null;
}

export function formatQuoteBrief(
  input: QuoteBriefInput,
  now: Date = new Date(),
): FormattedQuoteBrief {
  const inquiryType: InquiryType =
    input.inquiryType && INQUIRY_TYPES.includes(input.inquiryType)
      ? input.inquiryType
      : INQUIRY_TYPES[0];

  const selectedTier = resolveTier(inquiryType, input.tierId);
  const startingRateLabel = selectedTier
    ? selectedTier.startingRateDisplay
    : 'Custom / scoped to project';

  const advisories: BriefAdvisory[] = [];
  const rawDate = (input.eventDate || '').trim();
  const rawLocation = (input.location || '').trim();

  if (rawDate && isPastDate(rawDate, now)) {
    advisories.push({
      code: 'past-date',
      message: 'Selected date appears to be in the past — double-check before sending.',
    });
  } else if (
    rawDate &&
    inquiryType === 'Live Sound / Event Production' &&
    isRushBooking(rawDate, now)
  ) {
    advisories.push({
      code: 'rush',
      message: 'Under 72 hours notice — rush booking billing may apply.',
    });
  }

  if (
    rawLocation &&
    inquiryType !== 'Studio Production / Mixing' &&
    inquiryType !== 'Audio Technology / Software' &&
    isLikelyOutsideDfw(rawLocation)
  ) {
    advisories.push({
      code: 'travel',
      message: 'Outside Dallas–Fort Worth — travel, lodging, and per diem may apply.',
    });
  }

  const lines: string[] = [
    `PRODUCTION / PROJECT INQUIRY — CHAD WEISKE`,
    `------------------------------------`,
    `Inquiry Type: ${inquiryType}`,
  ];

  if (selectedTier) {
    lines.push(
      `Scope: ${selectedTier.label} (${selectedTier.startingRateDisplay})`,
    );
  }

  if (input.name?.trim()) lines.push(`Name: ${input.name.trim()}`);
  if (input.email?.trim()) lines.push(`Reply Email: ${input.email.trim()}`);
  if (input.organization?.trim()) {
    lines.push(`Organization / Venue: ${input.organization.trim()}`);
  }

  lines.push(`Date / Timeframe: ${rawDate || 'Early-stage / TBD'}`);
  lines.push(`Location: ${rawLocation || 'Dallas–Fort Worth / TBD'}`);

  if (input.eventType?.trim()) {
    lines.push(`Format / Event Type: ${input.eventType.trim()}`);
  }
  if (input.expectedScale?.trim()) {
    lines.push(`Expected Scale: ${input.expectedScale.trim()}`);
  }
  if (input.budgetRange?.trim()) {
    lines.push(`Budget Range: ${input.budgetRange.trim()}`);
  }

  if (advisories.length > 0) {
    lines.push('');
    lines.push('Notes flagged automatically:');
    for (const adv of advisories) {
      lines.push(`- ${adv.message}`);
    }
  }

  lines.push('');
  lines.push('Project Outline / Details:');
  lines.push(
    input.notes?.trim() ||
      'Early-stage inquiry — happy to share more context on a quick advance call.',
  );

  const orgSuffix = input.organization?.trim()
    ? ` — ${input.organization.trim()}`
    : '';
  const dateSuffix = rawDate ? ` (${rawDate})` : '';
  const subject = `[Inquiry] ${inquiryType}${orgSuffix}${dateSuffix}`;

  return {
    inquiryType,
    selectedTier,
    startingRateLabel,
    advisories,
    subject,
    text: lines.join('\n'),
  };
}

export function buildMailtoHref(
  email: string,
  brief: FormattedQuoteBrief,
): string {
  const cleanEmail = email.trim();
  const subject = encodeURIComponent(brief.subject);
  const body = encodeURIComponent(brief.text);
  return `mailto:${cleanEmail}?subject=${subject}&body=${body}`;
}
