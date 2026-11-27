// ============================================================
// SITE CONFIGURATION
// Update this file to change contact info, branding, etc.
// ============================================================

export const SITE_CONFIG = {
  name: 'Shubham Saini',
  title: 'Realtor / Partner',
  phone: '+1 519-381-9591',
  phoneDisplay: '+1 (519) 381-9591',
  email: 'shubhsainirealestate@gmail.com',
  website: 'https://teamvishal.ca',
  websiteDisplay: 'TeamVishal.ca',
  brokerage: 'eXp Realty',
  team: 'Team Vishal',
  rateMyAgent: 'https://rate-my-agent.com/shubham-saini-ratings-ottawa-120221',
  licenseNumber: '', // TODO: Add real estate license number
  // Social links — update these with real profile URLs
  whatsapp: 'https://wa.me/15193819591',
  facebook: 'https://www.facebook.com/shubham.saini.112180',
  instagram: 'https://www.instagram.com/shubhamsaini4771/',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Properties', href: '#properties' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

// ============================================================
// SERVICES DATA
// ============================================================
export const SERVICES = [
  {
    id: 'buying',
    icon: '🏡',
    title: 'Buying a Home',
    description:
      'Navigate the buying process with expert guidance. From neighbourhoods to negotiations, I help you find the perfect home at the right price.',
  },
  {
    id: 'selling',
    icon: '💰',
    title: 'Selling Your Home',
    description:
      'Maximize your sale price with strategic pricing, professional staging advice, and a targeted marketing plan that attracts qualified buyers fast.',
  },
  {
    id: 'investment',
    icon: '📈',
    title: 'Investment Properties',
    description:
      'Build long-term wealth through smart real estate investments. I identify high-ROI opportunities and guide you through the entire acquisition process.',
  },
  {
    id: 'firsttime',
    icon: '🗝️',
    title: 'First-Time Buyers',
    description:
      'Buying your first home is exciting — and I make it stress-free. I walk you through every step, from mortgage pre-approval to closing day.',
  },
  {
    id: 'evaluation',
    icon: '📋',
    title: 'Free Home Evaluation',
    description:
      'Curious what your home is worth? I provide a comprehensive, no-obligation market evaluation to help you make informed decisions.',
  },
  {
    id: 'relocation',
    icon: '✈️',
    title: 'Relocation Support',
    description:
      'Moving to or from Ontario? I offer seamless relocation support — helping you settle into your new community with confidence and ease.',
  },
];

// ============================================================
// REVIEWS DATA — Real reviews from Rate-My-Agent
// Source: https://rate-my-agent.com/shubham-saini-ratings-ottawa-120221
// ============================================================
export const REVIEWS = [
  {
    id: 1,
    name: 'Enitan Dixon',
    location: 'Nepean, Ottawa',
    transaction: 'Townhome Transaction',
    rating: 5,
    date: 'Jan 2026',
    text: 'Shubham is such an amazing person, very resilient, patient. He was so helpful to me and my family. He never gave up through the journey and he even gave us a chance to look into buying. We couldn\'t have worked with a better person. I will definitely recommend him.',
    source: 'Rate-My-Agent',
  },
  {
    id: 2,
    name: 'Raman Raman',
    location: 'Orleans, Ottawa',
    transaction: 'Home Transaction',
    rating: 5,
    date: 'Oct 2024',
    text: 'One of the best agents to ever work with. He even helped us to look for the houses by going out of his way. A perfect blend of hard work and professionalism. I would 100% recommend everyone to take his services.',
    source: 'Rate-My-Agent',
  },
  {
    id: 3,
    name: 'Pushpinder Uppal',
    location: 'Gloucester, Ottawa',
    transaction: 'Townhome Transaction',
    rating: 5,
    date: 'Mar 2025',
    text: 'Mr. Shubham is a diamond, glows and makes everyone his. A true leader with open, clear, and respectful long-term deals. I highly recommend his services.',
    source: 'Rate-My-Agent',
  },
];

// ============================================================
// RATE-MY-AGENT SUMMARY STATS — Real data
// ============================================================
export const REVIEW_STATS = {
  overall: '4.99',
  totalReviews: 11,
  recommendRatio: '100%',
  successRatio: '100%',
  knowledgeable: '5.00',
  professionalism: '5.00',
  responsiveness: '5.00',
  valueOfService: '5.00',
  badge: 'Top Rated Ottawa Real Estate Agent',
};

// ============================================================
// TRUST BADGES / STATS
// TODO: Update numbers with real stats
// ============================================================
export const STATS = [
  { value: '200+', label: 'Happy Clients' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '5★', label: 'Rate-My-Agent Rating' },
  { value: '$150M+', label: 'Total Sales Volume' },
];
