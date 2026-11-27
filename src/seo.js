import { findProperty, money, properties } from './data/properties';
import { SITE_CONFIG } from './data/siteData';

export const SITE_ORIGIN = 'https://www.shubhamsaini.ca';
const siteId = `${SITE_ORIGIN}/#website`;
const personId = `${SITE_ORIGIN}/#shubham-saini`;
const portrait = `${SITE_ORIGIN}/assets/portrait-2027.jpg`;
const shareImage = `${SITE_ORIGIN}/assets/world/scene-01-poster.jpg`;

const pages = {
  '/': {
    title: 'Ottawa Real Estate Agent | Shubham Saini',
    description: 'Work with Shubham Saini, an Ottawa real estate agent with eXp Realty, Brokerage. Browse homes for sale and rent, book a viewing, or ask for a home evaluation.',
  },
  '/about': {
    title: 'About Shubham Saini | Ottawa Real Estate Agent',
    description: 'Meet Shubham Saini, a licensed real estate salesperson with eXp Realty, Brokerage and Team Vishal, serving Ottawa and eastern Ontario.',
    image: portrait,
  },
  '/book': {
    title: 'Book a Private Viewing | Shubham Saini',
    description: 'Request a private viewing of an Ottawa property with Shubham Saini, real estate salesperson with eXp Realty, Brokerage.',
    noindex: true,
  },
  '/buying': {
    title: 'Buying a Home in Ottawa | Shubham Saini',
    description: 'Get help buying a home in Ottawa, from setting your budget and shortlisting properties to making an offer and closing.',
  },
  '/contact': {
    title: 'Contact Shubham Saini | Ottawa Real Estate',
    description: 'Contact Ottawa real estate agent Shubham Saini at eXp Realty, Brokerage for help buying, selling, renting, or booking a viewing.',
  },
  '/listings': {
    title: 'Ottawa Homes for Sale and Rent | Shubham Saini',
    description: 'Explore Ottawa homes for sale under $1 million and homes for rent. Filter Team Vishal listings by price, number of bedrooms, or MLS® number.',
  },
  '/selling': {
    title: 'Selling a Home in Ottawa | Shubham Saini',
    description: 'Plan your Ottawa home sale with Shubham Saini. Get a home evaluation and guidance on pricing, staging, marketing, and negotiations.',
  },
};

const website = {
  '@type': 'WebSite',
  '@id': siteId,
  name: 'Shubham Saini',
  url: `${SITE_ORIGIN}/`,
  inLanguage: 'en-CA',
  publisher: { '@id': personId },
};

const agent = {
  '@type': 'Person',
  '@id': personId,
  name: SITE_CONFIG.name,
  jobTitle: 'Real Estate Salesperson',
  description: pages['/about'].description,
  url: `${SITE_ORIGIN}/about`,
  image: portrait,
  telephone: SITE_CONFIG.phone.replace(/[^0-9+]/g, ''),
  email: SITE_CONFIG.email,
  worksFor: {
    '@type': 'Organization',
    name: 'eXp Realty, Brokerage',
  },
  sameAs: [SITE_CONFIG.facebook, SITE_CONFIG.instagram, SITE_CONFIG.rateMyAgent],
};

const profile = {
  '@type': 'ProfilePage',
  '@id': `${SITE_ORIGIN}/about#profile`,
  url: `${SITE_ORIGIN}/about`,
  isPartOf: { '@id': siteId },
  mainEntity: { '@id': personId },
};

const propertyPaths = properties.map(({ slug }) => `/property/${slug}`);
export const buildPaths = [...Object.keys(pages), ...propertyPaths, '/404'];
export const sitemapPaths = [
  ...Object.entries(pages).filter(([, page]) => !page.noindex).map(([path]) => path),
  ...propertyPaths,
];

export function resolvePage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(pages, path) ? pages[path] : null;

  if (page) {
    const graph = path === '/' ? [website, agent] : path === '/about' ? [website, agent, profile] : null;
    return {
      path,
      ...page,
      canonical: SITE_ORIGIN + path,
      image: page.image ?? shareImage,
      structuredData: graph && { '@context': 'https://schema.org', '@graph': graph },
    };
  }

  const slug = /^\/(?:property|listings)\/([^/]+)$/.exec(path)?.[1];
  const property = slug && findProperty(slug);
  if (property) {
    const propertyPath = `/property/${property.slug}`;
    const listing = property.status.toLowerCase();
    return {
      path: propertyPath,
      property,
      title: `${property.address}, Ottawa | Shubham Saini`,
      description: `${property.address} is ${listing} in Ottawa, Ontario, with an asking price of ${money(property)} CAD. See property details and the original listing. MLS® ${property.mls}.`,
      canonical: SITE_ORIGIN + propertyPath,
      image: property.photo ? new URL(property.photo, SITE_ORIGIN).href : shareImage,
    };
  }

  return {
    path: '/404',
    title: 'Page Unavailable | Shubham Saini',
    description: 'Explore residential listings in Ottawa with Shubham Saini.',
    noindex: true,
  };
}
