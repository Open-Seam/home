export const site = {
  name: 'Open Seam',
  person: 'Vincent B',
  email: 'hello@openseam.studio',
  domain: 'openseam.studio',
  headline: 'Still your business. You see it before you pay.',
  lede: 'I rebuild outdated sites so they still look like you. Walk in or call. You look at the finished thing. Then you decide.',
};

export const prices = {
  typical: 1500,
  typicalLabel: 'Most Rebuilds',
  typicalNote: 'six to ten pages, flat',
  larger: 4000,
  largerLabel: 'Larger builds',
  largerNote: 'catalogues, many pages — quoted before I start',
};

export const plans = [
  {
    name: 'Care',
    price: 99,
    common: true,
    items: [
      'Hosting and security',
      'Monitoring and backups',
      'Two changes a month',
    ],
  },
  {
    name: 'Growth',
    price: 199,
    common: false,
    items: [
      'Everything in Care',
      'Six changes a month',
      'A search check-up every quarter',
      'A new page every quarter',
    ],
  },
  {
    name: 'Partner',
    price: 349,
    common: false,
    items: [
      'Everything in Growth',
      'Priority turnaround',
      'Yearly accessibility and security re-check',
      'New pages whenever you need them',
    ],
  },
] as const;

export const steps = [
  {
    title: 'Walk in or call',
    body: 'Tell me what the business does. A conversation is enough. No discovery deck, no wireframe review.',
  },
  {
    title: 'I rebuild the whole site',
    body: 'You get a link to the finished thing — not a mockup. Same name, same facts, a site that works.',
  },
  {
    title: 'You look, then you decide',
    body: 'If it is right, it goes live on your domain. If it is not, you owe nothing.',
  },
] as const;

export const faqs = [
  {
    q: 'How does this work?',
    a: 'Walk in or call and tell me what the business does. I rebuild the site, then send you a link to the finished thing. If you like it, you pay and I put it on your domain. If you do not, you owe nothing.',
  },
  {
    q: 'What does it cost?',
    a: 'Most small-business sites are $1,500 flat. Bigger sites — a lot of pages, staff profiles, a product catalogue — run up to $4,000. You get the number before I start and it does not change.',
  },
  {
    q: 'Do I have to pay every month?',
    a: 'No. The Rebuild is a one-time cost and the site is yours. Monthly Care from $99 covers hosting, security, monitoring, and changes. Most people take it so they never have to think about the website again, but it is optional. First month included. Cancel any month.',
  },
  {
    q: 'What happens to my domain and my email?',
    a: 'Your domain stays registered in your name — I only change the setting that points it at the new site. Your email is untouched. Every address on your old site is redirected to the matching new page.',
  },
  {
    q: 'I only have a Facebook page. Is that a problem?',
    a: 'It is the most common situation I see, and it is the reason to build a site. A Facebook page does not show up the way a website does when someone asks for a local recommendation.',
  },
  {
    q: 'How long does it take?',
    a: 'About a week for most sites once I know what you do. Going live afterwards takes a few minutes, as soon as your domain settings are updated.',
  },
  {
    q: 'How do changes work after the site is live?',
    a: 'Tell me what you want changed, in plain English — an email or a text is fine. Most changes are live the same or next business day.',
  },
] as const;
