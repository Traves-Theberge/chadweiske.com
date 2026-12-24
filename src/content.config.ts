import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const seoSchema = z.object({
  title: z.string(),
  description: z.string(),
  canonicalPath: z.string(),
  ogImage: z.string().optional(),
  ogType: z.enum(['website', 'profile', 'article']).optional(),
  keywords: z.array(z.string()).optional(),
  noindex: z.boolean().optional(),
});

const siteCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/site' }),
  schema: z.object({
    brandName: z.string(),
    handle: z.string(),
    tagline: z.string(),
    location: z.string(),
    availabilityBadge: z.string(),
    responseExpectation: z.string(),
    email: z.string().email(),
    contactHubUrl: z.string().url(),
    linktreeUrl: z.string().url(),
    siteUrl: z.string().url(),
    avatar: z.string(),
    defaultOgImage: z.string(),
    nav: z.array(
      z.object({
        label: z.string(),
        href: z.string(),
      }),
    ),
    socials: z.array(
      z.object({
        label: z.string(),
        href: z.string().url(),
        handle: z.string().optional(),
      }),
    ),
  }),
});

const homeCollection = defineCollection({
  loader: glob({ pattern: 'home.yaml', base: './src/content/pages' }),
  schema: z.object({
    seo: seoSchema,
    hero: z.object({
      eyebrow: z.string(),
      headline: z.string(),
      subheadline: z.string(),
      promise: z.string(),
      intro: z.string(),
      locationNote: z.string(),
      heroImage: z.string(),
      heroImageAlt: z.string(),
      primaryCta: z.string(),
      secondaryCta: z.string(),
      atAGlance: z.array(
        z.object({
          label: z.string(),
          text: z.string(),
        }),
      ),
    }),
    philosophy: z.object({
      heading: z.string(),
      leadStatement: z.string(),
      paragraphs: z.array(z.string()),
      workingStyleHeading: z.string(),
      workingStyleLead: z.string(),
      workingStyleBody: z.string(),
    }),
    services: z.object({
      heading: z.string(),
      intro: z.string(),
      items: z.array(
        z.object({
          channel: z.string(),
          title: z.string(),
          summary: z.string(),
          includes: z.string(),
          tags: z.array(z.string()),
        }),
      ),
    }),
    supportOptions: z.object({
      heading: z.string(),
      intro: z.string(),
      items: z.array(
        z.object({
          step: z.string(),
          title: z.string(),
          summary: z.string(),
          outcome: z.string(),
          deliverables: z.string(),
          tierId: z.string(),
          featured: z.boolean().optional(),
        }),
      ),
    }),
    credentials: z.object({
      backgroundHeading: z.string(),
      resultsHeading: z.string(),
      venueImage: z.string(),
      venueImageAlt: z.string(),
      venueCaption: z.string(),
      background: z.array(z.string()),
      results: z.array(
        z.object({
          code: z.string(),
          text: z.string(),
        }),
      ),
    }),
    rates: z.object({
      heading: z.string(),
      intro: z.string(),
      tiers: z.array(
        z.object({
          id: z.string(),
          service: z.string(),
          rate: z.string(),
        }),
      ),
      additionalBilling: z.string(),
      finalPricingNote: z.string(),
    }),
    pillars: z.object({
      heading: z.string(),
      intro: z.string(),
      items: z.array(
        z.object({
          code: z.string(),
          title: z.string(),
          subtitle: z.string(),
          description: z.string(),
          href: z.string(),
          cta: z.string(),
        }),
      ),
    }),
    conversation: z.object({
      heading: z.string(),
      lead: z.string(),
      body: z.string(),
    }),
  }),
});

const studioCollection = defineCollection({
  loader: glob({ pattern: 'studio.yaml', base: './src/content/pages' }),
  schema: z.object({
    seo: seoSchema,
    hero: z.object({
      eyebrow: z.string(),
      title: z.string(),
      subtitle: z.string(),
      intro: z.string(),
      secondaryIntro: z.string(),
      locationNote: z.string(),
      resourcesUrl: z.string().url(),
      resourcesLabel: z.string(),
    }),
    capabilities: z.array(
      z.object({
        code: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    ),
    bestFit: z.object({
      lead: z.string(),
      items: z.array(z.string()),
      note: z.string(),
    }),
    remote: z.object({
      intro: z.string(),
      deliverables: z.array(z.string()),
      note: z.string(),
    }),
    rates: z.array(
      z.object({
        id: z.string(),
        service: z.string(),
        rate: z.string(),
      }),
    ),
    ratesFootnote: z.string(),
    approach: z.object({
      summary: z.string(),
      coreTools: z.string(),
      closing: z.string(),
    }),
    gearCategories: z.array(
      z.object({
        title: z.string(),
        note: z.string().optional(),
        items: z.array(z.string()),
      }),
    ),
    bookingTerms: z.array(z.string()),
    startProjectNote: z.string(),
  }),
});

const audioTechCollection = defineCollection({
  loader: glob({ pattern: 'audio-tech.yaml', base: './src/content/pages' }),
  schema: z.object({
    seo: seoSchema,
    hero: z.object({
      eyebrow: z.string(),
      title: z.string(),
      subtitle: z.string(),
      paragraphs: z.array(z.string()),
    }),
    manufacturerEngagement: z.object({
      eyebrow: z.string(),
      title: z.string(),
      lead: z.string(),
      bullets: z.array(z.string()),
    }),
    contributions: z.array(
      z.object({
        code: z.string(),
        title: z.string(),
        description: z.string(),
      }),
    ),
    synclavierCaseStudy: z.object({
      eyebrow: z.string(),
      title: z.string(),
      subtitle: z.string(),
      overview: z.array(z.string()),
      officialProductUrl: z.string().url(),
      scopes: z.array(
        z.object({
          code: z.string(),
          title: z.string(),
          description: z.string(),
        }),
      ),
      workingApproachBullets: z.array(z.string()),
      workingApproachClosing: z.string(),
      demonstrates: z.array(z.string()),
      engagementNote: z.string(),
    }),
    bestFitTeams: z.array(z.string()),
    bestFitProducts: z.array(z.string()),
    whatYouHireFor: z.array(z.string()),
    stages: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      }),
    ),
    workingApproach: z.string(),
  }),
});

const epkCollection = defineCollection({
  loader: glob({ pattern: 'epk.yaml', base: './src/content/pages' }),
  schema: z.object({
    seo: seoSchema,
    hero: z.object({
      eyebrow: z.string(),
      name: z.string(),
      roles: z.string(),
      tagline: z.string(),
      bio: z.array(z.string()),
    }),
    liveFormats: z.array(
      z.object({
        code: z.string(),
        title: z.string(),
        description: z.string(),
        bestFor: z.string(),
        length: z.string(),
      }),
    ),
    bestFit: z.array(z.string()),
    bestFitNote: z.string(),
    streamingLinks: z.array(
      z.object({
        label: z.string(),
        url: z.string().url(),
      }),
    ),
    featuredSingle: z.object({
      title: z.string(),
      label: z.string(),
      url: z.string().url(),
    }),
    selectedCatalog: z.array(
      z.object({
        title: z.string(),
        format: z.string(),
        year: z.string(),
      }),
    ),
    bandcampExtras: z.array(z.string()),
    productionCredits: z.array(z.string()),
    techRider: z.object({
      specs: z.array(
        z.object({
          label: z.string(),
          value: z.string(),
        }),
      ),
      note: z.string(),
    }),
    videos: z.object({
      featuredVideoId: z.string(),
      featuredVideoTitle: z.string(),
      featuredVideoUrl: z.string().url(),
      playlists: z.array(
        z.object({
          title: z.string(),
          description: z.string(),
          url: z.string().url(),
        }),
      ),
    }),
    background: z.array(z.string()),
  }),
});

const linksCollection = defineCollection({
  loader: glob({ pattern: 'hub.yaml', base: './src/content/links' }),
  schema: z.object({
    seo: seoSchema,
    intro: z.string(),
    groups: z.array(
      z.object({
        title: z.string(),
        links: z.array(
          z.object({
            label: z.string(),
            description: z.string().optional(),
            href: z.string(),
            external: z.boolean().optional(),
            badge: z.string().optional(),
          }),
        ),
      }),
    ),
  }),
});

export const collections = {
  site: siteCollection,
  home: homeCollection,
  studio: studioCollection,
  audioTech: audioTechCollection,
  epk: epkCollection,
  links: linksCollection,
};
