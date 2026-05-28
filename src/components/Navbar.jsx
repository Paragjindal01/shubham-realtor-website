import { useState, useEffect } from 'react';
import { FaWhatsapp, FaFacebookF, FaInstagram, FaEnvelope, FaPhone } from 'react-icons/fa';
import { SITE_CONFIG, NAV_LINKS } from '../data/siteData';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Track active section
      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-navy-950/95 backdrop-blur-xl shadow-nav border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-18">

            {/* ── Logo ── */}
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
              className="flex flex-col group flex-shrink-0"
            >
              <span className="font-serif text-lg sm:text-xl font-bold gold-shimmer tracking-wide leading-tight">
                Shubham Saini
              </span>
              <span className="text-[10px] text-white/45 font-medium tracking-widest uppercase hidden sm:block">
                Realtor · Partner
              </span>
            </a>

            {/* ── Desktop Nav Links (centered) ── */}
            <div className="hidden lg:flex items-center gap-6 xl:gap-8 absolute left-1/2 -translate-x-1/2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`nav-link text-sm ${
                    activeSection === link.href.replace('#', '')
                      ? 'text-gold-400'
                      : ''
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* ── Desktop Right: Social icons + Call button ── */}
            <div className="hidden lg:flex items-center gap-2 xl:gap-3 flex-shrink-0">
              {/* WhatsApp icon */}
              <a
                href={SITE_CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-green-500/20 border border-white/8 hover:border-green-500/40 flex items-center justify-center text-white/50 hover:text-green-400 transition-all duration-200"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              {/* Facebook icon */}
              <a
                href={SITE_CONFIG.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-blue-600/20 border border-white/8 hover:border-blue-500/40 flex items-center justify-center text-white/50 hover:text-blue-400 transition-all duration-200"
              >
                <FaFacebookF className="w-3.5 h-3.5" />
              </a>
              {/* Instagram icon */}
              <a
                href={SITE_CONFIG.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white/5 hover:bg-pink-500/20 border border-white/8 hover:border-pink-500/40 flex items-center justify-center text-white/50 hover:text-pink-400 transition-all duration-200"
              >
                <FaInstagram className="w-4 h-4" />
              </a>

              <div className="w-px h-5 bg-white/10 mx-1" />

              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="btn-gold flex items-center gap-2 text-sm py-2 px-4"
              >
                <FaPhone className="w-3.5 h-3.5" />
                Call Now
              </a>
            </div>

            {/* ── Mobile: Social + Hamburger ── */}
            <div className="lg:hidden flex items-center gap-2">
              {/* WhatsApp on mobile header */}
              <a
                href={SITE_CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-8 h-8 rounded-full bg-green-500/15 border border-green-500/30 flex items-center justify-center text-green-400"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>

              {/* Hamburger */}
              <button
                id="mobile-menu-toggle"
                className="flex flex-col justify-center gap-1.5 p-2 rounded-lg hover:bg-white/5 transition-colors w-10 h-10"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle navigation menu"
              >
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Drawer ── */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-navy-950/80 backdrop-blur-sm"
          onClick={() => setIsMenuOpen(false)}
        />
        {/* Drawer */}
        <div
          className={`absolute top-0 right-0 h-full w-72 max-w-[85vw] bg-navy-900 border-l border-white/10 transition-transform duration-300 ${
            isMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full p-6 pt-20 overflow-y-auto">
            <div className="mb-4 pb-4 border-b border-white/10">
              <p className="font-serif text-lg font-bold gold-text">Shubham Saini</p>
              <p className="text-xs text-white/40 tracking-widest uppercase mt-0.5">Realtor · Partner</p>
            </div>

            {/* Nav links */}
            <nav className="flex flex-col gap-1 mt-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`px-4 py-3 rounded-lg font-medium text-sm transition-all duration-200 ${
                    activeSection === link.href.replace('#', '')
                      ? 'bg-gold-500/10 text-gold-400 border-l-2 border-gold-400'
                      : 'text-white/70 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* CTA buttons */}
            <div className="mt-6 flex flex-col gap-3">
              <a href={`tel:${SITE_CONFIG.phone}`} className="btn-gold text-center text-sm flex items-center justify-center gap-2">
                <FaPhone className="w-3.5 h-3.5" /> Call Now
              </a>
              <a href={`mailto:${SITE_CONFIG.email}`} className="btn-outline text-center text-sm flex items-center justify-center gap-2">
                <FaEnvelope className="w-3.5 h-3.5" /> Email Me
              </a>
              <a
                href={SITE_CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm font-semibold hover:bg-green-500/20 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" /> WhatsApp
              </a>
            </div>

            {/* Social icons */}
            <div className="mt-auto pt-6 border-t border-white/10">
              <p className="text-xs text-white/30 mb-3 uppercase tracking-wider">Follow</p>
              <div className="flex items-center gap-3">
                <a
                  href={SITE_CONFIG.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-blue-400 hover:border-blue-400/30 transition-all"
                >
                  <FaFacebookF className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-pink-400 hover:border-pink-400/30 transition-all"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a
                  href={SITE_CONFIG.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-green-400 hover:border-green-400/30 transition-all"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
