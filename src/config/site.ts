export const SITE = {
  name: 'Snuggles India',
  domain: 'Snuggles.in',
  url: 'https://snuggles.in',
  email: 'editorial@snuggles.in',
  teamName: 'Snuggles India Editorial & Gear Research Team',
  amazonAffiliateTag: 'snugglesin-21',
  tagline: 'Science-Backed Baby Sleep, Comfort & Gear Guides for Indian Parents',
  description:
    'Free interactive baby TOG sleep calculators, swaddle size finders, white noise synthesizer, crib fit checker, and BIS-conscious baby gear guides tailored for Indian weather.',
};

export function amazonSearchUrl(query: string): string {
  const cleanQuery = query.trim().replace(/\s+/g, ' ');
  return `https://www.amazon.in/s?k=${encodeURIComponent(cleanQuery)}&tag=${SITE.amazonAffiliateTag}`;
}

export const TOOLS_NAV = [
  {
    title: 'Baby TOG & Layering Calculator',
    shortTitle: 'TOG Calculator',
    href: '/tools/baby-tog-calculator/',
    badge: 'Most Popular',
    summary: 'Exact TOG rating & clothing layers for 10°C–34°C Indian homes and AC rooms.',
  },
  {
    title: 'Swaddle & Sleep Sack Size Finder',
    shortTitle: 'Swaddle Size Finder',
    href: '/tools/swaddle-sleep-sack-size/',
    badge: 'Safety First',
    summary: 'Weight, height & rolling milestone matcher for Indian baby sleepwear brands.',
  },
  {
    title: 'Browser White Noise & Shusher',
    shortTitle: 'White Noise Player',
    href: '/tools/white-noise-player/',
    badge: 'Zero MP3',
    summary: 'Web Audio API soothing noise synthesizer with fade-out sleep timer.',
  },
  {
    title: 'Crib & Mattress Fit Checker',
    shortTitle: 'Crib Fit Checker',
    href: '/tools/crib-mattress-size-guide/',
    badge: 'Two-Finger Rule',
    summary: 'Verify perimeter gap safety (<= 2.0 cm) and mattress thickness limits.',
  },
] as const;

export const GUIDES_NAV = [
  {
    title: 'Best Baby Sleeping Bags (Winter & 2.5 TOG)',
    href: '/guides/best-baby-sleeping-bag-india-winter/',
    category: 'Sleepwear',
  },
  {
    title: 'Best Ergonomic Baby Carriers in India',
    href: '/guides/best-ergonomic-baby-carrier-india/',
    category: 'Carriers',
  },
  {
    title: 'Best Convertible Wooden Baby Cribs',
    href: '/guides/best-wooden-baby-crib-cot-india/',
    category: 'Nursery',
  },
  {
    title: 'Best Organic Muslin Swaddles & Wraps',
    href: '/guides/best-muslin-swaddle-wraps-india/',
    category: 'Sleepwear',
  },
  {
    title: 'Best Video & Audio Baby Monitors',
    href: '/guides/best-baby-monitor-camera-india/',
    category: 'Monitoring',
  },
  {
    title: 'Best Nursery Thermometer & Hygrometers',
    href: '/guides/best-room-thermometer-hygrometer-baby/',
    category: 'Climate',
  },
  {
    title: 'Best Automatic Baby Swings & Rockers',
    href: '/guides/best-baby-swing-rocker-bouncer-india/',
    category: 'Soothing',
  },
  {
    title: 'Best Portable White Noise Machines',
    href: '/guides/best-white-noise-machine-baby-india/',
    category: 'Soothing',
  },
  {
    title: 'Best Baby Co-Sleeping Nests & Mosquito Beds',
    href: '/guides/best-baby-nest-lounger-bed-india/',
    category: 'Safe Sleep',
  },
  {
    title: 'Newborn Winter Essentials Checklist (North India)',
    href: '/guides/newborn-winter-essentials-checklist-india/',
    category: 'Checklists',
  },
] as const;

export const COMPLIANCE_NAV = [
  { title: 'About & Methodology', href: '/about/' },
  { title: 'Medical Disclaimer', href: '/medical-disclaimer/' },
  { title: 'Affiliate Disclosure', href: '/affiliate-disclosure/' },
  { title: 'Privacy Policy', href: '/privacy-policy/' },
  { title: 'Terms of Use', href: '/terms/' },
  { title: 'Contact Us', href: '/contact/' },
] as const;
