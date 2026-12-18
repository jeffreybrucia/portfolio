import pdpSearch from './assets/pdp/flow-1-search.jpg';
import pdpFare from './assets/pdp/flow-2-fare.jpg';
import pdpReturn from './assets/pdp/flow-3-return.jpg';
import pdpFare2 from './assets/pdp/flow-4-fare.jpg';
import pdpReview from './assets/pdp/flow-5-review.jpg';
import pdpMember from './assets/pdp/member-card.jpg';

// Replace placeholder copy with the real case study content. Image slots are
// placeholders: set `img` to a URL/import to render a real image instead.
export const home = {
  hi: "Hi, I'm Jeff!",
  name: 'Jeff Brucia',
  // Top-of-page intro copy. Pick which one is live with HERO_COPY in config.js (or ?copy=simplify in the URL).
  heroCopy: {
    curious: {
      heading: 'Ever wonder\nwhat could be?',
      sub: 'I do. It’s what drives me to question,\nexplore and create.',
    },
    simplify: {
      heading: 'Simplifying complex multi-product ecosystems.',
      sub: 'I take ambiguous problems from framing to launch, building scalable patterns that earn trust and keep customers coming back.',
    },
  },
  role: 'Principal designer',
  band: {
    eyebrow: 'One Key Rewards',
    title: 'Create real value,\nand loyalty follows.',
    thesis: 'I co-led the design that made earning, status and rewards work the same on every brand.',
    stats: [
      { value: '50.9M', label: 'active members' },
      { value: '+28%', label: 'Silver+ YoY (first year)' },
      { value: '+164%', label: 'Blue → Silver+ (first year)' },
    ],
    cta: 'Read the program story →',
    heroLabel: 'Hero image: One Key across 3 brands',
  },
  more: ['Project 2', 'Project 3', 'Project 4'],
};

// slug '' = overview. Order drives nav + "More from One Key".
export const oneKey = [
  {
    slug: 'one-key', label: 'Overview', eyebrow: 'Program case study · Expedia Group',
    title: 'One Key', lead: "Loyalty doesn't break because of points. It breaks because of trust.",
    heroLabel: 'Hero image: One Key across 3 brands',
    sections: [
      { title: 'Context', text: 'Expedia Rewards, Hotels.com Rewards and Vrbo, which had never had a loyalty program, became one program: One Key. [Your context.]' },
      { title: "A choice that wasn't really a choice", text: 'The law required us to tell every member about the change. [Your story.]', imgLabel: 'Onboarding: 5 personas × 3 brands', link: 'onboarding' },
      { title: 'One membership, three front doors', text: '[Your story.]', imgLabel: 'Membership + account system', link: 'membership-rewards' },
      { title: 'The risk I kept raising', text: '[What happened afterward, and what it shows.]' },
      { title: 'Beyond the launch', text: 'A personal idea of mine, brought into 2019 vision work, is live in the Expedia app today as Price Drop Protection. $28M was returned to members in 2025.', imgLabel: 'Price Drop Protection', link: 'price-drop-protection' },
      { title: "What I'd carry forward", text: '[Your reflection, cut to one big idea.]' },
    ],
  },
  {
    slug: 'onboarding', label: 'Onboarding', role: 'Design lead', eyebrow: 'One Key · Part 1 of 3', title: 'Onboarding',
    lead: "A change members couldn't refuse, delivered without breaking their trust.",
    desc: "A change members couldn't refuse, delivered without breaking their trust.",
    heroLabel: 'Hero image: onboarding across 3 brands', bg: 'linear-gradient(160deg,#A9A39A,#6E665C 55%,#3B352F)',
    sections: [
      { title: 'The constraint', text: '[Your content.]' },
      { title: 'Mapping who stood to lose what', text: '[Your content.]', imgLabel: 'Context matrix: 5 personas × 3 brands' },
      { title: 'An honest exit', text: '[Your content.]', imgLabel: 'Onboarding screen + opt-out disclaimer' },
      { title: 'Outcome', text: '[What happened, and what it shows.]' },
    ],
  },
  {
    slug: 'membership-rewards', label: 'Membership & Rewards', role: 'Rewards lead', eyebrow: 'One Key · Part 2 of 3', title: 'Membership & Rewards',
    lead: 'One membership, three front doors.', desc: 'One membership, three front doors, one consistent system.',
    heroLabel: 'Hero image: membership surfaces across brands', bg: 'linear-gradient(160deg,#8F949B,#5A5F66 55%,#2E3136)',
    sections: [
      { title: 'Three brands, three account models', text: '[Your content.]' },
      { title: 'One shared surface', text: '[Your content.]', imgLabel: 'Membership surface' },
      { title: 'Outcome', text: '[What happened, and what it shows.]' },
    ],
  },
  {
    slug: 'price-drop-protection', label: 'Price Drop Protection', role: 'Originator', eyebrow: 'One Key · Deep dive', title: 'Price Drop Protection',
    lead: 'A personal idea that took years to reach travelers: get money back when a flight gets cheaper after you book.',
    desc: 'From a loyalty concept to a shipped Expedia feature.',
    bg: 'linear-gradient(160deg,#A8957C,#6F5B45 55%,#352A20)',
    meta: [{ label: 'Type', value: 'Concept to reality' }, { label: 'My role', value: 'Originator' }, { label: 'Area', value: 'Flights · Loyalty' }],
    stats: [{ value: '$28M', label: 'returned to members in 2025' }, { value: 'Live', label: 'in the Expedia app today' }],
    heroDiagram: { caption: 'One fare, before departure.', steps: ['Price when booked', 'The price drops', 'Difference back as OneKeyCash'] },
    blocks: [
      { type: 'text', title: 'My role', paragraphs: ['I originated the concept and set its direction. Another team built and shipped it.'],
        chips: ['Idea', '2019 vision work', 'Handoff', 'Live'] },
      { type: 'text', title: 'The problem', paragraphs: ['Fares keep moving after you book. A traveler who sees a lower price later feels they overpaid, keeps checking elsewhere, and trusts the platform a little less each time.'] },
      { type: 'text', title: 'What shipped, and the tradeoffs',
        paragraphs: ['Two versions of one idea. Anyone can add protection to a fare for a small fee and get the difference back to their card. Gold and Platinum members get it included in the app, paid back as OneKeyCash.'],
        listTitle: 'Tradeoffs', list: ['Offered at both fare selections for one trip-wide purchase', 'Locked at checkout, with no way to add or remove it', 'The member version is app-only'] },
      { type: 'text', title: 'What would have made it better',
        list: ['Show the included benefit at every step. Today members see it once, on the first flight\'s fare selection, and then never again.', 'Show a Protected status on the booking until it pays out.', 'Offer the add-on once per trip, not once per leg.'] },
      { type: 'timeline', eyebrow: 'Concept to reality', title: 'From a personal project to a live benefit', intro: 'The business had no capability or appetite for it at first.',
        items: [
          { when: 'Before 2019', title: 'A personal project', text: 'Inspired by my work on the rewards team. The business had no capability or desire to build it.' },
          { when: '2019', title: 'Future-vision project', text: 'Pulled in by Expedia Group\'s head of design and a Senior Design Director to build directional concepts, including price tracking and alerts.' },
          { when: 'Handoff', title: 'Picked up', text: 'A design leader took the concept forward and set up another team to build it.' },
          { when: 'One Key', title: 'Shipped', text: 'Sold as an add-on, and included for Gold and Platinum members.' },
          { when: '2026', title: 'Kept', text: 'Stayed through the July 2026 One Key overhaul.' },
        ] },
      { type: 'steps', eyebrow: 'The paid flow, on the web', title: 'Offered three times, then locked at checkout',
        items: [
          { title: 'Choose a flight', text: 'Search shows price predictions and a toggle for price-change alerts. Protection isn\'t part of this step.', img: pdpSearch, alt: 'Flight search results with a price prediction card and a price alert toggle' },
          { title: 'Add protection to the fare', text: 'A checkbox on the fare card. One purchase covers the whole trip, not just this leg.', img: pdpFare, alt: 'Outbound fare card with a Price Drop Protection checkbox' },
          { title: 'Choose the return', text: 'Protection added earlier covers this leg too.', img: pdpReturn, alt: 'Returning flight list' },
          { title: 'Offered again', text: 'The same add-on appears on the return fare card, even though it\'s one trip-wide purchase.', img: pdpFare2, alt: 'Return fare card with the same Price Drop Protection checkbox' },
          { title: 'Review and adjust', text: 'The last chance to add or remove it. After booking, Expedia checks the price once a day until you fly.', img: pdpReview, alt: 'Review your trip screen with a Price Drop Protection module and an Add to flight button' },
          { title: 'Checkout locks it', text: 'There\'s no way to add or remove protection here, right where people make their final cost check.', schematic: { label: 'Checkout', rows: ['Flights', 'In trip total'], note: 'Price Drop Protection', sub: 'No control to add or remove it.' } },
        ] },
      { type: 'versions', eyebrow: 'Two versions', title: 'One idea, two ways to get it',
        items: [
          { title: 'Paid add-on', text: 'Anyone can add it to a fare for a small fee. The difference is refunded to the original form of payment after the trip.', img: pdpFare, alt: 'Fare card with a Price Drop Protection checkbox and a fee' },
          { title: 'Member perk', text: 'Gold and Platinum members get it included, in the app only. The difference comes back as OneKeyCash, so the value stays in the program. The message shows once, on the first flight\'s fare selection.', img: pdpMember, alt: 'App fare card with a Platinum card saying Price Drop Protection is included' },
          { title: 'Next iteration', text: 'I\'d carry the included state through review, checkout and the itinerary, so members see the protection they have until it pays out.',
            proposed: [['Both fare selections', 'Protection included'], ['Review', 'Protection included'], ['Checkout', 'Protection included'], ['Itinerary', 'Protected until it pays out']] },
        ] },
      { type: 'loop', eyebrow: 'Why it matters', title: 'The retention loop it was designed to create',
        items: [
          { title: 'Book', text: 'A Gold or Platinum member books a flight in the app.' },
          { title: 'The price drops', text: 'Expedia checks the fare daily. If the same flight gets cheaper before departure, there\'s a difference to return.' },
          { title: 'The difference comes back', text: 'Paid in OneKeyCash after the trip. $28M went out this way in 2025.' },
          { title: 'Spend it again', text: 'The cash applies to the next booking, and that booking moves them toward the next tier.' },
        ],
        note: 'This is the loop the concept was designed to create. The $28M shows the payout step works. Repeat booking is the number I\'d measure next.' },
      { type: 'outcome', eyebrow: 'Outcome', title: 'The idea held up', stat: '$28M', statLabel: 'returned to US and UK members as OneKeyCash in 2025',
        list: ['Kept through the July 2026 One Key overhaul.', 'Kept when OneKeyCash earn on flights was removed.', 'Live today for Gold and Platinum members booking in the app.'] },
      { type: 'text', title: "What's next", paragraphs: ["I'm now rebuilding the original concept with AI."] },
    ],
    sources: "Sources: Expedia's statement on the 2025 figure as reported by Business Traveller and The Points Guy. Product details from Expedia's Price Drop Protection terms.",
  },
];

export const about = {
  eyebrow: 'About',
  title: 'About',
  lead: 'Principal product designer at Expedia Group, defining the experiences that build trust and keep people coming back.',
  sections: [
    { title: 'What I do', paragraphs: ['[Short bio: the kind of problems you take on, how you work, what you care about.]'] },
    { title: 'Where I have worked', paragraphs: ['Expedia Group, principal designer, leading membership and loyalty strategy across a global multi-brand system. [Earlier roles.]'] },
    { title: 'Outside of work', paragraphs: ['[A line or two about you outside of work.]'] },
  ],
};
