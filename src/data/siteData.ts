import { ASSETS } from './assets';

export interface Congregation {
  slug: string;
  name: string;
  shortName?: string;
  comingSoon?: boolean;
  inFooter?: boolean;
  inContact?: boolean;
  inVisitGrid?: boolean;
  addressLine1: string;
  addressLine2: string;
  serviceTimes: string[];
  phone?: string;
  email?: string;
  heroImage: string;
  leadPastor?: {
    name: string;
    role: string;
    bio: string;
  };
  translations?: string;
  asl?: string;
  chapel?: string;
  socials?: { facebook?: string; instagram?: string; youtube?: string };
}

export const CONGREGATIONS: Congregation[] = [
  {
    slug: 'anaheim',
    name: 'Anaheim',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '2536 W Woodland Dr',
    addressLine2: 'Anaheim, CA 92801',
    serviceTimes: ['Thursdays 7p (for young adults)', 'Sundays 10, 11:30a & 1p'],
    phone: '714.828.2211',
    email: 'anaheim@marinerschurch.org',
    heroImage: ASSETS.home.heroSlide1,
    leadPastor: {
      name: 'David Kim',
      role: 'Anaheim Lead Pastor',
      bio: 'David leads our Anaheim congregation with a passion for seeing families, young adults, and neighbors across North Orange County encounter the transforming love of Jesus.',
    },
    socials: {
      facebook: 'https://www.facebook.com/marinerschurch',
      instagram: 'https://www.instagram.com/marinersanaheim',
    },
  },
  {
    slug: 'hb',
    name: 'Huntington Beach',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '7822 Warner Ave',
    addressLine2: 'Huntington Beach, CA 92647',
    serviceTimes: ['Thursdays 7p (for young adults)', 'Sundays 8:30, 10 & 11:30a'],
    phone: '714.842.7322',
    email: 'hb@marinerschurch.org',
    heroImage: ASSETS.home.heroSlide2,
    leadPastor: {
      name: 'Mark Reynolds',
      role: 'Huntington Beach Lead Pastor',
      bio: 'Mark serves the Huntington Beach community, equipping people to follow Jesus, grow in authentic Rooted community, and love our coastal neighbors.',
    },
    socials: {
      facebook: 'https://www.facebook.com/marinerschurch',
      instagram: 'https://www.instagram.com/marinershb',
    },
  },
  {
    slug: 'irvine',
    name: 'Irvine',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '5001 Newport Coast Dr',
    addressLine2: 'Irvine, CA 92603',
    serviceTimes: [
      'Thursdays 7p (for young adults)',
      'Saturdays 4 & 5:30p',
      'Sundays 8:30, 10 & 11:30a',
    ],
    phone: '949.769.8100',
    email: 'irvine@marinerschurch.org',
    heroImage: ASSETS.home.weekendTreeLighting,
    leadPastor: {
      name: 'Jared Kirkwood',
      role: 'Irvine Lead Pastor',
      bio: 'Jared serves as the Lead Pastor of the Mariners Irvine congregation. He and his wife love investing in leaders, building welcoming weekend gatherings, and cheering on people as they take their next step of faith.',
    },
    translations:
      'Live translations available in Spanish, Mandarin, Korean, Farsi, Arabic, Russian, Vietnamese, Japanese, and English captions.',
    asl: 'ASL interpretation is offered during our Sundays 10a service in the Worship Center.',
    chapel: 'Chapel Service meets Sundays at 8:30a for classic hymns and verse-by-verse teaching.',
    socials: {
      facebook: 'https://www.facebook.com/marinerschurch',
      instagram: 'https://www.instagram.com/marinerschurch',
      youtube: 'https://www.youtube.com/user/marinerschurch/videos',
    },
  },
  {
    slug: 'mv',
    name: 'Mission Viejo',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '27741 Crown Valley Pkwy,',
    addressLine2: 'Mission Viejo, CA 92691',
    serviceTimes: ['Sundays 8:30, 10 & 11:30a'],
    phone: '949.769.8100',
    email: 'mv@marinerschurch.org',
    heroImage: ASSETS.home.communityGathering,
    leadPastor: {
      name: 'Ryan Carter',
      role: 'Mission Viejo Lead Pastor',
      bio: 'Ryan leads Mariners Mission Viejo, passionate about multigenerational discipleship and serving families throughout South Orange County.',
    },
    socials: {
      facebook: 'https://www.facebook.com/marinerschurch',
      instagram: 'https://www.instagram.com/marinersmv',
    },
  },
  {
    slug: 'north-irvine',
    name: 'North Irvine',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '12500 Sand Canyon Ave',
    addressLine2: 'Irvine, CA 92618',
    serviceTimes: ['Sundays 8:30, 10 & 11:30a'],
    phone: '949.769.8100',
    email: 'northirvine@marinerschurch.org',
    heroImage: ASSETS.home.weekendRooted,
    leadPastor: {
      name: 'Daniel Park',
      role: 'North Irvine Lead Pastor',
      bio: 'Daniel leads our North Irvine congregation, fostering vibrant community and equipping households to live on mission in their neighborhoods.',
    },
  },
  {
    slug: 'northoc',
    name: 'North OC (Coming Soon)',
    shortName: 'North OC',
    comingSoon: true,
    inFooter: false,
    inContact: true,
    inVisitGrid: true,
    addressLine1: 'North Orange County',
    addressLine2: 'Launch Interest & Updates',
    serviceTimes: ['Coming Soon — Join the Launch Team'],
    phone: '949.769.8100',
    email: 'northoc@marinerschurch.org',
    heroImage: ASSETS.home.loopChangePhoto,
  },
  {
    slug: 'ocrm',
    name: 'OC Rescue Mission',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '1 Hope Drive',
    addressLine2: 'Tustin, CA 92782',
    serviceTimes: ['Sundays 8:30, 10 & 11:30a'],
    phone: '949.769.8100',
    email: 'ocrm@marinerschurch.org',
    heroImage: ASSETS.home.loopServePhoto,
  },
  {
    slug: 'oceanside',
    name: 'Oceanside',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '4000 Mystra Dr',
    addressLine2: 'Oceanside, CA 92056',
    serviceTimes: ['Sundays 8:30, 10 & 11:30a'],
    phone: '760.555.0184',
    email: 'oceanside@marinerschurch.org',
    heroImage: ASSETS.home.heroSlide2,
  },
  {
    slug: 'sanclemente',
    name: 'San Clemente',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '240 Via Socorro',
    addressLine2: 'San Clemente, CA 92672',
    serviceTimes: ['Sundays 9 & 10:30a'],
    phone: '949.769.8100',
    email: 'sanclemente@marinerschurch.org',
    heroImage: ASSETS.home.loopGrowPhoto,
  },
  {
    slug: 'santa-ana',
    name: 'Santa Ana',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '120 W 5th St',
    addressLine2: 'Santa Ana, CA 92701',
    serviceTimes: [
      'Thursdays 7p (for young adults)',
      'Sundays 10, 11:30a & 1p (English)',
      'Sundays 2:30p (Spanish)',
    ],
    phone: '949.769.8100',
    email: 'santaana@marinerschurch.org',
    heroImage: ASSETS.home.heroSlide1,
  },
  {
    slug: 'thursday-nights',
    name: 'Thursday Nights',
    inFooter: false,
    inContact: false,
    inVisitGrid: true,
    addressLine1: 'Irvine, Anaheim, Huntington Beach & Santa Ana',
    addressLine2: 'Young Adults Gathering',
    serviceTimes: ['Thursdays at 7:00p'],
    phone: '949.769.8100',
    email: 'youngadults@marinerschurch.org',
    heroImage: ASSETS.home.heroSlide1,
  },
  {
    slug: 'trabuco-canyon',
    name: 'Trabuco Canyon',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '31941 Dove Canyon Dr',
    addressLine2: 'Trabuco Canyon, CA 92679',
    serviceTimes: ['Sundays 8:30, 10 & 11:30a'],
    phone: '949.769.8100',
    email: 'trabucocanyon@marinerschurch.org',
    heroImage: ASSETS.home.loopFollowPhoto,
  },
  {
    slug: 'tustin',
    name: 'Tustin (Coming Soon)',
    shortName: 'Tustin',
    comingSoon: true,
    inFooter: false,
    inContact: true,
    inVisitGrid: true,
    addressLine1: 'Tustin, CA',
    addressLine2: 'Future Congregation',
    serviceTimes: ['Coming Soon — Stay Connected'],
    phone: '949.769.8100',
    email: 'tustin@marinerschurch.org',
    heroImage: ASSETS.home.weekendRooted,
  },
  {
    slug: 'urm',
    name: 'Union Rescue Mission',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '545 San Pedro St',
    addressLine2: 'Los Angeles, CA 90013',
    serviceTimes: ['Sundays 11a'],
    phone: '949.769.8100',
    email: 'urm@marinerschurch.org',
    heroImage: ASSETS.home.loopServePhoto,
  },
  {
    slug: 'yorbalinda',
    name: 'Yorba Linda',
    inFooter: true,
    inContact: true,
    inVisitGrid: true,
    addressLine1: '2151 N Kraemer Blvd',
    addressLine2: 'Placentia, CA 92870',
    serviceTimes: ['Sundays 9 & 10:30a'],
    phone: '949.769.8100',
    email: 'yorbalinda@marinerschurch.org',
    heroImage: ASSETS.home.communityGathering,
  },
  {
    slug: 'hosted-here',
    name: 'Hosted Here',
    inFooter: false,
    inContact: false,
    inVisitGrid: false,
    addressLine1: 'Your Home or Neighborhood',
    addressLine2: 'Host church for others!',
    serviceTimes: ['Weekends — On Your Schedule'],
    email: 'online@marinerschurch.org',
    heroImage: ASSETS.home.storyFernyOmar,
  },
  {
    slug: 'online',
    name: 'Mariners Online',
    shortName: 'Online',
    inFooter: false,
    inContact: false,
    inVisitGrid: true,
    addressLine1: 'Watch Live Everywhere',
    addressLine2: 'mariners.online.church',
    serviceTimes: ['Saturdays 4 & 5:30p PT', 'Sundays 8:30, 10 & 11:30a PT'],
    email: 'online@marinerschurch.org',
    heroImage: ASSETS.home.heroSlide2,
  },
];

export interface VisitLocation {
  id: string;
  kind: 'main' | 'prayer-hub';
  categoryLabel: string;
  badge: string;
  name: string;
  shortLabel: string;
  subtitle?: string;
  location: string;
  shortLocation?: string;
  schedule: string;
  contacts: string[];
  image: string;
  mapQuery: string;
}

export const getGoogleMapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

export const getGoogleMapsDirectionsUrl = (query: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;

export const getGoogleMapsEmbedUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

export const RCN_VISIT_LOCATIONS: VisitLocation[] = [
  {
    id: 'the-refinery',
    kind: 'main',
    categoryLabel: 'Main Center • RCN Warri',
    badge: 'Main Center',
    name: 'The Refinery',
    shortLabel: 'The Refinery',
    subtitle: 'Remnant Christian Network Warri — Permanent Site & Auditorium',
    location: 'The Refinery, by Okpaka Junction, off DSC Expressway, Okpaka, Warri, Delta State',
    shortLocation: 'Okpaka Junction, off DSC Expressway, Warri',
    schedule: 'Sun – Bible Study  •  Wed – Territorial Warfare',
    contacts: [],
    image: ASSETS.locations.refinery,
    mapQuery:
      'The Refinery Remnant Christian Network Warri, Okpaka Junction, off DSC Expressway, Okpaka, Warri, Delta State, Nigeria',
  },
  {
    id: 'sapele-prayer-hub',
    kind: 'prayer-hub',
    categoryLabel: 'Prayer Hub',
    badge: 'Thu • 4pm',
    name: 'Sapele Prayer Hub',
    shortLabel: 'Sapele',
    location:
      'Divine Gospel Faith International Ministry, 43 Crudas Road Extension, behind Universal Secondary School, Sapele, Delta State',
    shortLocation: '43 Crudas Rd Ext., Sapele',
    schedule: 'Thursdays – 4pm',
    contacts: ['07033129581', '08135748738'],
    image: ASSETS.locations.sapeleHub,
    mapQuery:
      'Divine Gospel Faith International Ministry, 43 Crudas Road Extension, behind Universal Secondary School, Sapele, Delta State, Nigeria',
  },
  {
    id: 'jeddo-prayer-hub',
    kind: 'prayer-hub',
    categoryLabel: 'Prayer Hub',
    badge: 'Mon • 4pm',
    name: 'Jeddo Prayer Hub',
    shortLabel: 'Jeddo',
    location:
      'Pearls of Wisdom High School, along Jeddo Road, after Winners Chapel, Jeddo, Delta State',
    shortLocation: 'Pearls of Wisdom High School, Jeddo Rd',
    schedule: 'Mondays – 4pm',
    contacts: ['08064390768', '08028220217'],
    image: ASSETS.locations.jeddoHub,
    mapQuery:
      'Pearls of Wisdom High School, along Jeddo Road, after Winners Chapel, Jeddo, Delta State, Nigeria',
  },
  {
    id: 'oghara-prayer-hub',
    kind: 'prayer-hub',
    categoryLabel: 'Prayer Hub',
    badge: 'Fri • 4:30pm',
    name: 'Oghara Prayer Hub',
    shortLabel: 'Oghara',
    location:
      'HND2 ChemBioChem Class, behind Microbiology, HND1 SLT, Applied Science, Delta State Polytechnic, Otefe, Oghara',
    shortLocation: 'Delta State Polytechnic, Otefe, Oghara',
    schedule: 'Fridays – 4.30pm',
    contacts: ['08081173914'],
    image: ASSETS.locations.ogharaHub,
    mapQuery: 'Delta State Polytechnic, Otefe, Oghara, Delta State, Nigeria',
  },
  {
    id: 'delsu-abraka-prayer-hub',
    kind: 'prayer-hub',
    categoryLabel: 'Prayer Hub',
    badge: 'Fri • 4pm',
    name: 'DELSU Abraka Prayer Hub',
    shortLabel: 'DELSU Abraka',
    location: 'Maco Villa, Omono before Abraka Grammar School, Abraka, Delta State',
    shortLocation: 'Maco Villa, Omono, Abraka',
    schedule: 'Fridays – 4pm',
    contacts: ['08111934394', '08148277102'],
    image: ASSETS.locations.delsuAbrakaHub,
    mapQuery: 'Maco Villa, Omono, before Abraka Grammar School, Abraka, Delta State, Nigeria',
  },
];

export const HEADER_NAV_LINKS = [
  { label: 'Watch', to: '/messages/' },
  { label: 'Join a Group', to: '/join-a-group/' },
  { label: 'Plan A Visit', to: '/visit/' },
  { label: 'Give', to: '/give/' },
];

export interface NavLinkItem {
  label: string;
  to: string;
  external?: boolean;
}

export interface MegaMenuSubgroup {
  title: string;
  to?: string;
  links: NavLinkItem[];
}

export interface MegaMenuGroup {
  title: string;
  to?: string;
  links?: NavLinkItem[];
  subgroups?: MegaMenuSubgroup[];
}

export const SIDEBAR_PRIMARY_ACTION: NavLinkItem = {
  label: 'Register/Login to Church',
  to: '/church-portal/',
};

export const MEGA_MENU_GROUPS: MegaMenuGroup[] = [
  {
    title: 'Who We Are',
    to: '/about-rcn-warri/',
    links: [
      { label: 'About RCN Warri', to: '/about-rcn-warri/' },
      { label: 'Our Mandate', to: '/our-mandate/' },
      { label: 'Our Marching Orders', to: '/our-marching-orders/' },
      { label: 'Our Culture & System', to: '/our-culture-system/' },
      { label: 'Our Vision & Mission', to: '/our-vision-mission/' },
      { label: 'Core Values', to: '/core-values/' },
    ],
  },
  {
    title: 'Live Service',
    links: [
      { label: 'Watch Live', to: '/watch-live/' },
      { label: 'Listen Live', to: '/listen-live/' },
      { label: 'Service Schedule', to: '/service-schedule/' },
    ],
  },
  {
    title: 'Messages',
    to: '/messages/',
    links: [
      { label: 'Latest Messages', to: '/messages/' },
      { label: 'Sermon Series', to: '/sermon-series/' },
      { label: 'Message Archives', to: '/message-archives/' },
      { label: 'Audio Messages', to: '/audio-messages/' },
      { label: 'Video Messages', to: '/video-messages/' },
      { label: 'YouTube Channel', to: '/youtube-channel/' },
      { label: 'Mixlr', to: '/mixlr/' },
    ],
  },
  {
    title: 'Locate Us',
    to: '/visit/',
    links: [{ label: 'The Refinery', to: '/visit/#the-refinery' }],
    subgroups: [
      {
        title: 'Prayer Hubs',
        to: '/visit/#prayer-hubs',
        links: [
          { label: 'About Prayer Hubs', to: '/visit/#about-prayer-hubs' },
          { label: 'Sapele Prayer Hub', to: '/visit/#sapele-prayer-hub' },
          { label: 'Jeddo Prayer Hub', to: '/visit/#jeddo-prayer-hub' },
          { label: 'Oghara Prayer Hub', to: '/visit/#oghara-prayer-hub' },
          { label: 'DELSU Abraka Prayer Hub', to: '/visit/#delsu-abraka-prayer-hub' },
          { label: 'Join a Prayer Hub', to: '/visit/#join-prayer-hub' },
          { label: 'Establish a Prayer Hub', to: '/establish-a-prayer-hub/' },
        ],
      },
    ],
  },
  {
    title: 'Services & Programmes',
    subgroups: [
      {
        title: 'Weekly',
        links: [
          { label: 'Sundays - Bible Study', to: '/sundays-bible-study/' },
          { label: 'Wednesday - Territorial Warfare', to: '/wednesday-territorial-warfare/' },
        ],
      },
      {
        title: 'Ongoing Programs',
        links: [
          { label: '150 Days Night Prayers', to: '/150-days-night-prayers/' },
          { label: '10 Hours of Prayers', to: '/10-hours-of-prayers/' },
        ],
      },
      {
        title: 'Yearly',
        links: [
          { label: 'Conclave', to: '/conclave/' },
          { label: 'Warri City Crusade', to: '/warri-city-crusade/' },
          { label: 'Campus Invasions', to: '/campus-invasions/' },
        ],
      },
    ],
  },
  {
    title: 'Pastoral Team',
    links: [
      { label: 'Meet Our Pastors', to: '/leadership/' },
      { label: 'Minister Profiles', to: '/minister-profiles/' },
      { label: 'Leadership & Ministry', to: '/leadership-ministry/' },
    ],
  },
  {
    title: 'Winepress',
    to: '/winepress/',
    links: [
      { label: 'About Winepress', to: '/about-winepress/' },
      { label: 'School of Discipleship', to: '/school-of-discipleship/' },
      { label: 'Activities', to: '/winepress-activities/' },
      { label: 'Gallery', to: '/winepress-gallery/' },
      { label: 'Guidelines', to: '/winepress-guidelines/' },
      { label: 'Basic Class', to: '/winepress-basic-class/' },
      { label: 'Advanced Class', to: '/winepress-advanced-class/' },
      { label: 'Testimonials', to: '/winepress-testimonials/' },
      { label: 'Registration', to: '/winepress-registration/' },
      { label: 'Contact Winepress', to: '/contact-winepress/' },
    ],
  },
  {
    title: 'Partnership',
    to: '/partner-with-us/',
    links: [
      { label: 'Partner With Us', to: '/partner-with-us/' },
      { label: 'About RKS', to: '/about-rks/' },
      { label: 'RKS Mission & Vision', to: '/rks-mission-vision/' },
      { label: 'RKS Objectives', to: '/rks-objectives/' },
      { label: 'RKS Committee', to: '/rks-committee/' },
      { label: 'Partnership Commitment', to: '/partnership-commitment/' },
      { label: 'Partnership Registration', to: '/partnership-registration/' },
      { label: 'Make Partnership Payment', to: '/make-partnership-payment/' },
      { label: 'Submit Payment Receipt', to: '/submit-payment-receipt/' },
    ],
  },
  {
    title: 'Give',
    to: '/give/',
    links: [
      { label: 'Tithes & Offerings', to: '/give/' },
      { label: 'General Donations', to: '/general-donations/' },
      { label: 'Special Giving', to: '/special-giving/' },
      { label: 'Giving Testimonies', to: '/giving-testimonies/' },
      { label: 'Giving & Payment Information', to: '/giving-payment-information/' },
    ],
  },
  {
    title: 'Contact Us',
    to: '/contact/',
    links: [
      { label: 'Contact Information', to: '/contact-us/' },
      { label: 'Send an Enquiry', to: '/send-an-enquiry/' },
      { label: 'Prayer Requests', to: '/prayer-requests/' },
      { label: 'Counselling', to: '/counselling/' },
      { label: 'Find Our Location', to: '/visit/' },
      { label: 'Visit Us', to: '/visit/' },
    ],
  },
];

export const MEGA_MENU_QUICK_LINKS: NavLinkItem[] = [
  { label: 'Watch Live', to: '/watch-live/' },
  { label: 'Give Online', to: '/give/' },
  { label: 'Partner With Us', to: '/partner-with-us/' },
];

export const SIDEBAR_LOCATION_LINKS: NavLinkItem[] = [
  { label: 'The Refinery', to: '/visit/#the-refinery' },
  { label: 'Sapele Prayer Hub', to: '/visit/#sapele-prayer-hub' },
  { label: 'Jeddo Prayer Hub', to: '/visit/#jeddo-prayer-hub' },
  { label: 'Oghara Prayer Hub', to: '/visit/#oghara-prayer-hub' },
  { label: 'DELSU Abraka Prayer Hub', to: '/visit/#delsu-abraka-prayer-hub' },
];

export interface SidebarRouteEntry {
  slug: string;
  title: string;
  kicker: string;
}

const DEDICATED_APP_SLUGS = new Set([
  'visit',
  'messages',
  'sermon-series',
  'message-archives',
  'audio-messages',
  'video-messages',
  'youtube-channel',
  'mixlr',
  'join-a-group',
  'give',
  'paystack-give',
  'general-donations',
  'special-giving',
  'giving-testimonies',
  'giving-payment-information',
  'partner-with-us',
  'partnership',
  'about-rks',
  'rks-mission-vision',
  'rks-objectives',
  'rks-committee',
  'partnership-commitment',
  'partnership-registration',
  'make-partnership-payment',
  'submit-payment-receipt',
  'contact',
  'contact-us',
  'send-an-enquiry',
  'prayer-requests',
  'counselling',
  'about-mariners',
  'about-rcn-warri',
  'our-mandate',
  'our-marching-orders',
  'our-culture-system',
  'our-vision-mission',
  'core-values',
  'winepress',
  'about-winepress',
  'school-of-discipleship',
  'winepress-activities',
  'winepress-gallery',
  'winepress-guidelines',
  'winepress-basic-class',
  'winepress-advanced-class',
  'winepress-testimonials',
  'winepress-registration',
  'contact-winepress',
  'the-loop',
  'events',
  'the-weekly',
  'contact-us',
  'leadership',
  'statement-of-faith',
  'search',
  'church-portal',
]);

export const SIDEBAR_ROUTE_ENTRIES: SidebarRouteEntry[] = (() => {
  const entries: SidebarRouteEntry[] = [];
  const seen = new Set<string>();

  const pushLink = (item: NavLinkItem, kicker: string) => {
    if (item.external) return;
    const cleanPath = item.to.split('#')[0].split('?')[0];
    const slug = cleanPath.replace(/^\/+|\/+$/g, '');
    if (!slug || DEDICATED_APP_SLUGS.has(slug) || seen.has(slug)) return;
    seen.add(slug);
    entries.push({ slug, title: item.label, kicker });
  };

  for (const group of MEGA_MENU_GROUPS) {
    for (const link of group.links ?? []) {
      pushLink(link, `${group.title} • RCN Warri`);
    }
    for (const sub of group.subgroups ?? []) {
      for (const link of sub.links) {
        pushLink(link, `${group.title} • ${sub.title}`);
      }
    }
  }
  return entries;
})();

export interface HeroBackground {
  id: string;
  image: string;
  alt: string;
}

export const HERO_BACKGROUNDS: HeroBackground[] = [
  {
    id: 'hero-bg-1',
    image: ASSETS.home.heroBg1,
    alt: 'Worship gathering illuminated by warm golden stage lights',
  },
  {
    id: 'hero-bg-2',
    image: ASSETS.home.heroBg2,
    alt: 'Congregation and balcony lifting hands together in worship and prayer',
  },
  {
    id: 'hero-bg-3',
    image: ASSETS.home.heroBg3,
    alt: 'Full church sanctuary gathered together in teaching and fellowship',
  },
  {
    id: 'hero-bg-5',
    image: ASSETS.home.heroBg5,
    alt: 'Choir and congregation praising together under vibrant stage beams',
  },
  {
    id: 'hero-bg-6',
    image: ASSETS.home.heroBg6,
    alt: 'Joyful worship celebration with choir on stage and packed sanctuary',
  },
  {
    id: 'hero-bg-7',
    image: ASSETS.home.heroBg7,
    alt: 'Worshippers celebrating in praise near the front of the sanctuary',
  },
];

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    pillar: 'RAISE',
    headline: 'Raising believers into spiritual maturity and purpose.',
    image: ASSETS.home.heroSlide1,
    alt: 'Worship gathering raising believers into spiritual maturity and purpose',
  },
  {
    id: 'slide-2',
    pillar: 'RESTORE',
    headline: 'Restoring lives through the transforming power of the Gospel.',
    image: ASSETS.home.heroSlide2,
    alt: 'Baptism celebration restoring lives through the transforming power of the Gospel',
  },
  {
    id: 'slide-3',
    pillar: 'REVIVE',
    headline: 'Reviving spiritual passion and devotion.',
    image: ASSETS.home.communityGathering,
    alt: 'Church community gathered in worship reviving spiritual passion and devotion',
  },
  {
    id: 'slide-4',
    pillar: 'RENEW',
    headline: 'Renewing minds, communities and generations.',
    image: ASSETS.home.weekendHsmConf,
    alt: 'Generations worshipping together, renewing minds and communities',
  },
];

export interface HorizontalEventItem {
  id: string;
  imageSrc: string;
  title: string;
  description: string;
  summary: string;
  details: string[];
  ctaLabel: string;
  ctaTo: string;
}

export const HOME_HORIZONTAL_EVENTS: HorizontalEventItem[] = [
  {
    id: 'refinery-weekly-services',
    imageSrc: ASSETS.home.eventWeekly,
    title: 'Weekly Gatherings at The Refinery',
    description:
      'Sunday Bible Study at 3:00 PM and Wednesday Territorial Warfare at 4:00 PM at The Refinery, Warri.',
    summary:
      'Join the Remnant Christian Network Warri family every week for deep apostolic Bible study, fervent intercession, and life-transforming worship at our permanent site.',
    details: [
      'Sundays: 3:00 PM — Community Bible Study',
      'Wednesdays: 4:00 PM — Territorial Warfare & Prayer',
      'Location: The Refinery, Okpaka Junction, off DSC Expressway, Warri',
    ],
    ctaLabel: 'Plan Your Visit',
    ctaTo: '/visit/#the-refinery',
  },
  {
    id: '150-days-night-prayers',
    imageSrc: ASSETS.home.event5,
    title: '150 Days Night Prayers',
    description:
      'Consecrated nightly watches of intercession, travailing prayer, and spiritual alignment for Warri and the nations.',
    summary:
      'Stand in the gap with intercessors across Warri and our Prayer Hubs as we contend in nightly prayer for revival, spiritual awakening, and kingdom advancement.',
    details: [
      'Schedule: Ongoing Nightly Prayer Watches',
      'Focus: Revival, Intercession & Spiritual Alignment',
      'Participation: The Refinery, Prayer Hubs & Live Audio Stream',
    ],
    ctaLabel: 'Join Night Prayers',
    ctaTo: '/150-days-night-prayers/',
  },
  {
    id: '10-hours-of-prayers',
    imageSrc: ASSETS.home.event4,
    title: '10 Hours of Prayers',
    description:
      'An extended corporate prayer and worship convocation built around sustained intercession and prophetic ministry.',
    summary:
      'Set aside ten uninterrupted hours in God’s presence for intense worship, tongues, Word ministry, and corporate travailing alongside believers from across Delta State.',
    details: [
      'Format: 10 Continuous Hours of Corporate Prayer & Worship',
      'Location: The Refinery Auditorium, Okpaka, Warri',
      'Open To: All believers, intercessors, and Prayer Hub members',
    ],
    ctaLabel: 'View Programme Details',
    ctaTo: '/10-hours-of-prayers/',
  },
  {
    id: 'warri-conclave',
    imageSrc: ASSETS.home.event3,
    title: 'Warri Conclave',
    description:
      'Our annual apostolic gathering of sound doctrine, prophetic worship, leadership equipping, and fresh impartation.',
    summary:
      'Experience multiple days of transformative teaching, heartfelt worship, and Spirit-led ministry designed to raise mature believers and ignite territorial revival.',
    details: [
      'Frequency: Annual Multi-Day Apostolic Convocation',
      'Location: The Refinery, Okpaka Junction, Warri, Delta State',
      'Highlights: Morning Equipping Sessions & Evening Revival Meetings',
    ],
    ctaLabel: 'Explore Conclave',
    ctaTo: '/conclave/',
  },
  {
    id: 'warri-city-crusade',
    imageSrc: ASSETS.home.event2,
    title: 'Warri City Crusade & Campus Invasions',
    description:
      'City-wide evangelistic outreaches and campus revivals taking the power of the Gospel across Warri and Delta State.',
    summary:
      'Partner with us as we take the Gospel beyond our auditorium walls into streets, neighborhoods, and tertiary campuses across Warri, Sapele, Oghara, and Abraka.',
    details: [
      'Reach: Warri City, Sapele, Jeddo, Oghara & DELSU Abraka',
      'Ministry: Evangelism, Healing, Deliverance & Follow-Up Discipleship',
      'Get Involved: Volunteer with Outreach or Join a Local Prayer Hub',
    ],
    ctaLabel: 'Get Involved',
    ctaTo: '/warri-city-crusade/',
  },
];

export const HERO_CARDS: HorizontalEventItem[] = [
  {
    id: 'find-us-prayer-hubs',
    imageSrc: ASSETS.home.event1,
    title: 'Find Us and Our Prayer Hubs Near You',
    description:
      'We gather together for services each weekend at The Refinery and across our Prayer Hubs in Delta State.',
    summary:
      'Connect with the Remnant Christian Network Warri family at our permanent site, The Refinery, or join a neighborhood Prayer Hub near you across Warri, Sapele, Jeddo, Oghara, and DELSU Abraka.',
    details: [
      'The Refinery (Main Center): Okpaka Junction, off DSC Expressway, Warri',
      'Sapele Prayer Hub: Thursdays – 4:00 PM',
      'Jeddo Prayer Hub: Mondays – 4:00 PM',
      'Oghara Prayer Hub (Fridays – 4:30 PM) & DELSU Abraka Prayer Hub (Fridays – 4:00 PM)',
    ],
    ctaLabel: 'Locations',
    ctaTo: '/visit/',
  },
  {
    id: 'winepress-discipleship',
    imageSrc: ASSETS.home.eventWinepress,
    title: 'WINEPRESS',
    description:
      'School of Discipleship — raising rooted, mature believers equipped for spiritual growth and kingdom impact.',
    summary:
      'Winepress School of Discipleship is RCN Warri’s structured training ground for establishing believers in sound apostolic doctrine, spiritual maturity, and practical ministry.',
    details: [
      'Programmes: Basic Class & Advanced Class',
      'Focus: Sound Doctrine, Prayer, Spiritual Disciplines & Leadership',
      'Location: The Refinery, Okpaka Junction, Warri, Delta State',
    ],
    ctaLabel: 'JOIN SCHOOL',
    ctaTo: '/winepress-registration/',
  },
];

export interface UpcomingProgramCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  meta: string;
  ctaLabel?: string;
  to: string;
  image: string;
  alt: string;
}

export const UPCOMING_PROGRAM_STACK_CARDS: UpcomingProgramCard[] = [
  {
    id: 'warri-conclave-stack',
    badge: 'Upcoming Program • Annual Convocation',
    title: 'Warri Conclave',
    subtitle: 'Apostolic Word, Prophetic Worship & Impartation',
    meta: 'The Refinery • Okpaka Junction, Warri, Delta State',
    ctaLabel: '',
    to: '/conclave/',
    image: ASSETS.home.heroBg5,
    alt: 'Warri Conclave worship gathering with choir and stage lighting at The Refinery',
  },
  {
    id: 'ten-hours-prayer-stack',
    badge: 'Upcoming Program • Corporate Intercession',
    title: '10 Hours of Prayers',
    subtitle: 'Sustained Corporate Intercession, Worship & Spiritual Alignment',
    meta: 'The Refinery Auditorium • Open to All Believers & Prayer Hubs',
    ctaLabel: 'Join Us',
    to: '/10-hours-of-prayers/',
    image: ASSETS.home.heroBg2,
    alt: 'Full sanctuary and balcony with hands raised in prayer at RCN Warri',
  },
];

export interface BookItem {
  id: string;
  title: string;
  meta: string;
  description: string;
  buyUrl: string;
  image: string;
  alt: string;
}

export const AVAILABLE_BOOKS: BookItem[] = [
  {
    id: 'organized-religion',
    title: 'Organized Religion',
    meta: 'Published 2016 • Evang. Kesiena Esiri',
    description:
      'A candid examination of the systems believers build around God — and how structure can either carry or smother the life of the Spirit.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.organizedReligion,
    alt: 'Organized Religion book cover by Kesiena Henry Esiri, Jr',
  },
  {
    id: 'naked-flesh',
    title: 'Naked Flesh',
    meta: 'Published 2016 • Evang. Kesiena Esiri',
    description:
      'An unflinching look at desire, secrecy and the sanctification of the body — written for believers who want honesty more than they want appearances.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.nakedFlesh,
    alt: 'Naked Flesh book cover by Kesiena Henry Esiri, Jr',
  },
  {
    id: 'walk-into-a-fulfilled-life',
    title: 'Walk Into a Fulfilled Life',
    meta: 'Published 2012 • Evang. Kesiena Esiri',
    description:
      'A practical guide to purpose: discerning assignment, building character and finishing what heaven began in you.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.walkIntoAFulfilledLife,
    alt: 'Walk Into a Fulfilled Life book cover by Kesiena Henry Esiri, Jr',
  },
  {
    id: 'birthing-destiny',
    title: 'Birthing Destiny',
    meta: 'Published 2026 • Evang. Kesiena Esiri',
    description:
      'A wilderness mandate for every believer who knows they were born for more — discovering true identity and ordination in Christ beyond the noise of mediocrity and imitation.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.birthingDestiny,
    alt: 'Birthing Destiny book cover by Kesiena Henry Esiri, Jr',
  },
  {
    id: 'the-fatherless-boy',
    title: 'The Fatherless Boy',
    meta: 'Published 2026 • Evang. Kesiena Esiri',
    description:
      'A theological, hard-hitting roadmap for sons and daughters carrying the ache of a missing father — leading them into healing, restoration and true manhood in Christ.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.theFatherlessBoy,
    alt: 'The Fatherless Boy book cover by Kesiena Henry Esiri, Jr',
  },
  {
    id: 'chair-nue',
    title: 'Chair Nue',
    meta: 'Published 2016 • French Edition · Evang. Kesiena Esiri',
    description:
      'Un regard sans détour sur le désir, le secret et la sanctification du corps — écrit pour les croyants qui préfèrent l’honnêteté aux apparences.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.chairNue,
    alt: 'Chair Nue (French edition of Naked Flesh) book cover',
  },
  {
    id: 'carne-desnuda',
    title: 'Carne Desnuda',
    meta: 'Published 2016 • Spanish Edition · Evang. Kesiena Esiri',
    description:
      'Una mirada sin rodeos al deseo, el secreto y la santificación del cuerpo — escrito para creyentes que prefieren la honestidad a las apariencias.',
    buyUrl: 'https://kesienaesiri.org/books',
    image: ASSETS.books.carneDesnuda,
    alt: 'Carne Desnuda (Spanish edition of Naked Flesh) book cover',
  },
];

export interface WeekendSlide {
  id: string;
  title: string;
  meta: string;
  description: string;
  ctaLabel: string;
  to: string;
  external?: boolean;
  image: string;
  alt: string;
}

export const WEEKEND_SLIDES: WeekendSlide[] = [
  {
    id: 'rooted',
    title: 'Rooted',
    meta: 'Begins the week of Jan 10',
    description:
      'Join this 10-week small group experience designed to connect you to God, the church, and your purpose.',
    ctaLabel: 'Learn more',
    to: '/rooted/',
    image: ASSETS.home.weekendRooted,
    alt: 'Rooted cardboard testimony celebration at Mariners Church',
  },
  {
    id: 'annual-read',
    title: 'Annual Read 2027',
    meta: 'Everyday Gospel by Paul David Tripp',
    description:
      'Read through Scripture together as a church family in 2027 with our custom Mariners edition of Everyday Gospel.',
    ctaLabel: 'Buy now',
    to: 'https://shop.marinerschurch.org/collections/annual-read-2027/products/annual-read-2027-everyday-gospel',
    external: true,
    image: ASSETS.home.weekendAnnualRead,
    alt: 'Everyday Gospel Annual Read 2027 hardcover book',
  },
  {
    id: 'holiday-kickoff',
    title: 'Holiday Season Kickoff',
    meta: 'December 5 or 6',
    description:
      'Celebrate the start of the holiday season with festive fun for your whole family after select services at all our locations!',
    ctaLabel: 'Plan your visit',
    to: '/visit/',
    image: ASSETS.home.weekendTreeLighting,
    alt: 'Irvine Tree Lighting holiday celebration on the patio',
  },
  {
    id: 'hsm-conf',
    title: 'HSM Conference',
    meta: 'Winter 2027 • High School Ministry',
    description:
      'An unforgettable weekend for high school students to encounter Jesus, build lasting friendships, and worship together.',
    ctaLabel: 'Learn more',
    to: '/youth-night/',
    image: ASSETS.home.weekendHsmConf,
    alt: 'HSM Conference 2027 banner',
  },
];

export interface LoopMorphSlide {
  id: string;
  heading: string;
  body: string;
}

export const LOOP_MORPH_SLIDES: LoopMorphSlide[] = [
  {
    id: 'get-involved',
    heading: 'Get Involved',
    body: 'Step into vibrant fellowship at Remnant Christian Network Warri. Join a Prayer Hub near you, enroll in Winepress School of Discipleship, and serve alongside believers committed to spiritual maturity and kingdom impact.',
  },
  {
    id: 'get-scheduled',
    heading: 'Get Scheduled',
    body: 'Stay aligned with our weekly and seasonal gatherings — from Sunday Bible Study and Wednesday Territorial Warfare to 150 Days Night Prayers, 10 Hours of Prayers, Conclave, and Campus Invasions.',
  },
  {
    id: 'get-blessed',
    heading: 'Get Blessed',
    body: 'Encounter the transforming power of the Gospel through live worship, sound apostolic teaching, and fervent prayer that revive spiritual passion and renew minds, families, communities, and generations.',
  },
];

export interface LoopStage {
  id: string;
  title: string;
  color: string;
  scripture: string;
  description: string;
  ctaLabel: string;
  ctaTo: string;
  photo: string;
  photoPosition?: string;
  icon: string;
  collagePhotos: string[];
}

export const LOOP_STAGES: LoopStage[] = [
  {
    id: 'follow',
    title: 'Follow Jesus',
    color: '#3364a0',
    scripture: 'Mark 8:34, Hebrews 12:1-2',
    description:
      'Mariners Church is a community of ordinary people from all walks of life, courageously trusting Jesus to do the extraordinary. Simply put, we’re trusting Him to do what we can’t—heal, transform, renew, forgive, provide, and sustain. We encourage you to check out one of our weekend services, where you’ll see the mission and values of Mariners on display. God is moving in our church community, awakening people to His love, and calling them to action. We’d love for you to be part of it!',
    ctaLabel: 'Plan a Visit',
    ctaTo: '/visit/',
    photo: ASSETS.home.dialHome21,
    photoPosition: 'center top',
    icon: ASSETS.home.loopFollowIcon,
    collagePhotos: [
      ASSETS.home.heroSlide1,
      ASSETS.home.heroSlide2,
      ASSETS.home.loopFollowPhoto,
      ASSETS.home.storyLaurie,
      ASSETS.home.communityGathering,
      ASSETS.home.weekendRooted,
    ],
  },
  {
    id: 'grow',
    title: 'Grow Together',
    color: '#9ec73f',
    scripture: 'Hebrews 10:24-25, 1 John 1:7',
    description:
      'We were never meant to walk through life alone. God designed us to grow in our faith alongside others—encouraging, challenging, and sharpening one another in authentic community. Through Rooted, Life Groups, and equipping courses, you can build lasting friendships centered on Jesus.',
    ctaLabel: 'Join a Group',
    ctaTo: '/join-a-group/',
    photo: ASSETS.home.dialHome14,
    photoPosition: 'center top',
    icon: ASSETS.home.loopGrowIcon,
    collagePhotos: [
      ASSETS.home.loopGrowPhoto,
      ASSETS.home.weekendRooted,
      ASSETS.home.storyFernyOmar,
      ASSETS.home.storyShirley,
      ASSETS.home.communityGathering,
      ASSETS.home.heroSlide2,
    ],
  },
  {
    id: 'serve',
    title: 'Serve One Another',
    color: '#39a1b1',
    scripture: '1 Peter 4:10, Galatians 6:10',
    description:
      'God has uniquely gifted every follower of Jesus to build up the church and love others well. Whether welcoming guests on the patio, investing in kids and students, leading a group, or praying with someone in need, serving turns faith into action.',
    ctaLabel: 'Learn More',
    ctaTo: '/volunteer-at-mariners/',
    photo: ASSETS.home.dialHome20,
    photoPosition: 'right center',
    icon: ASSETS.home.loopServeIcon,
    collagePhotos: [
      ASSETS.home.loopServePhoto,
      ASSETS.home.storyMark,
      ASSETS.home.storyShirley,
      ASSETS.home.weekendTreeLighting,
      ASSETS.home.heroSlide1,
      ASSETS.home.loopChangePhoto,
    ],
  },
  {
    id: 'change',
    title: 'Change The World',
    color: '#e46c63',
    scripture: 'Jeremiah 29:7, Isaiah 58:6-9, Acts 1:8',
    description:
      'As Jesus transforms us, He sends us out to seek the good of our cities and the nations. Through Local Outreach, Lighthouse Community Centers, Food Pantries, Global Faith Adventures, and church planting, we partner with God to bring hope where it is needed most.',
    ctaLabel: 'Get Involved',
    ctaTo: '/about-outreach/',
    photo: ASSETS.home.dialHome10,
    photoPosition: 'center center',
    icon: ASSETS.home.loopChangeIcon,
    collagePhotos: [
      ASSETS.home.loopChangePhoto,
      ASSETS.home.loopServePhoto,
      ASSETS.home.communityGathering,
      ASSETS.home.storyMark,
      ASSETS.home.heroSlide2,
      ASSETS.home.storyFernyOmar,
    ],
  },
];

export interface StoryItem {
  slug: string;
  kicker: string;
  quote: string;
  fullText: string;
  duration: string;
  congregation: string;
  image: string;
}

export const STORIES: StoryItem[] = [
  {
    slug: 'lauries-story-hope-transformation-through-jesus',
    kicker: 'Laurie’s Story | Hope & Transformation through Jesus',
    quote:
      '“Today, I wake up in prayer. I know I have something bigger than me that I can lean on and rely on.”…',
    fullText:
      'After walking through seasons of deep uncertainty and grief, Laurie stepped into Mariners Church looking for hope. Through Rooted and the faithful prayers of her Life Group, she discovered a living relationship with Jesus that reshaped her mornings, her family, and her outlook on life.',
    duration: '03:42',
    congregation: 'Irvine',
    image: ASSETS.home.storyLaurie,
  },
  {
    slug: 'shirleys-story-following-gods-calling',
    kicker: 'Shirley’s Story | Following God’s Calling',
    quote:
      '“In the midst of serving there, that feeling in my heart, that deadness in my heart that I was going through—I feel…',
    fullText:
      'When Shirley felt spiritually dry and disconnected, a simple invitation to serve alongside outreach volunteers sparked unexpected renewal. As she poured out love for her neighbors, God restored joy and purpose to her own heart.',
    duration: '03:18',
    congregation: 'Huntington Beach',
    image: ASSETS.home.storyShirley,
  },
  {
    slug: 'marks-story-finding-peace-in-jesus',
    kicker: 'Mark’s Story | Finding Peace in Jesus',
    quote:
      '“In my old life, there was no peace. In my new life, there is—He gives me grace each and every day.” Mark…',
    fullText:
      'Mark carried years of regret and restlessness before connecting with Care & Recovery and a brotherhood of men at Mariners. Today, surrounded by grace and accountability, he testifies to the daily peace found in Christ.',
    duration: '04:05',
    congregation: 'Anaheim',
    image: ASSETS.home.storyMark,
  },
  {
    slug: 'ferny-omars-story',
    kicker: 'Ferny & Omar’s Story | Finding Home & Purpose',
    quote:
      'Ferny and Omar both put their trust in Jesus while attending a church together in Orange County. After their church closed its…',
    fullText:
      'After their longtime church closed its doors, Ferny and Omar prayed for a place where they could grow and serve together. At Mariners, they found a welcoming community and stepped into hosting neighbors right in their living room.',
    duration: '03:54',
    congregation: 'Santa Ana',
    image: ASSETS.home.storyFernyOmar,
  },
];

export const INSTAGRAM_POSTS = [
  {
    id: 'ig-1',
    area: 'one',
    image: ASSETS.home.ig1,
    href: 'https://www.instagram.com/reel/DgiHHVuT7-S/',
    type: 'video' as const,
    caption: 'Weekend invitation from Pastor Eric Geiger',
  },
  {
    id: 'ig-2',
    area: 'two',
    image: ASSETS.home.ig2,
    href: 'https://www.instagram.com/p/DgdzRBdGE4x/',
    type: 'carousel' as const,
    caption: 'Merry & Bright — Sun, Dec 6',
  },
  {
    id: 'ig-3',
    area: 'three',
    image: ASSETS.home.ig3,
    href: 'https://www.instagram.com/p/Dgdx-0QjzCg/',
    type: 'carousel' as const,
    caption: 'Tree Lighting Saturday Dec 5 at Irvine',
  },
  {
    id: 'ig-4',
    area: 'four',
    image: ASSETS.home.ig4,
    href: 'https://www.instagram.com/reel/DgbM0-AATLJ/',
    type: 'video' as const,
    caption: 'Giving Tuesday — Seeking the good of our cities',
  },
  {
    id: 'ig-5',
    area: 'five',
    image: ASSETS.home.ig5,
    href: 'https://www.instagram.com/p/Dga4vKbklgL/',
    type: 'carousel' as const,
    caption: 'Shocking Christmas Series begins Dec 3, 5 & 6',
  },
  {
    id: 'ig-6',
    area: 'six',
    image: ASSETS.home.ig6,
    href: 'https://www.instagram.com/p/DgNhAS-G4PR/',
    type: 'carousel' as const,
    caption: 'Moments from weekend worship across Southern California',
  },
  {
    id: 'ig-7',
    area: 'seven',
    image: ASSETS.home.ig7,
    href: 'https://www.instagram.com/reel/DgJEJTNB3dQ/',
    type: 'video' as const,
    caption: 'Highlights from Mariners Church',
  },
];

export interface MessageItem {
  id: string;
  title: string;
  speaker: string;
  date: string;
  duration: string;
  scripture: string;
  summary: string;
}

export interface SeriesItem {
  slug: string;
  title: string;
  subtitle: string;
  book: string;
  dateRange: string;
  image: string;
  accentColor: string;
  messages: MessageItem[];
}

export const BIBLE_BOOKS = [
  'Revelation',
  'Luke',
  'Numbers',
  'Ecclesiastes',
  'Romans',
  'Psalms',
  'John',
  'Hebrews',
  'Acts',
];

export const SERIES_ARCHIVE: SeriesItem[] = [
  {
    slug: 'shocking-christmas',
    title: 'Shocking Christmas',
    subtitle: 'Series Begins Dec 3, 5 & 6',
    book: 'Luke',
    dateRange: 'December 2026',
    image: ASSETS.home.shockingChristmasBanner,
    accentColor: '#1a374f',
    messages: [
      {
        id: 'sc-1',
        title: 'The Shock of His Arrival',
        speaker: 'Eric Geiger',
        date: 'December 6, 2026',
        duration: '41:12',
        scripture: 'Luke 2:1-14',
        summary:
          'Why the Creator of the universe chose a humble manger—and how His arrival interrupts our fear with overwhelming joy.',
      },
      {
        id: 'sc-2',
        title: 'The Shock of His Peace',
        speaker: 'Eric Geiger',
        date: 'December 13, 2026',
        duration: '39:45',
        scripture: 'Isaiah 9:6-7',
        summary:
          'Discovering the unshakable peace of Christ in the middle of anxious seasons.',
      },
      {
        id: 'sc-3',
        title: 'Christmas at Mariners',
        speaker: 'Eric Geiger',
        date: 'December 24, 2026',
        duration: '36:20',
        scripture: 'John 1:1-14',
        summary:
          'A candlelight celebration of the Light that darkness can never overcome.',
      },
    ],
  },
  {
    slug: 'revelation',
    title: 'Revelation',
    subtitle: 'The Comfort and Hope Jesus Brings',
    book: 'Revelation',
    dateRange: 'September – November 2026',
    image: ASSETS.home.heroSlide1,
    accentColor: '#5c2d16',
    messages: [
      {
        id: 'rev-1',
        title: 'Jesus will begin a better beginning',
        speaker: 'Christine Caine',
        date: 'November 29, 2026',
        duration: '43:18',
        scripture: 'Revelation 21:1-5',
        summary:
          'In the closing chapters of Scripture, Jesus promises to wipe away every tear and make all things new. Live today in the confidence of His promised future.',
      },
      {
        id: 'rev-2',
        title: 'The King Returns in Victory',
        speaker: 'Eric Geiger',
        date: 'November 22, 2026',
        duration: '42:05',
        scripture: 'Revelation 19:11-16',
        summary:
          'Standing firm when culture shakes because the Lamb who was slain reigns forever.',
      },
      {
        id: 'rev-3',
        title: 'Worship Around the Throne',
        speaker: 'Eric Geiger',
        date: 'November 15, 2026',
        duration: '40:50',
        scripture: 'Revelation 4–5',
        summary:
          'Lifting our eyes above earthly chaos to behold the throne of God.',
      },
    ],
  },
  {
    slug: 'when-life-doesnt-make-sense',
    title: "When Life Doesn't Make Sense",
    subtitle: 'Trusting God in the Waiting',
    book: 'Psalms',
    dateRange: 'August 2026',
    image: ASSETS.home.loopFollowPhoto,
    accentColor: '#3364a0',
    messages: [
      {
        id: 'wl-1',
        title: 'Honest Lament, Anchored Hope',
        speaker: 'Eric Geiger',
        date: 'August 23, 2026',
        duration: '38:55',
        scripture: 'Psalm 42',
        summary: 'Bringing our unanswered questions honestly before a compassionate God.',
      },
    ],
  },
  {
    slug: 'numbers',
    title: 'Numbers',
    subtitle: 'Faithful in the Wilderness',
    book: 'Numbers',
    dateRange: 'May – July 2026',
    image: ASSETS.home.loopChangePhoto,
    accentColor: '#8d5b34',
    messages: [
      {
        id: 'num-1',
        title: 'The Lord Bless You and Keep You',
        speaker: 'Eric Geiger',
        date: 'July 19, 2026',
        duration: '41:04',
        scripture: 'Numbers 6:22-27',
        summary: 'Seeing God’s unfailing covenant presence even in wilderness detours.',
      },
    ],
  },
  {
    slug: 'easter-2026',
    title: 'Easter 2026',
    subtitle: 'He Is Risen Indeed',
    book: 'John',
    dateRange: 'April 2026',
    image: ASSETS.home.heroSlide2,
    accentColor: '#39a1b1',
    messages: [
      {
        id: 'eas-1',
        title: 'Alive Forevermore',
        speaker: 'Eric Geiger',
        date: 'April 5, 2026',
        duration: '39:12',
        scripture: 'John 20:1-18',
        summary: 'Why the empty tomb changes everything about our past, present, and eternity.',
      },
    ],
  },
  {
    slug: 'ecclesiastes',
    title: 'Ecclesiastes',
    subtitle: 'Finding Meaning Under the Sun',
    book: 'Ecclesiastes',
    dateRange: 'February – March 2026',
    image: ASSETS.home.loopGrowPhoto,
    accentColor: '#2e421f',
    messages: [
      {
        id: 'ecc-1',
        title: 'A Time for Everything',
        speaker: 'Eric Geiger',
        date: 'March 15, 2026',
        duration: '42:30',
        scripture: 'Ecclesiastes 3:1-11',
        summary: 'Receiving every season of life as a gift from the One who sets eternity in our hearts.',
      },
    ],
  },
  {
    slug: 'romans',
    title: 'Romans',
    subtitle: 'The Power of the Gospel',
    book: 'Romans',
    dateRange: 'Fall 2025',
    image: ASSETS.home.weekendRooted,
    accentColor: '#1a374f',
    messages: [
      {
        id: 'rom-1',
        title: 'More Than Conquerors',
        speaker: 'Eric Geiger',
        date: 'November 9, 2025',
        duration: '44:10',
        scripture: 'Romans 8:31-39',
        summary: 'Nothing in all creation can separate us from the love of God in Christ Jesus.',
      },
    ],
  },
  {
    slug: 'acts',
    title: 'Acts',
    subtitle: 'Fearlessly Changing the World',
    book: 'Acts',
    dateRange: 'Summer 2025',
    image: ASSETS.home.communityGathering,
    accentColor: '#e46c63',
    messages: [
      {
        id: 'act-1',
        title: 'Witnesses to the Ends of the Earth',
        speaker: 'Eric Geiger',
        date: 'July 6, 2025',
        duration: '40:15',
        scripture: 'Acts 1:1-8',
        summary: 'Empowered by the Holy Spirit to love our neighbors and carry the gospel everywhere.',
      },
    ],
  },
];

export interface EventItem {
  id: string;
  title: string;
  category: string;
  location: string;
  schedule: string;
  description: string;
  image: string;
  featured?: boolean;
}

export const EVENT_CATEGORIES = [
  'All Categories',
  'Outreach',
  'Holiday & Christmas',
  'Community & Groups',
  'Kids & Family',
  'Youth',
  'Young Adults',
  'Marriage',
  'Care & Recovery',
  'Special Needs',
  'Worship',
];

export const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-1',
    title: 'Costa Mesa Homelessness Outreach',
    category: 'Outreach',
    location: 'Irvine',
    schedule: 'Once at 12/5/2026 7:30 AM @ Irvine',
    description:
      'Partner with our Local Outreach team to serve hot breakfast, distribute winter essentials, and build relationships with our unhoused neighbors in Costa Mesa.',
    image: ASSETS.home.loopChangePhoto,
  },
  {
    id: 'evt-2',
    title: 'Global Neighbors Christmas Party – Anaheim',
    category: 'Outreach',
    location: 'Anaheim',
    schedule: 'Once at 12/12/2026 10:00 AM @ Anaheim',
    description:
      'Celebrate Christmas alongside refugee and immigrant families in Orange County with crafts, gifts, food, and warm hospitality.',
    image: ASSETS.home.loopServePhoto,
  },
  {
    id: 'evt-3',
    title: 'Tree Lighting & Holiday Season Kickoff',
    category: 'Holiday & Christmas',
    location: 'Irvine',
    schedule: 'Once at 12/5/2026 5:30 PM @ Irvine',
    description:
      'Join us for the 5:30p service and head out to the patio afterward for hot cocoa, snow play, live carols, and the lighting of our Christmas tree!',
    image: ASSETS.home.weekendTreeLighting,
    featured: true,
  },
  {
    id: 'evt-4',
    title: 'Saturday Night at Mariners: A Charlie Brown Christmas',
    category: 'Holiday & Christmas',
    location: 'Irvine',
    schedule: 'Weekly: Saturdays at 5:30 PM @ Irvine',
    description:
      'Festive family movie and jazz music evening on the Irvine patio following our Saturday night service.',
    image: ASSETS.home.shockingChristmasBanner,
    featured: true,
  },
  {
    id: 'evt-5',
    title: 'Marriage Matters',
    category: 'Marriage',
    location: 'Irvine',
    schedule: 'Monthly: First Friday at 6:30 PM @ Irvine',
    description:
      'An encouraging night for married and engaged couples to laugh, connect around tables, and strengthen their relationship on biblical truth.',
    image: ASSETS.home.storyFernyOmar,
    featured: true,
  },
  {
    id: 'evt-6',
    title: 'Kids Choir at Mariners',
    category: 'Kids & Family',
    location: 'Irvine',
    schedule: 'Weekly: Wednesdays at 5:00 PM @ Irvine',
    description:
      'Kids in grades 1–5 learn joyful worship songs and prepare to lead our church family during special holiday services.',
    image: ASSETS.home.communityGathering,
  },
  {
    id: 'evt-7',
    title: 'Christmas Gift Sorting Serves',
    category: 'Outreach',
    location: 'Mission Viejo',
    schedule: 'Once at 12/13/2026 1:00 PM @ Mission Viejo',
    description:
      'Help sort and wrap thousands of donated Christmas toys for partner schools and Lighthouse Community Centers across Southern California.',
    image: ASSETS.home.loopServePhoto,
  },
  {
    id: 'evt-8',
    title: 'Prison Ministry: Angel Tree Christmas Party',
    category: 'Outreach',
    location: 'Santa Ana',
    schedule: 'Once at 12/19/2026 9:00 AM @ Santa Ana',
    description:
      'Bring joy and tangible love to children of incarcerated parents through Angel Tree gifts, games, and a festive family celebration.',
    image: ASSETS.home.storyMark,
  },
  {
    id: 'evt-9',
    title: 'Special Needs Worship for Teens & Adults',
    category: 'Special Needs',
    location: 'Irvine',
    schedule: 'Weekly: Sundays at 10:00 AM @ Irvine',
    description:
      'A joyful, sensory-friendly worship and community gathering designed specifically for teens and adults with special needs.',
    image: ASSETS.home.storyLaurie,
  },
  {
    id: 'evt-10',
    title: 'Rooted Winter Launch',
    category: 'Community & Groups',
    location: 'Huntington Beach',
    schedule: 'Begins 1/10/2027 @ All Locations',
    description:
      'A 10-week discipleship experience designed to connect you to God, the church, and your purpose alongside 10–12 new friends.',
    image: ASSETS.home.weekendRooted,
  },
  {
    id: 'evt-11',
    title: 'Thursday Nights Young Adults Worship',
    category: 'Young Adults',
    location: 'Anaheim',
    schedule: 'Weekly: Thursdays at 7:00 PM @ Anaheim',
    description:
      'Young adults in their 20s and 30s gather for worship, practical biblical teaching, and authentic community.',
    image: ASSETS.home.heroSlide1,
  },
  {
    id: 'evt-12',
    title: 'HSM Winter Conference 2027',
    category: 'Youth',
    location: 'Oceanside',
    schedule: 'Once at 2/12/2027 5:00 PM @ Oceanside',
    description:
      'High school students from every Mariners congregation come together for worship, small groups, and unforgettable fun.',
    image: ASSETS.home.weekendHsmConf,
  },
];

export interface StaffMember {
  id: string;
  name: string;
  position: string;
  congregation: string;
  bio: string;
  image: string;
  large?: boolean;
}

export const LEADERSHIP_TEAM: StaffMember[] = [
  {
    id: 'evang-kesiena-esiri',
    name: 'Evang. Kesiena Esiri',
    position: 'Point Man',
    congregation: 'RCN Warri',
    bio: 'Evang. Kesiena Esiri is the Point-Man of RCN Warri, a preacher of God’s Word who is deeply committed to seeing Christians live the supernatural life naturally. He is the host of "The Conclave" and author of Organized Religion.',
    image: ASSETS.about.pastorKesiena,
    large: true,
  },
  {
    id: 'tracy-esiri',
    name: 'Pastor Tracy Esiri',
    position: 'Pastor',
    congregation: 'RCN Warri',
    bio: 'Pastor Tracy Esiri is the wife of the Point Man of Remnant Christian Network, Warri, serving faithfully in shepherding, prayer, and nurturing believers into spiritual maturity.',
    image: ASSETS.about.pastorTracy,
    large: true,
  },
  {
    id: 'goodluck-oyenuwe',
    name: 'Pastor Goodluck Oyenuwe',
    position: 'Pastor',
    congregation: 'RCN Warri',
    bio: 'Pastor Goodluck Oyenuwe serves on the Pastoral Team of Remnant Christian Network Warri, laboring in sound apostolic doctrine, corporate intercession, and practical discipleship.',
    image: ASSETS.about.pastorGoodluck,
    large: true,
  },
  {
    id: 'oghenemine-akokevwo',
    name: 'Pastor Oghenemine Akokevwo',
    position: 'Pastor',
    congregation: 'RCN Warri',
    bio: 'Pastor Oghenemine Akokevwo serves on the Pastoral Team of Remnant Christian Network Warri, equipping believers across Warri and tertiary campuses in Bible study, fervent prayer, and Kingdom witness.',
    image: ASSETS.about.pastorOghenemine,
  },
  {
    id: 'obaro-sowho',
    name: 'Minister Obaro Sowho',
    position: 'Minister',
    congregation: 'RCN Warri',
    bio: 'Minister Obaro Sowho serves as a Minister at Remnant Christian Network Warri, advancing the ministry’s tripod culture of intercession, evangelism, and discipleship.',
    image: ASSETS.about.ministerObaro,
  },
];
