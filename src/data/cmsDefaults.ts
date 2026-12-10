import { ASSETS } from './assets';
import {
  AVAILABLE_BOOKS,
  HERO_BACKGROUNDS,
  HERO_SLIDES,
  HOME_HORIZONTAL_EVENTS,
  INSTAGRAM_POSTS,
  LOOP_MORPH_SLIDES,
  LOOP_STAGES,
  SIDEBAR_ROUTE_ENTRIES,
  STORIES,
  UPCOMING_PROGRAM_STACK_CARDS,
} from './siteData';
import { CmsContentState, CmsMediaAsset, CmsPageItem } from '../types/cms';

export const CMS_SCHEMA_VERSION = 1;

export const BUILTIN_PROJECT_MEDIA: CmsMediaAsset[] = [
  // Shared / Branding
  { id: 'asset-logo-dark', name: 'RCN Warri Logo (Dark)', url: ASSETS.shared.logoDark, category: 'Brand & Logos', alt: 'RCN Warri Dark Logo', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-logo-light', name: 'RCN Warri Logo (Light)', url: ASSETS.shared.logoLight, category: 'Brand & Logos', alt: 'RCN Warri Light Logo', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-campus-map', name: 'Campus Map', url: ASSETS.shared.campusMap, category: 'Brand & Logos', alt: 'Location Map', uploadedAt: '2026-12-06', source: 'project' },
  // Hero
  { id: 'asset-hero-1', name: 'Hero Worship 1', url: ASSETS.home.heroBg1, category: 'Hero', alt: 'Worship gathering illuminated by warm golden stage lights', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-hero-2', name: 'Hero Worship 2', url: ASSETS.home.heroBg2, category: 'Hero', alt: 'Congregation lifting hands in worship and prayer', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-hero-3', name: 'Hero Sanctuary 3', url: ASSETS.home.heroBg3, category: 'Hero', alt: 'Full church sanctuary gathered together', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-hero-5', name: 'Hero Choir 5', url: ASSETS.home.heroBg5, category: 'Hero', alt: 'Choir and congregation praising together', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-hero-6', name: 'Hero Celebration 6', url: ASSETS.home.heroBg6, category: 'Hero', alt: 'Joyful worship celebration with choir', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-hero-7', name: 'Hero Praise 7', url: ASSETS.home.heroBg7, category: 'Hero', alt: 'Worshippers celebrating in praise', uploadedAt: '2026-12-06', source: 'project' },
  // Events & Programs
  { id: 'asset-event-weekly', name: 'Weekly Gatherings', url: ASSETS.home.eventWeekly, category: 'Events & Programs', alt: 'Weekly gatherings at The Refinery', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-event-winepress', name: 'Winepress School', url: ASSETS.home.eventWinepress, category: 'Events & Programs', alt: 'Winepress School of Discipleship', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-event-1', name: 'The Refinery Center', url: ASSETS.home.event1, category: 'Events & Programs', alt: 'The Refinery Warri', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-event-2', name: 'City Crusade & Invasions', url: ASSETS.home.event2, category: 'Events & Programs', alt: 'Warri City Crusade', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-event-3', name: 'Warri Conclave', url: ASSETS.home.event3, category: 'Events & Programs', alt: 'Warri Conclave', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-event-4', name: '10 Hours of Prayers', url: ASSETS.home.event4, category: 'Events & Programs', alt: '10 Hours of Prayers', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-event-5', name: '150 Days Night Prayers', url: ASSETS.home.event5, category: 'Events & Programs', alt: '150 Days Night Prayers', uploadedAt: '2026-12-06', source: 'project' },
  // About & Leadership
  { id: 'asset-about-hero', name: 'Who We Are Hero', url: ASSETS.about.whoWeAreHero, category: 'About & Ministry', alt: 'RCN Warri Who We Are', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-marching', name: 'Marching Orders', url: ASSETS.about.marchingOrders, category: 'About & Ministry', alt: 'Our Marching Orders', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-culture', name: 'Culture & Values', url: ASSETS.about.cultureValues, category: 'About & Ministry', alt: 'Culture and Values', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-prayer', name: 'Prayer Banner', url: ASSETS.about.prayerBanner, category: 'About & Ministry', alt: 'Corporate Prayer Banner', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-conclave', name: 'Conclave Ministry', url: ASSETS.about.conclave, category: 'About & Ministry', alt: 'Warri Conclave', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-crusade', name: 'Warri Crusade', url: ASSETS.about.crusade, category: 'About & Ministry', alt: 'Warri City Crusade', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-campus', name: 'Campus Invasion', url: ASSETS.about.campusInvasion, category: 'About & Ministry', alt: 'Campus Invasions', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-bible', name: 'Bible Study', url: ASSETS.about.bibleStudy, category: 'About & Ministry', alt: 'Sunday Bible Study', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-about-warfare', name: 'Territorial Warfare', url: ASSETS.about.territorialWarfare, category: 'About & Ministry', alt: 'Wednesday Territorial Warfare', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-pastor-kesiena', name: 'Evang. Kesiena Esiri', url: ASSETS.about.pastorKesiena, category: 'About & Ministry', alt: 'Evang. Kesiena Esiri', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-pastor-tracy', name: 'Pastor Tracy Esiri', url: ASSETS.about.pastorTracy, category: 'About & Ministry', alt: 'Pastor Tracy Esiri', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-pastor-goodluck', name: 'Pastor Goodluck Oyenuwe', url: ASSETS.about.pastorGoodluck, category: 'About & Ministry', alt: 'Pastor Goodluck Oyenuwe', uploadedAt: '2026-12-06', source: 'project' },
  // Books
  { id: 'asset-book-org', name: 'Organized Religion', url: ASSETS.books.organizedReligion, category: 'Books', alt: 'Organized Religion book cover', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-book-naked', name: 'Naked Flesh', url: ASSETS.books.nakedFlesh, category: 'Books', alt: 'Naked Flesh book cover', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-book-walk', name: 'Walk Into a Fulfilled Life', url: ASSETS.books.walkIntoAFulfilledLife, category: 'Books', alt: 'Walk Into a Fulfilled Life book cover', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-book-birth', name: 'Birthing Destiny', url: ASSETS.books.birthingDestiny, category: 'Books', alt: 'Birthing Destiny book cover', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-book-fatherless', name: 'The Fatherless Boy', url: ASSETS.books.theFatherlessBoy, category: 'Books', alt: 'The Fatherless Boy book cover', uploadedAt: '2026-12-06', source: 'project' },
  // Home, Banners, Testimonies & Social
  { id: 'asset-give-desktop', name: 'Give Banner (Desktop)', url: ASSETS.home.giveBannerDesktop, category: 'Banners & Home', alt: 'Give Now Banner', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-give-mobile', name: 'Give Banner (Mobile)', url: ASSETS.home.giveBannerMobile, category: 'Banners & Home', alt: 'Give Now Mobile Banner', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-christmas-banner', name: 'Featured Series Banner', url: ASSETS.home.shockingChristmasBanner, category: 'Banners & Home', alt: 'Featured Program Banner', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-messages-hero', name: 'Messages Hero Banner', url: ASSETS.messages.heroBanner, category: 'Banners & Home', alt: 'RCN Warri Messages', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-loop-1', name: 'Loop Dial Photo 1', url: ASSETS.home.dialHome21, category: 'Loop & Dial', alt: 'Follow Jesus dial photo', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-loop-2', name: 'Loop Dial Photo 2', url: ASSETS.home.dialHome14, category: 'Loop & Dial', alt: 'Grow Together dial photo', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-loop-3', name: 'Loop Dial Photo 3', url: ASSETS.home.dialHome20, category: 'Loop & Dial', alt: 'Serve One Another dial photo', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-loop-4', name: 'Loop Dial Photo 4', url: ASSETS.home.dialHome10, category: 'Loop & Dial', alt: 'Change The World dial photo', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-story-1', name: 'Testimony Cover 1', url: ASSETS.home.storyLaurie, category: 'Testimonies & Social', alt: 'Testimony thumbnail 1', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-story-2', name: 'Testimony Cover 2', url: ASSETS.home.storyShirley, category: 'Testimonies & Social', alt: 'Testimony thumbnail 2', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-story-3', name: 'Testimony Cover 3', url: ASSETS.home.storyMark, category: 'Testimonies & Social', alt: 'Testimony thumbnail 3', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-story-4', name: 'Testimony Cover 4', url: ASSETS.home.storyFernyOmar, category: 'Testimonies & Social', alt: 'Testimony thumbnail 4', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-1', name: 'Social Gallery 1', url: ASSETS.home.ig1, category: 'Testimonies & Social', alt: 'Social feed 1', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-2', name: 'Social Gallery 2', url: ASSETS.home.ig2, category: 'Testimonies & Social', alt: 'Social feed 2', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-3', name: 'Social Gallery 3', url: ASSETS.home.ig3, category: 'Testimonies & Social', alt: 'Social feed 3', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-4', name: 'Social Gallery 4', url: ASSETS.home.ig4, category: 'Testimonies & Social', alt: 'Social feed 4', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-5', name: 'Social Gallery 5', url: ASSETS.home.ig5, category: 'Testimonies & Social', alt: 'Social feed 5', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-6', name: 'Social Gallery 6', url: ASSETS.home.ig6, category: 'Testimonies & Social', alt: 'Social feed 6', uploadedAt: '2026-12-06', source: 'project' },
  { id: 'asset-ig-7', name: 'Social Gallery 7', url: ASSETS.home.ig7, category: 'Testimonies & Social', alt: 'Social feed 7', uploadedAt: '2026-12-06', source: 'project' },
];

function buildDefaultPages(): CmsPageItem[] {
  const now = '2026-12-09T00:00:00.000Z';

  const corePages: CmsPageItem[] = [
    {
      id: 'page-home',
      slug: '',
      type: 'core',
      status: 'published',
      kicker: 'Homepage',
      title: 'Remnant Christian Network Warri',
      subtitle:
        'Striving towards the rebirth of Apostolic Christianity, restore the prayer commission of the church — Matthew 21:13',
      heroImage: ASSETS.home.heroBg1,
      body: [
        'Welcome to Remnant Christian Network Warri. Control every section, carousel, announcement, and post shown on the homepage from Website Admin.',
      ],
      seoTitle:
        'RCNWARRI - "Striving towards the rebirth of Apostolic Christianity, restore the prayer commission of the church" Matthew 21:13',
      seoDescription:
        'Remnant Christian Network Warri (RCNWARRI) - "Striving towards the rebirth of Apostolic Christianity, restore the prayer commission of the church" Matthew 21:13',
      updatedAt: now,
    },
    {
      id: 'page-about',
      slug: 'about-rcn-warri',
      type: 'core',
      status: 'published',
      kicker: 'Who We Are',
      title: 'About RCN Warri',
      subtitle: 'Our mandate, marching orders, culture, pastoral team, and core values.',
      heroImage: ASSETS.about.whoWeAreHero,
      body: [
        'Remnant Christian Network Warri is committed to the rebirth of Apostolic Christianity and restoring the prayer commission of the Church.',
      ],
      updatedAt: now,
    },
    {
      id: 'page-visit',
      slug: 'visit',
      type: 'core',
      status: 'published',
      kicker: 'Locate Us',
      title: 'Plan a Visit & Prayer Hubs',
      subtitle: 'Join us at The Refinery, Warri or connect with a Prayer Hub across Delta State.',
      heroImage: ASSETS.home.event1,
      body: [
        'Gather with us weekly at The Refinery, by Okpaka Junction, off DSC Expressway, Warri, or connect with our Prayer Hubs in Sapele, Jeddo, Oghara, and DELSU Abraka.',
      ],
      updatedAt: now,
    },
    {
      id: 'page-messages',
      slug: 'messages',
      type: 'core',
      status: 'published',
      kicker: 'Word Ministry',
      title: 'Messages & Sermon Series',
      subtitle: 'Audio messages, video teachings, YouTube archives, and live Mixlr broadcasts.',
      heroImage: ASSETS.messages.heroBanner,
      body: [
        'Access apostolic teachings, Bible studies, and prophetic messages from Evang. Kesiena Esiri and ministers of RCN Warri.',
      ],
      updatedAt: now,
    },
    {
      id: 'page-testimonies',
      slug: 'testimonies',
      type: 'core',
      status: 'published',
      kicker: 'Our Testimonies',
      title: 'Our Testimonies',
      subtitle:
        'Real testimonies of believers at Remnant Christian Network Warri encountering the hope, grace, and transforming power of Jesus.',
      heroImage: ASSETS.home.storyLaurie,
      body: [
        'Read and watch inspiring testimonies of healing, salvation, transformation, and answered prayer from across our church family.',
      ],
      updatedAt: now,
    },
    {
      id: 'page-posts',
      slug: 'posts',
      type: 'core',
      status: 'published',
      kicker: 'RCN Warri Journal',
      title: 'Posts & Ministry Updates',
      subtitle: 'Latest news, apostolic reflections, outreach reports, and prayer bulletins.',
      heroImage: ASSETS.about.prayerBanner,
      body: [
        'Stay informed with official articles, teaching recaps, and ministry updates published by the RCN Warri team.',
      ],
      updatedAt: now,
    },
    {
      id: 'page-give',
      slug: 'give',
      type: 'core',
      status: 'published',
      kicker: 'Generosity & Kingdom Partnership',
      title: 'Give Online',
      subtitle: 'Tithes, offerings, general donations, and Kingdom partnership support.',
      heroImage: ASSETS.home.giveBannerDesktop,
      body: [
        'Partner with God’s work through Remnant Christian Network Warri as we advance intercession, evangelism, and discipleship.',
      ],
      updatedAt: now,
    },
  ];

  const featuredMinistrySlugs: Record<string, Partial<CmsPageItem>> = {
    conclave: {
      kicker: 'Yearly Convocation • RCN Warri',
      title: 'Warri Conclave',
      subtitle: 'Our annual apostolic gathering of sound doctrine, prophetic worship, leadership equipping, and fresh impartation.',
      heroImage: ASSETS.about.conclave,
      body: [
        'Warri Conclave is Remnant Christian Network Warri’s annual flagship convocation drawing believers, ministers, and intercessors from across Delta State and beyond.',
        'Join us at The Refinery, Okpaka Junction, Warri for morning equipping sessions, deep Word ministry, and evening revival encounters.',
      ],
      ctaLabel: 'Plan Your Visit',
      ctaTo: '/visit/#the-refinery',
    },
    '150-days-night-prayers': {
      kicker: 'Ongoing Program • Intercession',
      title: '150 Days Night Prayers',
      subtitle: 'Consecrated nightly watches of intercession, travailing prayer, and spiritual alignment for Warri and the nations.',
      heroImage: ASSETS.home.event5,
      body: [
        'Stand in the gap with intercessors across Warri and our Prayer Hubs as we contend in nightly prayer for revival, spiritual awakening, and kingdom advancement.',
        'Participate onsite at The Refinery, via any RCN Warri Prayer Hub, or join the live audio broadcast.',
      ],
      ctaLabel: 'Locate a Prayer Hub',
      ctaTo: '/visit/#prayer-hubs',
    },
    '10-hours-of-prayers': {
      kicker: 'Ongoing Program • Corporate Prayer',
      title: '10 Hours of Prayers',
      subtitle: 'An extended corporate prayer and worship convocation built around sustained intercession and prophetic ministry.',
      heroImage: ASSETS.about.tenHoursPrayer,
      body: [
        'Set aside ten uninterrupted hours in God’s presence for intense worship, praying in the Spirit, Word ministry, and corporate travailing alongside believers from across Delta State.',
      ],
      ctaLabel: 'Plan Your Visit',
      ctaTo: '/visit/#the-refinery',
    },
    'sundays-bible-study': {
      kicker: 'Weekly Gathering • The Refinery',
      title: 'Sundays - Bible Study',
      subtitle: 'Every Sunday at 3:00 PM at The Refinery, Okpaka Junction, Warri.',
      heroImage: ASSETS.about.bibleStudy,
      body: [
        'Deep apostolic Scripture exposition and Spirit-filled fellowship designed to build rooted, mature believers in Warri.',
      ],
      ctaLabel: 'Get Directions',
      ctaTo: '/visit/#the-refinery',
    },
    'wednesday-territorial-warfare': {
      kicker: 'Weekly Gathering • Intercession',
      title: 'Wednesday - Territorial Warfare',
      subtitle: 'Every Wednesday at 4:00 PM at The Refinery, Warri.',
      heroImage: ASSETS.about.territorialWarfare,
      body: [
        'Corporate prophetic intercession and spiritual warfare contending for Warri, Delta State, and the nations.',
      ],
      ctaLabel: 'Join Us This Wednesday',
      ctaTo: '/visit/#the-refinery',
    },
    'warri-city-crusade': {
      kicker: 'Yearly Outreach • Evangelism',
      title: 'Warri City Crusade',
      subtitle: 'City-wide evangelistic outreaches taking the power of the Gospel across Warri and Delta State.',
      heroImage: ASSETS.about.crusade,
      body: [
        'Partner with us as we proclaim the Gospel with signs, wonders, healing, deliverance, and thorough follow-up discipleship.',
      ],
      ctaLabel: 'Volunteer & Connect',
      ctaTo: '/contact-us/',
    },
    'campus-invasions': {
      kicker: 'Yearly Outreach • Tertiary Campuses',
      title: 'Campus Invasions',
      subtitle: 'Igniting revival, sound doctrine, and prayer altars across universities and polytechnics.',
      heroImage: ASSETS.about.campusInvasion,
      body: [
        'Reaching students across DELSU Abraka, FUPRE, PTI, and campuses throughout Delta State with the transforming power of Christ.',
      ],
      ctaLabel: 'Connect with Campus Ministry',
      ctaTo: '/visit/#delsu-abraka-prayer-hub',
    },
    'winepress-registration': {
      kicker: 'Winepress • School of Discipleship',
      title: 'Winepress Registration',
      subtitle: 'Enroll in Basic or Advanced Class at Winepress School of Discipleship.',
      heroImage: ASSETS.home.eventWinepress,
      body: [
        'Winepress School of Discipleship is RCN Warri’s structured training ground for establishing believers in sound apostolic doctrine, prayer, spiritual disciplines, and practical ministry.',
      ],
      ctaLabel: 'Explore Winepress',
      ctaTo: '/about-winepress/',
    },
    'partner-with-us': {
      kicker: 'Kingdom Partnership • RKS',
      title: 'Partner With Us',
      subtitle: 'Stand with Remnant Christian Network Warri to advance apostolic missions, crusades, and discipleship.',
      heroImage: ASSETS.home.giveBannerDesktop,
      body: [
        'Through Remnant Kingdom Stewards (RKS), partners sow consistently into city crusades, campus invasions, media broadcasts, and equipping schools.',
      ],
      ctaLabel: 'Give Online',
      ctaTo: '/give/',
    },
  };

  const ministryPages: CmsPageItem[] = SIDEBAR_ROUTE_ENTRIES.map((entry) => {
    const custom = featuredMinistrySlugs[entry.slug];
    return {
      id: `page-min-${entry.slug}`,
      slug: entry.slug,
      type: 'ministry' as const,
      status: 'published' as const,
      kicker: custom?.kicker || entry.kicker,
      title: custom?.title || entry.title,
      subtitle:
        custom?.subtitle ||
        'Raising believers into spiritual maturity, restoring lives through the Gospel, and reviving passion for Christ at RCN Warri.',
      heroImage: custom?.heroImage || ASSETS.home.communityGathering,
      body: custom?.body || [
        'Welcome to Remnant Christian Network Warri. Explore our gatherings, discipleship schools, prayer hubs, and kingdom partnerships as we walk together in truth, prayer, and spiritual renewal.',
      ],
      ctaLabel: custom?.ctaLabel || 'Contact RCN Warri',
      ctaTo: custom?.ctaTo || '/contact-us/',
      showConnectForm: true,
      updatedAt: now,
    };
  });

  return [...corePages, ...ministryPages];
}

export function createDefaultCmsState(): CmsContentState {
  const now = '2026-12-09T00:00:00.000Z';

  return {
    version: CMS_SCHEMA_VERSION,
    updatedAt: now,
    settings: {
      siteName: 'RCNWARRI',
      shareTitle:
        'RCNWARRI - "Striving towards the rebirth of Apostolic Christianity, restore the prayer commission of the church" Matthew 21:13',
      shareDescription:
        'Remnant Christian Network Warri (RCNWARRI) - "Striving towards the rebirth of Apostolic Christianity, restore the prayer commission of the church" Matthew 21:13',
      shareImage: ASSETS.shared.logoDark,
      logoLight: ASSETS.shared.logoLight,
      logoDark: ASSETS.shared.logoDark,
      socialLinks: {
        instagram: 'https://www.instagram.com/rcnwarri/',
        facebook: 'https://web.facebook.com/rcnwarri',
        youtube: 'https://www.youtube.com/@RCNWarri',
        spotify: 'https://open.spotify.com/show/26DFzV4935wfMjTPkWmkOt',
      },
      footerNewsletterText:
        'Sign up to stay in the loop with services, conclaves, and prayer watches at RCN Warri.',
      footerNewsletterCtaLabel: 'Receive The Weekly',
      footerNewsletterCtaTo: '/the-weekly/',
      footerCopyright: '© 2026 REMNANT CHRISTIAN NETWORK WARRI. ALL RIGHTS RESERVED.',
      adminPasscode: 'rcnwarri2026',
    },
    imageSlots: {
      logoLight: ASSETS.shared.logoLight,
      logoDark: ASSETS.shared.logoDark,
      shareImage: ASSETS.shared.logoDark,
      giveBannerDesktop: ASSETS.home.giveBannerDesktop,
      giveBannerMobile: ASSETS.home.giveBannerMobile,
      featuredProgramBanner: ASSETS.home.shockingChristmasBanner,
      aboutHero: ASSETS.about.whoWeAreHero,
      messagesHero: ASSETS.messages.heroBanner,
      campusMap: ASSETS.shared.campusMap,
    },
    customMedia: [],
    pages: buildDefaultPages(),
    posts: {
      testimonies: STORIES.map((st, index) => ({
        id: `testimony-${index + 1}`,
        slug: st.slug,
        kicker: st.kicker,
        quote: st.quote,
        fullText: st.fullText,
        duration: st.duration,
        congregation: index === 0 ? 'The Refinery, Warri' : st.congregation,
        image: st.image,
        status: 'published',
        featured: index === 0,
        publishedAt: '2026-12-06',
      })),
      articles: [
        {
          id: 'post-150-days-prayer',
          slug: '150-days-night-prayers-watch-guide',
          title: '150 Days Night Prayers: Standing the Watch Over Warri',
          category: 'Prayer Bulletin',
          author: 'RCN Warri Editorial Team',
          excerpt:
            'How our church family and Prayer Hubs are uniting in consecrated nightly intercession to restore the prayer commission of the church.',
          content: [
            'Across Warri and our Prayer Hubs in Sapele, Jeddo, Oghara, and DELSU Abraka, believers are gathering night after night in consecration and travailing prayer.',
            'Rooted in Matthew 21:13 — "My house shall be called a house of prayer" — the 150 Days Night Prayers watch calls every son and daughter of the kingdom to contend for spiritual awakening, doctrinal purity, and territorial transformation.',
            'Join onsite at The Refinery, connect with a neighborhood Prayer Hub, or tune in via our live audio broadcast.',
          ],
          coverImage: ASSETS.home.event5,
          status: 'published',
          featured: true,
          publishedAt: '2026-12-08',
        },
        {
          id: 'post-winepress-admissions',
          slug: 'winepress-school-of-discipleship-enrollment',
          title: 'Winepress School of Discipleship: Preparing Rooted Believers',
          category: 'Ministry Update',
          author: 'Winepress Directorate',
          excerpt:
            'Enrollment is open for Basic and Advanced Classes focused on apostolic doctrine, spiritual disciplines, and practical ministry.',
          content: [
            'Winepress School of Discipleship exists to ground believers in the foundational truths of Scripture and cultivate disciplined, Spirit-led Christian living.',
            'Students progress through structured teaching modules, interactive prayer labs, and mentored ministry service at The Refinery, Warri.',
          ],
          coverImage: ASSETS.home.eventWinepress,
          status: 'published',
          featured: false,
          publishedAt: '2026-12-05',
        },
        {
          id: 'post-warri-conclave-prep',
          slug: 'preparing-for-warri-conclave',
          title: 'Preparing Your Heart for Warri Conclave',
          category: 'Apostolic Teaching',
          author: 'Pastoral Team • RCN Warri',
          excerpt:
            'Three practical ways to consecrate your schedule and heart ahead of our annual apostolic convocation at The Refinery.',
          content: [
            'Every year, Warri Conclave marks a defining spiritual milestone for believers, campus fellows, and intercessors across Delta State.',
            'Set aside dedicated time in the Word and fasting, invite friends and family, and arrive expectant for fresh impartation and clarity of assignment.',
          ],
          coverImage: ASSETS.about.conclave,
          status: 'published',
          featured: false,
          publishedAt: '2026-12-02',
        },
      ],
      socialPosts: INSTAGRAM_POSTS.map((post) => ({
        id: post.id,
        area: post.area as CmsContentState['posts']['socialPosts'][number]['area'],
        image: post.image,
        href: post.href,
        type: post.type,
        caption: post.caption,
        visible: true,
      })),
    },
    announcements: {
      banner: {
        enabled: false,
        badge: 'LIVE NOTICE',
        message:
          'Sunday Bible Study (3:00 PM) & Wednesday Territorial Warfare (4:00 PM) at The Refinery, Warri.',
        ctaLabel: 'Plan Your Visit',
        ctaTo: '/visit/#the-refinery',
        theme: 'teal',
        dismissible: true,
      },
      popup: {
        enabled: false,
        eyebrow: 'REMNANT CHRISTIAN NETWORK WARRI',
        title: 'WARRI CONCLAVE',
        subtitle: 'AT THE REFINERY, WARRI',
        dates: 'ANNUAL APOSTOLIC CONVOCATION',
        ctaLabel: 'LEARN MORE',
        ctaTo: '/conclave/',
        caption: 'JOIN US FOR SOUND DOCTRINE, PROPHETIC WORSHIP & IMPARTATION',
        image: '',
        showOncePerSession: true,
      },
      items: [
        {
          id: 'ann-weekly-refinery',
          title: 'Weekly Services at The Refinery',
          category: 'Service Notice',
          dateLabel: 'Sundays 3:00 PM • Wednesdays 4:00 PM',
          location: 'The Refinery, Okpaka Junction, Warri',
          summary:
            'Join us every Sunday for Community Bible Study and every Wednesday for Territorial Warfare & Corporate Intercession.',
          ctaLabel: 'Get Directions',
          ctaTo: '/visit/#the-refinery',
          pinned: true,
          status: 'published',
          createdAt: '2026-12-08',
        },
        {
          id: 'ann-150-days',
          title: '150 Days Night Prayers Ongoing',
          category: 'Prayer Alert',
          dateLabel: 'Nightly Prayer Watches',
          location: 'The Refinery, Prayer Hubs & Live Audio',
          summary:
            'Consecrated nightly watches of intercession and travailing prayer contending for revival across Warri and the nations.',
          ctaLabel: 'Join Night Prayers',
          ctaTo: '/150-days-night-prayers/',
          pinned: true,
          status: 'published',
          createdAt: '2026-12-07',
        },
        {
          id: 'ann-winepress',
          title: 'Winepress School of Discipleship Open',
          category: 'Special Program',
          dateLabel: 'Basic & Advanced Tracks',
          location: 'The Refinery Auditorium, Warri',
          summary:
            'Register for the upcoming cohort of Winepress to be rooted in sound apostolic doctrine and practical ministry.',
          ctaLabel: 'Register Now',
          ctaTo: '/winepress-registration/',
          pinned: false,
          status: 'published',
          createdAt: '2026-12-06',
        },
      ],
    },
    carousels: {
      heroIntervalMs: 6500,
      heroSlides: HERO_SLIDES.map((s) => ({
        id: s.id,
        pillar: s.pillar,
        headline: s.headline,
        alt: s.alt,
        visible: true,
      })),
      heroBackgrounds: HERO_BACKGROUNDS.map((bg) => ({
        id: bg.id,
        image: bg.image,
        alt: bg.alt,
        visible: true,
      })),
      homeProgramsAutoSlide: true,
      homeProgramsIntervalMs: 4200,
      homePrograms: HOME_HORIZONTAL_EVENTS.map((ev) => ({
        ...ev,
        details: [...ev.details],
        visible: true,
      })),
      upcomingFeaturedCard: {
        enabled: true,
        tabNumber: '01',
        title: 'Shocking Christmas',
        tabMeta: 'Series • Dec 3, 5 & 6 →',
        image: ASSETS.home.shockingChristmasBanner,
        alt: 'Shocking Christmas — Series Begins Dec 3, 5 & 6 — Learn More',
        to: '/series/shocking-christmas/',
      },
      upcomingPrograms: UPCOMING_PROGRAM_STACK_CARDS.map((card) => ({
        id: card.id,
        badge: card.badge,
        title: card.title,
        subtitle: card.subtitle,
        meta: card.meta,
        ctaLabel: card.ctaLabel ?? '',
        to: card.to,
        image: card.image,
        alt: card.alt,
        visible: true,
      })),
      books: AVAILABLE_BOOKS.map((book) => ({
        ...book,
        visible: true,
      })),
      loopMorphSlides: LOOP_MORPH_SLIDES.map((s) => ({
        ...s,
        visible: true,
      })),
      loopStages: LOOP_STAGES.map((st) => ({
        id: st.id,
        title: st.title,
        color: st.color,
        scripture: st.scripture,
        description: st.description,
        ctaLabel: st.ctaLabel,
        ctaTo: st.ctaTo,
        photo: st.photo,
        photoPosition: st.photoPosition,
        icon: st.icon,
        visible: true,
      })),
    },
    sections: [
      {
        id: 'hero',
        label: 'Hero Banner & Pillars',
        description: 'Full-bleed rotating worship hero with RAISE / RESTORE / REVIVE / RENEW pillars.',
        visible: true,
        heading: 'Welcome to Remnant Christian Network Warri',
      },
      {
        id: 'homePrograms',
        label: 'Home Programs Carousel',
        description: '2-card swipable & expandable programs strip below the hero.',
        visible: true,
        heading: 'Home Programs Carousel',
      },
      {
        id: 'announcements',
        label: 'Announcements Noticeboard',
        description: 'Pinned church announcements and prayer alerts published from Website Admin.',
        visible: false,
        eyebrow: 'RCN Warri Noticeboard',
        heading: 'Latest Announcements',
        subheading: 'Important updates, service times, and upcoming prayer alerts.',
        ctaLabel: 'View All Events',
        ctaTo: '/events/',
      },
      {
        id: 'giveBanner',
        label: 'Give / Partnership Banner',
        description: 'Desktop giving banner stacked above Upcoming Programs.',
        visible: true,
        heading: "Partner in God's Gracious Work — Give Now",
        ctaTo: '/give/',
      },
      {
        id: 'upcomingPrograms',
        label: 'Upcoming Programs Deck',
        description: 'Sticky scroll-stacking cards featuring upcoming church convocations.',
        visible: true,
        eyebrow: 'RCN Warri',
        heading: 'UPCOMING PROGRAMS',
      },
      {
        id: 'booksAvailable',
        label: 'Books Available Showcase',
        description: 'Scroll-linked horizontal showcase of books by Evang. Kesiena Esiri.',
        visible: true,
        heading: 'Books Available',
        subheading: 'By Evang. Kesiena Esiri · kesienaesiri.org/books',
      },
      {
        id: 'transformationalLoop',
        label: 'Transformational Loop Dial',
        description: 'Interactive rotary dial with morphing headings and discipleship stages.',
        visible: true,
        heading: 'Transformational Loop',
      },
      {
        id: 'testimonies',
        label: 'Our Testimonies',
        description: 'Featured and secondary testimonies grid with video modal playback.',
        visible: true,
        heading: 'Our Testimonies',
        ctaLabel: 'Watch More Testimonies',
        ctaTo: '/testimonies/',
        secondaryLabel: 'Watch Testimony',
      },
      {
        id: 'postsFeed',
        label: 'Latest Posts & Updates',
        description: 'Editorial feed displaying published blog articles and prayer bulletins.',
        visible: false,
        eyebrow: 'RCN Warri Journal',
        heading: 'Latest Posts & Updates',
        subheading: 'Apostolic teachings, outreach reports, and ministry news from Warri.',
        ctaLabel: 'Read All Posts',
        ctaTo: '/posts/',
      },
      {
        id: 'socialFeed',
        label: 'Follow Us Social Collage',
        description: 'Staggered Instagram & social media photo collage.',
        visible: true,
        heading: 'Follow Us @rcnwarri',
        subheading: 'Join the adventure, be part of our testimonies!',
      },
    ],
  };
}

/**
 * Deeply merges a persisted/imported partial CMS state onto defaults so new fields
 * added in code updates never cause runtime crashes.
 */
export function mergeCmsState(raw: unknown): CmsContentState {
  const defaults = createDefaultCmsState();
  if (!raw || typeof raw !== 'object') return defaults;
  const input = raw as Partial<CmsContentState>;

  // Ensure every default section exists in sections list even if persisted list is older
  let mergedSections = defaults.sections;
  if (Array.isArray(input.sections) && input.sections.length > 0) {
    const incomingMap = new Map(input.sections.map((s) => [s.id, s]));
    const ordered: typeof defaults.sections = [];
    for (const s of input.sections) {
      const def = defaults.sections.find((d) => d.id === s.id);
      if (def) {
        ordered.push({ ...def, ...s });
      }
    }
    for (const def of defaults.sections) {
      if (!incomingMap.has(def.id)) {
        ordered.push(def);
      }
    }
    mergedSections = ordered;
  }

  return {
    version: CMS_SCHEMA_VERSION,
    updatedAt: typeof input.updatedAt === 'string' ? input.updatedAt : defaults.updatedAt,
    settings: {
      ...defaults.settings,
      ...(input.settings || {}),
      socialLinks: {
        ...defaults.settings.socialLinks,
        ...(input.settings?.socialLinks || {}),
      },
    },
    imageSlots: {
      ...defaults.imageSlots,
      ...(input.imageSlots || {}),
    },
    customMedia: Array.isArray(input.customMedia) ? input.customMedia : defaults.customMedia,
    pages: Array.isArray(input.pages) && input.pages.length > 0 ? input.pages : defaults.pages,
    posts: {
      testimonies:
        Array.isArray(input.posts?.testimonies) && input.posts.testimonies.length > 0
          ? input.posts.testimonies
          : defaults.posts.testimonies,
      articles: Array.isArray(input.posts?.articles)
        ? input.posts.articles
        : defaults.posts.articles,
      socialPosts:
        Array.isArray(input.posts?.socialPosts) && input.posts.socialPosts.length > 0
          ? input.posts.socialPosts
          : defaults.posts.socialPosts,
    },
    announcements: {
      banner: {
        ...defaults.announcements.banner,
        ...(input.announcements?.banner || {}),
      },
      popup: {
        ...defaults.announcements.popup,
        ...(input.announcements?.popup || {}),
      },
      items: Array.isArray(input.announcements?.items)
        ? input.announcements.items
        : defaults.announcements.items,
    },
    carousels: {
      ...defaults.carousels,
      ...(input.carousels || {}),
      heroSlides:
        Array.isArray(input.carousels?.heroSlides) && input.carousels.heroSlides.length > 0
          ? input.carousels.heroSlides
          : defaults.carousels.heroSlides,
      heroBackgrounds:
        Array.isArray(input.carousels?.heroBackgrounds) &&
        input.carousels.heroBackgrounds.length > 0
          ? input.carousels.heroBackgrounds
          : defaults.carousels.heroBackgrounds,
      homePrograms: Array.isArray(input.carousels?.homePrograms)
        ? input.carousels.homePrograms
        : defaults.carousels.homePrograms,
      upcomingFeaturedCard: {
        ...defaults.carousels.upcomingFeaturedCard,
        ...(input.carousels?.upcomingFeaturedCard || {}),
      },
      upcomingPrograms: Array.isArray(input.carousels?.upcomingPrograms)
        ? input.carousels.upcomingPrograms
        : defaults.carousels.upcomingPrograms,
      books: Array.isArray(input.carousels?.books)
        ? input.carousels.books
        : defaults.carousels.books,
      loopMorphSlides:
        Array.isArray(input.carousels?.loopMorphSlides) &&
        input.carousels.loopMorphSlides.length > 0
          ? input.carousels.loopMorphSlides
          : defaults.carousels.loopMorphSlides,
      loopStages:
        Array.isArray(input.carousels?.loopStages) && input.carousels.loopStages.length > 0
          ? input.carousels.loopStages
          : defaults.carousels.loopStages,
    },
    sections: mergedSections,
  };
}
