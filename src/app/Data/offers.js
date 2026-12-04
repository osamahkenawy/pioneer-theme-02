/*
 * Offers shown on the home page and /offers.
 * SAMPLE CONTENT: replace with Pioneer's real campaigns (title, terms, dates)
 * before going live. `packageId` adds that package to the cart from the offer.
 */
export const OFFERS = [
  {
    id: 'health-check',
    tag: 'With any periodic service',
    title: 'Free 360° vehicle health check',
    text: 'Book any periodic maintenance package and get a full multi-point inspection report of your car.',
    img: '/assets/img/pioneer/tech-diagnostics.webp',
    packageId: 'pm-basic',
    terms: 'Valid at all Pioneer branches. Ask your service advisor for details.',
  },
  {
    id: 'summer-ac',
    tag: 'Summer ready',
    title: 'A/C check before the heat',
    text: 'Performance and leak test with refrigerant refill, so your A/C keeps up when it matters.',
    img: '/assets/img/pioneer/tech-engine.webp',
    packageId: 'acs-check',
    terms: 'Price confirmed after inspection on your car.',
  },
  {
    id: 'fleet',
    tag: 'For businesses',
    title: 'Fleet maintenance contracts',
    text: 'One partner for your whole fleet: scheduled servicing, on-account billing and online approvals.',
    img: '/assets/img/pioneer/workshop-floor.webp',
    href: '/fleet-management',
    terms: 'Tailored per fleet size and vehicle mix.',
  },
];
