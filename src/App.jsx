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

const pages = {
  '/about': AboutPage,
  '/book': BookPage,
  '/buying': BuyingPage,
  '/contact': ContactPage,
  '/listings': ListingsPage,
  '/selling': SellingPage,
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

export default function App({ page }) {
  const { path, property, title } = page;
  const Component = pages[path] ?? MissingPage;

  useEffect(() => {
    document.title = title;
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
      {property ? <PropertyPage slug={property.slug} /> : <Component />}
    </div>
  );
}
