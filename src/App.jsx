import { useEffect } from 'react';
import AboutPage from './routes/about';
import BookPage from './routes/book';
import BuyingPage from './routes/buying';
import ContactPage from './routes/contact';
import HomePage from './routes/index';
import ListingsPage from './routes/listings';
import PropertyPage from './routes/property.$slug';
import SellingPage from './routes/selling';
import { MobileBar, PageHero, SiteFooter, SiteHeader } from './components/site-kit';
import { findProperty } from './data/properties';

const pages = {
  '/': { Component: HomePage, title: 'Real Estate in Ottawa' },
  '/about': { Component: AboutPage, title: 'About' },
  '/book': { Component: BookPage, title: 'Book a Private Viewing' },
  '/buying': { Component: BuyingPage, title: 'Buying' },
  '/contact': { Component: ContactPage, title: 'Contact' },
  '/listings': { Component: ListingsPage, title: 'Ottawa Listings' },
  '/selling': { Component: SellingPage, title: 'Selling' },
};

const homeAnchors = {
  properties: 'listings',
  about: 'approach',
  services: 'help',
  reviews: 'track',
  top: 'home',
};

function MissingPage() {
  return (
    <div className="page">
      <SiteHeader />
      <main>
        <PageHero
          eyebrow="Page unavailable"
          title="Find your next home."
          lede="Explore residential listings in Ottawa."
          aside={<a className="btn-ink" href="/listings">Explore properties</a>}
        />
      </main>
      <SiteFooter />
      <MobileBar />
    </div>
  );
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const slug = /^\/(?:property|listings)\/([^/]+)$/.exec(path)?.[1];
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  const property = slug && findProperty(slug);
  const title = property?.address ?? page?.title ?? 'Page unavailable';
  const Component = page?.Component ?? MissingPage;

  useEffect(() => {
    document.title = `Shubham Saini | ${title}`;
    const anchor = window.location.hash.slice(1);
    const target = path === '/' && Object.hasOwn(homeAnchors, anchor) ? homeAnchors[anchor] : anchor;
    if (target) {
      document.getElementById(target)?.scrollIntoView();
    }
  }, [path, title]);

  return path === '/' ? (
    <HomePage />
  ) : (
    <div className="ss-page">
      {slug ? <PropertyPage slug={slug} /> : <Component />}
    </div>
  );
}
