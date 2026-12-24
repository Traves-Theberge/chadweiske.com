import { describe, expect, it } from 'vitest';
import {
  buildJsonLdGraph,
  resolvePageSeo,
  type PageSeoInput,
  type SiteSeoConfig,
} from './seo';

const sampleSite: SiteSeoConfig = {
  brandName: 'Chad Weiske',
  handle: '@chadweiske',
  tagline: 'audio technology / live production / practical workflow automation',
  email: 'chadweiske@gmail.com',
  location: 'Dallas–Fort Worth, TX',
  siteUrl: 'https://chadweiske.com/',
  defaultOgImage: '/images/foh-console-hero.jpg',
  avatar: '/images/chad-avatar.jpg',
  sameAs: [
    'https://linktr.ee/chadweiske',
    'https://instagram.com/chadweiske',
    'https://www.youtube.com/channel/UCjstOrYA3OYT4rHNTboiVLA',
    'https://open.spotify.com/artist/54ATG48wbNiYHXNou0PtwF',
    'https://chadweiske.bandcamp.com/',
  ],
};

describe('resolvePageSeo', () => {
  it('normalizes canonical URLs without double slashes and resolves relative OG images', () => {
    const page: PageSeoInput = {
      title: 'Studio Production + Mixing',
      description: 'Hardware-led production, sound design, and mix finishing in North Texas.',
      canonicalPath: '/studio/',
      ogImage: '/images/venue-stage-rig.jpg',
      keywords: ['studio production', 'mixing', 'REAPER'],
    };

    const resolved = resolvePageSeo(sampleSite, page);
    expect(resolved.fullTitle).toBe('Studio Production + Mixing | Chad Weiske');
    expect(resolved.canonicalUrl).toBe('https://chadweiske.com/studio');
    expect(resolved.ogImageUrl).toBe('https://chadweiske.com/images/venue-stage-rig.jpg');
    expect(resolved.robots).toBe('index,follow');
    expect(resolved.keywordsContent).toBe('studio production, mixing, REAPER');
  });

  it('avoids duplicating brand name when title already contains it', () => {
    const resolved = resolvePageSeo(sampleSite, {
      title: 'Chad Weiske — Live Sound + Event Production',
      description: 'Production management and live audio engineering in DFW.',
      canonicalPath: '/',
    });

    expect(resolved.fullTitle).toBe('Chad Weiske — Live Sound + Event Production');
    expect(resolved.canonicalUrl).toBe('https://chadweiske.com/');
    expect(resolved.ogImageUrl).toBe('https://chadweiske.com/images/foh-console-hero.jpg');
  });

  it('respects noindex and preserves absolute external OG image URLs', () => {
    const resolved = resolvePageSeo(sampleSite, {
      title: 'Links Hub',
      description: 'All verified links.',
      canonicalPath: 'links',
      ogImage: 'https://cdn.example.com/custom-og.jpg',
      noindex: true,
    });

    expect(resolved.canonicalUrl).toBe('https://chadweiske.com/links');
    expect(resolved.ogImageUrl).toBe('https://cdn.example.com/custom-og.jpg');
    expect(resolved.robots).toBe('noindex,nofollow');
  });
});

describe('buildJsonLdGraph', () => {
  it('builds Person, ProfessionalService, WebPage, and BreadcrumbList nodes', () => {
    const graph = buildJsonLdGraph(sampleSite, {
      title: 'Chad Weiske — Live Sound + Event Production',
      description: 'Production management and live audio engineering in DFW.',
      canonicalUrl: 'https://chadweiske.com/',
      breadcrumbs: [{ name: 'Home', url: 'https://chadweiske.com/' }],
      services: [
        { name: 'Production Management', description: 'End-to-end live event coordination.' },
        { name: 'Live Audio Engineering', description: 'FOH, monitor-world, and stage-audio.' },
      ],
    });

    expect(graph['@context']).toBe('https://schema.org');
    const types = graph['@graph'].map((node) => node['@type']);
    expect(types).toContain('Person');
    expect(types).toContain('ProfessionalService');
    expect(types).toContain('WebPage');
    expect(types).toContain('BreadcrumbList');

    const person = graph['@graph'].find((n) => n['@type'] === 'Person');
    expect(person?.email).toBe('mailto:chadweiske@gmail.com');
    expect(person?.sameAs).toEqual(sampleSite.sameAs);
  });

  it('includes MusicGroup and album catalog when musicReleases are provided', () => {
    const graph = buildJsonLdGraph(sampleSite, {
      title: 'EPK | Chad Weiske',
      description: 'Live electronic performer and hardware synthesist.',
      canonicalUrl: 'https://chadweiske.com/epk',
      breadcrumbs: [
        { name: 'Home', url: 'https://chadweiske.com/' },
        { name: 'EPK', url: 'https://chadweiske.com/epk' },
      ],
      musicReleases: [
        { title: 'New Language With Extra Emotions', format: 'LP', year: '2018' },
        { title: 'The Calm Winter Sea', format: 'EP', year: '2023' },
      ],
    });

    const musicGroup = graph['@graph'].find((n) => n['@type'] === 'MusicGroup');
    expect(musicGroup).toBeDefined();
    expect(Array.isArray(musicGroup?.album)).toBe(true);
    expect((musicGroup?.album as unknown[]).length).toBe(2);
  });
});
