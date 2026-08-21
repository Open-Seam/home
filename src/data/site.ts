export const site = {
  name: 'Open Seam Studio',
  person: 'Joe',
  email: 'hello@openseam.studio',
  domain: 'openseam.studio',
  slogan: 'Rebuilds for businesses that outgrew their site.',
  headline: 'Still your business. You see it before you pay.',
  lede: 'I rebuild the site on your domain so it still reads as you. Send a note. I come back with a Preview — the whole site, already built. You pay only if you want it live.',
};

export const prices = {
  typical: 1500,
  typicalLabel: 'Most Rebuilds',
  typicalNote: 'usually six to ten pages',
  larger: 4000,
  largerLabel: 'Bigger jobs',
  largerNote: 'long sites and catalogues',
};

export const plans = [
  {
    name: 'Care',
    price: 99,
    common: true,
    items: [
      'Hosting, certificates, and lock-down',
      'Uptime watch and backups',
      'Two edits each month',
    ],
  },
  {
    name: 'Growth',
    price: 199,
    common: false,
    items: [
      'Everything Care already covers',
      'Six edits each month',
      'A search pass each quarter',
      'One new page each quarter',
    ],
  },
  {
    name: 'Partner',
    price: 349,
    common: false,
    items: [
      'Everything Growth already covers',
      'You go to the front of the queue',
      'A yearly accessibility and security pass',
      'New pages as they come up',
    ],
  },
] as const;

export const steps = [
  {
    title: 'Write what the business does',
    body: 'Email or the form. A few sentences is enough. I do not need a brief, a deck, or a kickoff.',
  },
  {
    title: 'I send a Preview',
    body: 'The finished Rebuild, on a link only you have — working pages, your name, your facts. Not a mockup.',
  },
  {
    title: 'Keep it, or walk away',
    body: 'If it is right, I put it on your domain and you pay. If it is not, there is no invoice.',
  },
] as const;

export const faqs = [
  {
    q: 'How does a Rebuild start?',
    a: 'Email or the form. Say what the business does. I rebuild the site and send a Preview. Take it, pay the published price, and I point your domain at it. Pass, and you are not billed.',
  },
  {
    q: 'What is the price?',
    a: 'Most Rebuilds are $1,500. That is the usual small-business site. Catalogues and long sites go as high as $4,000. You hear the number before I start, and it holds.',
  },
  {
    q: 'Is there a monthly fee?',
    a: 'No. You pay once for the Rebuild and the site is yours. Care is $99 a month if you want me to host it, watch it, and make two edits. Skip it if you would rather run the site yourself. The first month is already in. Stop on any month.',
  },
  {
    q: 'What happens to my domain and email?',
    a: 'The domain stays in your name. I only update DNS so visitors hit the new site. Your email accounts do not move. Old page addresses redirect to the matching new ones.',
  },
  {
    q: 'What if Facebook is my only site?',
    a: 'Plenty of Owners start there. A Facebook page is not a website of your own. Search, maps, and someone asking around all work better when the business has an address that belongs to it.',
  },
  {
    q: 'How long does a Rebuild take?',
    a: 'About a week for most sites, once I know the business. Pointing the domain at the new site is short, after DNS is updated.',
  },
  {
    q: 'How do I change something later?',
    a: 'Write the change in ordinary language and send it. Most edits are live the same day or the next weekday.',
  },
] as const;
