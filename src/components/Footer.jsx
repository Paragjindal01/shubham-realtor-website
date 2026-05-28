import { FaPhone, FaEnvelope, FaWhatsapp, FaFacebookF, FaInstagram, FaGlobe, FaArrowUp } from 'react-icons/fa';
import { SITE_CONFIG, NAV_LINKS } from '../data/siteData';

const SOCIAL_LINKS = [
  {
    label: 'WhatsApp',
    icon: <FaWhatsapp className="w-4 h-4" />,
    href: SITE_CONFIG.whatsapp,
    external: true,
    color: 'hover:text-green-400 hover:border-green-400/40 hover:bg-green-500/10',
  },
  {
    label: 'Facebook',
    icon: <FaFacebookF className="w-3.5 h-3.5" />,
    href: SITE_CONFIG.facebook,
    external: true,
    color: 'hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-500/10',
  },
  {
    label: 'Instagram',
    icon: <FaInstagram className="w-4 h-4" />,
    href: SITE_CONFIG.instagram,
    external: true,
    color: 'hover:text-pink-400 hover:border-pink-400/40 hover:bg-pink-500/10',
  },
  {
    label: 'Email',
    icon: <FaEnvelope className="w-4 h-4" />,
    href: `mailto:${SITE_CONFIG.email}`,
    external: false,
    color: 'hover:text-gold-400 hover:border-gold-400/40 hover:bg-gold-500/10',
  },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-navy-950 border-t border-white/6 overflow-hidden">
      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gold-gradient opacity-50" />
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 w-80 h-64 bg-navy-900/40 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">

        {/* ── Main grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Brand column — full width on mobile, 2 cols on lg */}
          <div className="sm:col-span-2 lg:col-span-2 space-y-4">
            <div>
              <h2 className="font-serif text-2xl font-bold gold-shimmer">Shubham Saini</h2>
              <p className="text-white/35 text-sm mt-0.5 tracking-wider">Realtor / Partner</p>
            </div>

            <p className="text-white/45 text-sm leading-relaxed max-w-sm">
              Helping clients across Ontario buy, sell, and invest in real estate with confidence.
              Honest guidance, expert strategy, and local market knowledge — every step of the way.
            </p>

            {/* Brokerage badges */}
            <div className="flex flex-wrap gap-2">
              {[SITE_CONFIG.brokerage, SITE_CONFIG.team].map((badge) => (
                <span
                  key={badge}
                  className="text-xs px-3 py-1.5 rounded-full border border-white/10 text-white/45 font-medium"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Contact links */}
            <div className="space-y-2">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="flex items-center gap-2.5 text-sm text-white/50 hover:text-gold-400 transition-colors group"
              >
                <FaPhone className="w-3.5 h-3.5 text-gold-500/45 group-hover:text-gold-400" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <a
                href={SITE_CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/50 hover:text-green-400 transition-colors group"
              >
                <FaWhatsapp className="w-3.5 h-3.5 text-green-500/45 group-hover:text-green-400" />
                WhatsApp
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-2.5 text-sm text-white/50 hover:text-gold-400 transition-colors group"
              >
                <FaEnvelope className="w-3.5 h-3.5 text-gold-500/45 group-hover:text-gold-400" />
                {SITE_CONFIG.email}
              </a>
              <a
                href={SITE_CONFIG.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/50 hover:text-gold-400 transition-colors group"
              >
                <FaGlobe className="w-3.5 h-3.5 text-gold-500/45 group-hover:text-gold-400" />
                {SITE_CONFIG.websiteDisplay}
              </a>
            </div>

            {/* Social icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-xl bg-white/4 border border-white/8 flex items-center justify-center text-white/35 transition-all duration-200 ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-5">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className="text-sm text-white/40 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-gold-500/35 group-hover:bg-gold-400 transition-colors flex-shrink-0" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-widest mb-5">
              Services
            </h3>
            <nav className="flex flex-col gap-2">
              {[
                'Buying a Home',
                'Selling Your Home',
                'Investment Properties',
                'First-Time Buyers',
                'Free Home Evaluation',
                'Relocation Support',
              ].map((service) => (
                <a
                  key={service}
                  href="#services"
                  onClick={(e) => { e.preventDefault(); handleNavClick('#services'); }}
                  className="text-sm text-white/40 hover:text-gold-400 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 rounded-full bg-gold-500/35 group-hover:bg-gold-400 transition-colors flex-shrink-0" />
                  {service}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-white/8">
          <p className="text-xs text-white/25 text-center sm:text-left">
            © {currentYear} Shubham Saini · {SITE_CONFIG.brokerage} · {SITE_CONFIG.team}. All rights reserved.
          </p>
          <a
            href="#home"
            onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
            className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:border-gold-500/30 hover:bg-gold-500/8 transition-all group"
            aria-label="Back to top"
          >
            <FaArrowUp className="w-3 h-3 text-white/30 group-hover:text-gold-400 transition-colors" />
          </a>
        </div>
      </div>
    </footer>
  );
}
