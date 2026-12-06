export interface SiteSeoConfig {
  brandName: string;
  handle: string;
  tagline: string;
  email: string;
  location: string;
  siteUrl: string;
  defaultOgImage: string;
  avatar: string;
  sameAs: string[];
}

export interface PageSeoInput {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  ogType?: 'website' | 'profile' | 'article';
  keywords?: string[];
  noindex?: boolean;
}

export interface ResolvedPageSeo {
  fullTitle: string;
  description: string;
  canonicalUrl: string;
  ogImageUrl: string;
  ogType: 'website' | 'profile' | 'article';
  robots: 'index,follow' | 'noindex,nofollow';
  keywordsContent: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface ServiceSchemaItem {
  name: string;
  description: string;
}

export interface MusicReleaseSchemaItem {
  title: string;
  format: string;
  year: string;
}

export interface JsonLdPageContext {
  title: string;
  description: string;
  canonicalUrl: string;
  breadcrumbs: BreadcrumbItem[];
  services?: ServiceSchemaItem[];
  musicReleases?: MusicReleaseSchemaItem[];
}

function normalizeBaseUrl(url: string): string {
  return url.replace(/\/+$/, '');
}

function resolveUrl(baseUrl: string, pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const cleanBase = normalizeBaseUrl(baseUrl);
  const trimmed = pathOrUrl.trim();
  if (!trimmed || trimmed === '/') {
    return `${cleanBase}/`;
  }
  const cleanPath = trimmed.replace(/^\/+/, '').replace(/\/+$/, '');
  return `${cleanBase}/${cleanPath}`;
}

export function resolvePageSeo(
  site: SiteSeoConfig,
  page: PageSeoInput,
): ResolvedPageSeo {
  const normalizedTitle = page.title.trim();
  const hasBrand = normalizedTitle
    .toLowerCase()
    .includes(site.brandName.toLowerCase());
  const fullTitle = hasBrand
    ? normalizedTitle
    : `${normalizedTitle} | ${site.brandName}`;

  const canonicalUrl = resolveUrl(site.siteUrl, page.canonicalPath);
  const ogImageUrl = resolveUrl(
    site.siteUrl,
    page.ogImage || site.defaultOgImage,
  );

  return {
    fullTitle,
    description: page.description.trim(),
    canonicalUrl,
    ogImageUrl,
    ogType: page.ogType || 'website',
    robots: page.noindex ? 'noindex,nofollow' : 'index,follow',
    keywordsContent: (page.keywords || []).filter(Boolean).join(', '),
  };
}

export function buildJsonLdGraph(
  site: SiteSeoConfig,
  context: JsonLdPageContext,
): { '@context': 'https://schema.org'; '@graph': Record<string, unknown>[] } {
  const baseUrl = normalizeBaseUrl(site.siteUrl);
  const personId = `${baseUrl}/#person`;
  const serviceId = `${baseUrl}/#service`;

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.brandName,
      alternateName: site.handle,
      description: site.tagline,
      url: `${baseUrl}/`,
      email: `mailto:${site.email}`,
      image: resolveUrl(baseUrl, site.avatar),
      jobTitle: 'Production Manager, Live Audio Engineer & Audio Technology Specialist',
      homeLocation: {
        '@type': 'Place',
        name: site.location,
      },
      sameAs: site.sameAs,
    },
    {
      '@type': 'ProfessionalService',
      '@id': serviceId,
      name: `${site.brandName} — Live Sound + Event Production`,
      description: site.tagline,
      url: `${baseUrl}/`,
      email: `mailto:${site.email}`,
      areaServed: [
        { '@type': 'Place', name: 'Dallas–Fort Worth, Texas' },
        { '@type': 'Country', name: 'United States' },
      ],
      founder: { '@id': personId },
      ...(context.services && context.services.length > 0
        ? {
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Production & Audio Services',
              itemListElement: context.services.map((svc) => ({
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: svc.name,
                  description: svc.description,
                },
              })),
            },
          }
        : {}),
    },
    {
      '@type': 'WebPage',
      '@id': `${context.canonicalUrl}#webpage`,
      url: context.canonicalUrl,
      name: context.title,
      description: context.description,
      about: { '@id': personId },
      isPartOf: {
        '@type': 'WebSite',
        '@id': `${baseUrl}/#website`,
        name: site.brandName,
        url: `${baseUrl}/`,
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: context.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    },
  ];

  if (context.musicReleases && context.musicReleases.length > 0) {
    graph.push({
      '@type': 'MusicGroup',
      '@id': `${baseUrl}/#artist`,
      name: site.brandName,
      url: `${baseUrl}/epk`,
      genre: ['Electronic', 'Hardware Synth', 'Ambient', 'Experimental'],
      sameAs: site.sameAs,
      album: context.musicReleases.map((release) => ({
        '@type': 'MusicAlbum',
        name: release.title,
        albumReleaseType: release.format,
        datePublished: release.year,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
