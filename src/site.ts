export const SITE = {
  name: 'JUSTSOMEBIKES',
  short: 'JSB',
  tagline: 'Crazy rider tech, bike news and new bikes — explained.',
  instagram: 'https://www.instagram.com/justsomebikes/',
  email: 'info@justsomebikes.com',
  amazonTag: 'lachezaryakim-20',
  // Amazon storefront URL (amazon.com/shop/...). Empty = storefront buttons hidden.
  storefront: 'https://link.amazon/B09cyg41D',
  // Newsletter: set when Beehiiv/Buttondown is ready. Empty = form shows "coming soon".
  newsletterAction: 'https://app.kit.com/forms/10318727/subscriptions',
};

export const SECTIONS = [
  { href: '/news/', label: 'News' },
  { href: '/explained/', label: 'Explained' },
  { href: '/guides/', label: 'Guides' },
  { href: '/gear/', label: 'Gear' },
  { href: '/shop/', label: 'Shop' },
  { href: '/newsletter/', label: 'Newsletter' },
  { href: '/es/', label: 'Español' },
];

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
