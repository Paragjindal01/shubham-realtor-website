import { useState } from 'react';
import {
  FaPhone, FaEnvelope, FaWhatsapp, FaFacebookF,
  FaInstagram, FaGlobe, FaCheckCircle, FaExclamationCircle, FaCommentDots,
} from 'react-icons/fa';
import { useInView } from '../hooks/useScrollAnimation';
import { SITE_CONFIG } from '../data/siteData';

// ─────────────────────────────────────────────
// Static contact method cards (sidebar)
// ─────────────────────────────────────────────
const CONTACT_METHODS = [
  {
    id: 'phone',
    icon: <FaPhone className="w-4 h-4" />,
    label: 'Phone',
    value: SITE_CONFIG.phoneDisplay,
    href: 'tel:+15193819591',
    iconBg: 'bg-gold-500/12 border-gold-500/25',
    iconColor: 'text-gold-400',
    hoverBorder: 'hover:border-gold-500/50',
  },
  {
    id: 'whatsapp',
    icon: <FaWhatsapp className="w-5 h-5" />,
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: 'https://wa.me/15193819591',
    external: true,
    iconBg: 'bg-green-500/12 border-green-500/25',
    iconColor: 'text-green-400',
    hoverBorder: 'hover:border-green-500/40',
  },
  {
    id: 'email',
    icon: <FaEnvelope className="w-4 h-4" />,
    label: 'Email',
    value: SITE_CONFIG.email,
    href: 'mailto:shubhsainirealestate@gmail.com',
    iconBg: 'bg-blue-500/12 border-blue-500/25',
    iconColor: 'text-blue-400',
    hoverBorder: 'hover:border-blue-500/40',
  },
  {
    id: 'facebook',
    icon: <FaFacebookF className="w-4 h-4" />,
    label: 'Facebook',
    value: 'Connect on Facebook',
    href: SITE_CONFIG.facebook,
    external: true,
    iconBg: 'bg-blue-600/12 border-blue-600/25',
    iconColor: 'text-blue-500',
    hoverBorder: 'hover:border-blue-600/40',
  },
  {
    id: 'instagram',
    icon: <FaInstagram className="w-4 h-4" />,
    label: 'Instagram',
    value: 'Follow on Instagram',
    href: SITE_CONFIG.instagram,
    external: true,
    iconBg: 'bg-pink-500/12 border-pink-500/25',
    iconColor: 'text-pink-400',
    hoverBorder: 'hover:border-pink-500/40',
  },
  {
    id: 'website',
    icon: <FaGlobe className="w-4 h-4" />,
    label: 'Website',
    value: SITE_CONFIG.websiteDisplay,
    href: SITE_CONFIG.website,
    external: true,
    iconBg: 'bg-white/8 border-white/15',
    iconColor: 'text-white/55',
    hoverBorder: 'hover:border-white/25',
  },
];

// ─────────────────────────────────────────────
// Build the formatted message body used by
// both mailto and WhatsApp links.
// ─────────────────────────────────────────────
function buildMessageBody({ name, email, phone, message }) {
  return [
    'Hello Shubham,',
    '',
    'I would like to book a real estate consultation.',
    '',
    `Name:    ${name}`,
    `Email:   ${email}`,
    `Phone:   ${phone || 'Not provided'}`,
    '',
    `Message: ${message}`,
    '',
    'Source: Shubham Saini Realtor Website',
  ].join('\n');
}

// ─────────────────────────────────────────────
// Main Contact section
// ─────────────────────────────────────────────
export default function Contact() {
  const ref = useInView();

  const EMPTY_FORM = { name: '', email: '', phone: '', message: '' };

  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [ready, setReady] = useState(false); // true after successful validation → shows action buttons

  // ── Field change ──
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error for the field being edited
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    // If user edits after going "ready", revert to editing state
    if (ready) setReady(false);
  };

  // ── Validate required fields ──
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) errs.message = 'Please enter a message.';
    return errs;
  };

  // ── "Prepare" — validate and show send buttons ──
  const handlePrepare = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setReady(false);
      return;
    }
    setErrors({});
    setReady(true);
  };

  // ── Open mailto link ──
  const handleSendEmail = () => {
    const body = buildMessageBody(form);
    const subject = encodeURIComponent('New Real Estate Consultation Request');
    const bodyEncoded = encodeURIComponent(body);
    window.location.href =
      `mailto:shubhsainirealestate@gmail.com?subject=${subject}&body=${bodyEncoded}`;
  };

  // ── Open SMS link ──
  const handleSendSMS = () => {
    const body = buildMessageBody(form);
    const text = encodeURIComponent(body);
    window.location.href = `sms:+15193819591?body=${text}`;
  };

  // ── Reset form ──
  const handleReset = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setReady(false);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 relative overflow-hidden">
      {/* Decorations */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy-900/20 to-navy-950 pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-navy-800/25 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-gold-500/4 rounded-full blur-3xl pointer-events-none" />

      <div ref={ref} className="fade-section relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-0.5 bg-gold-gradient" />
            <span className="text-xs font-semibold tracking-widest uppercase text-gold-400">Get In Touch</span>
            <div className="w-8 h-0.5 bg-gold-gradient" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3">
            Book a <span className="gold-text">Free Consultation</span>
          </h2>
          <p className="text-white/50 text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Fill in the form and send it directly via email or text message — no account needed.
          </p>
        </div>

        {/* ── 6-icon quick-contact grid ── */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3 mb-10">
          {CONTACT_METHODS.map((m) => (
            <a
              key={m.id}
              id={`contact-method-${m.id}`}
              href={m.href}
              target={m.external ? '_blank' : undefined}
              rel={m.external ? 'noopener noreferrer' : undefined}
              className={`flex flex-col items-center gap-2 p-3 sm:p-4 rounded-xl
                bg-navy-800/30 border border-white/6 ${m.hoverBorder}
                transition-all duration-300 group text-center`}
            >
              <div className={`w-9 h-9 rounded-xl border ${m.iconBg} ${m.iconColor}
                flex items-center justify-center group-hover:scale-110 transition-transform`}>
                {m.icon}
              </div>
              <p className="text-[11px] font-semibold text-white/70 group-hover:text-white transition-colors leading-tight">
                {m.label}
              </p>
            </a>
          ))}
        </div>

        {/* ── Main grid: sidebar + form ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* ── Left sidebar ── */}
          <div className="lg:col-span-2 flex flex-col gap-4">

            {/* Clickable contact rows */}
            {CONTACT_METHODS.slice(0, 3).map((m) => (
              <a
                key={m.id}
                href={m.href}
                target={m.external ? '_blank' : undefined}
                rel={m.external ? 'noopener noreferrer' : undefined}
                className={`flex items-center gap-4 p-4 glass-card-dark border border-white/6
                  rounded-xl group transition-all ${m.hoverBorder}`}
              >
                <div className={`w-10 h-10 rounded-xl border ${m.iconBg} ${m.iconColor}
                  flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                  {m.icon}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] text-white/35 font-medium uppercase tracking-wider mb-0.5">{m.label}</p>
                  <p className="text-sm font-semibold text-white/80 group-hover:text-white transition-colors truncate">{m.value}</p>
                </div>
                <svg className="w-4 h-4 text-white/15 group-hover:text-gold-400 group-hover:translate-x-1 transition-all flex-shrink-0"
                  fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}

            {/* Social icons row */}
            <div className="glass-card p-4 border border-gold-500/12 rounded-xl">
              <p className="text-[10px] text-white/35 font-medium uppercase tracking-wider mb-3">Follow on Social</p>
              <div className="flex items-center gap-3">
                {[
                  { icon: <FaFacebookF className="w-3.5 h-3.5" />, href: SITE_CONFIG.facebook, color: 'hover:text-blue-400 hover:border-blue-400/40', label: 'Facebook' },
                  { icon: <FaInstagram className="w-4 h-4" />, href: SITE_CONFIG.instagram, color: 'hover:text-pink-400 hover:border-pink-400/40', label: 'Instagram' },
                  { icon: <FaWhatsapp className="w-4 h-4" />, href: 'https://wa.me/15193819591', color: 'hover:text-green-400 hover:border-green-400/40', label: 'WhatsApp' },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10
                      flex items-center justify-center text-white/40 ${s.color} transition-all duration-200`}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Availability indicator */}
            <div className="glass-card p-4 border border-green-500/15 rounded-xl">
              <div className="flex items-start gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-white mb-1">Available for New Clients</p>
                  <p className="text-xs text-white/45 leading-relaxed">
                    Typically responds within a few hours. Serving buyers, sellers, and
                    investors across Ontario.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Right: Contact form ── */}
          <div className="lg:col-span-3">
            <div className="glass-card-dark p-6 sm:p-8 border border-white/6 gold-border-glow rounded-2xl">

              {/* ──────────────────────────────────────────
                  READY STATE — message prepared, show action buttons
              ────────────────────────────────────────── */}
              {ready ? (
                <div className="flex flex-col gap-6">
                  {/* Success message */}
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-green-500/8 border border-green-500/20">
                    <FaCheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-semibold text-white mb-0.5">Your message is ready to send!</p>
                      <p className="text-xs text-white/55 leading-relaxed">
                        Choose how you'd like to send it. Your email or text message app will open
                        with the message pre-filled — just hit send.
                      </p>
                    </div>
                  </div>

                  {/* Summary of what will be sent */}
                  <div className="rounded-xl bg-navy-800/40 border border-white/8 p-4 text-xs text-white/50 space-y-1 font-mono">
                    <p><span className="text-white/30">To:</span> shubhsainirealestate@gmail.com</p>
                    <p><span className="text-white/30">Subject:</span> New Real Estate Consultation Request</p>
                    <div className="border-t border-white/8 my-2" />
                    <p><span className="text-white/30">Name:</span> <span className="text-white/70">{form.name}</span></p>
                    <p><span className="text-white/30">Email:</span> <span className="text-white/70">{form.email}</span></p>
                    {form.phone && <p><span className="text-white/30">Phone:</span> <span className="text-white/70">{form.phone}</span></p>}
                    <p><span className="text-white/30">Message:</span> <span className="text-white/70 break-all">{form.message}</span></p>
                  </div>

                  {/* ── Send buttons ──
                      Desktop: side by side
                      Mobile:  stacked full width
                  */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    {/* Email button — gold */}
                    <button
                      id="contact-send-email"
                      type="button"
                      onClick={handleSendEmail}
                      className="btn-gold flex items-center justify-center gap-2 w-full sm:flex-1 text-sm"
                    >
                      <FaEnvelope className="w-4 h-4 flex-shrink-0" />
                      Send via Email
                    </button>

                    {/* SMS button — blue */}
                    <button
                      id="contact-send-sms"
                      type="button"
                      onClick={handleSendSMS}
                      className="
                        flex items-center justify-center gap-2 w-full sm:flex-1 text-sm font-bold
                        py-[0.7rem] px-5 rounded-lg whitespace-nowrap
                        bg-blue-500/15 border border-blue-500/40 text-blue-400
                        hover:bg-blue-500/25 hover:border-blue-400/70
                        transition-all duration-300
                      "
                    >
                      <FaCommentDots className="w-4 h-4 flex-shrink-0" />
                      Send by Text Message
                    </button>
                  </div>

                  {/* Edit / reset */}
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-xs text-white/30 hover:text-white/60 transition-colors underline underline-offset-2 self-center"
                  >
                    ← Edit message
                  </button>
                </div>

              ) : (
                /* ──────────────────────────────────────────
                   FORM STATE — user fills in fields
                ────────────────────────────────────────── */
                <>
                  <h3 className="font-serif text-xl font-bold text-white mb-6">
                    Send a Message
                  </h3>

                  <form
                    id="contact-form"
                    onSubmit={handlePrepare}
                    noValidate
                    className="flex flex-col gap-4"
                  >
                    {/* Name + Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name"
                          className="block text-xs text-white/40 font-medium mb-2 uppercase tracking-wider">
                          Full Name <span className="text-gold-500">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className={`form-input ${errors.name ? 'border-red-500/60 focus:border-red-500' : ''}`}
                        />
                        {errors.name && (
                          <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                            <FaExclamationCircle className="w-3 h-3 flex-shrink-0" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email"
                          className="block text-xs text-white/40 font-medium mb-2 uppercase tracking-wider">
                          Email Address <span className="text-gold-500">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          className={`form-input ${errors.email ? 'border-red-500/60 focus:border-red-500' : ''}`}
                        />
                        {errors.email && (
                          <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                            <FaExclamationCircle className="w-3 h-3 flex-shrink-0" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Phone (optional) */}
                    <div>
                      <label htmlFor="contact-phone"
                        className="block text-xs text-white/40 font-medium mb-2 uppercase tracking-wider">
                        Phone Number
                        <span className="text-white/25 normal-case tracking-normal ml-1">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 000-0000"
                        className="form-input"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="contact-message"
                        className="block text-xs text-white/40 font-medium mb-2 uppercase tracking-wider">
                        Message <span className="text-gold-500">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell me about your real estate goals — buying, selling, investing, or just exploring your options..."
                        className={`form-input resize-none ${errors.message ? 'border-red-500/60 focus:border-red-500' : ''}`}
                      />
                      {errors.message && (
                        <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                          <FaExclamationCircle className="w-3 h-3 flex-shrink-0" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {/* Prepare button — validates and reveals send options */}
                    <button
                      id="contact-prepare-btn"
                      type="submit"
                      className="btn-gold flex items-center justify-center gap-2 w-full mt-1 text-sm"
                    >
                      Book a Free Consultation
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </button>

                    <p className="text-center text-xs text-white/20 mt-1">
                      Your message opens in your email or text message app — no account or login needed.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
