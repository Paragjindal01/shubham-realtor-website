import { createElement, StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { resolvePage } from './seo';

export { buildPaths, SITE_ORIGIN, sitemapPaths } from './seo';

export function prerenderPage(pathname) {
  const page = resolvePage(pathname);
  const content = renderToString(
    createElement(StrictMode, null, createElement(App, { page })),
  );
  return { page, content };
}
