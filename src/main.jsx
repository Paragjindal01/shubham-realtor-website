import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { resolvePage } from './seo'

const root = document.getElementById('root')
const page = resolvePage(window.location.pathname)
const hasBookingProperty = page.path === '/book' &&
  new URLSearchParams(window.location.search).has('property')
const app = (
  <StrictMode>
    <App page={page} />
  </StrictMode>
)

if (root.dataset.prerenderedPath === page.path && !hasBookingProperty) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
