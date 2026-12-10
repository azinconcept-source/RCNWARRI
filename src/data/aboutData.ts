import { ASSETS } from './assets';

export type AboutSectionId =
  | 'about-rcn-warri'
  | 'our-mandate'
  | 'pastoral-team'
  | 'our-marching-orders'
  | 'our-culture-system'
  | 'our-vision-mission'
  | 'core-values';

export interface PastoralMember {
  id: string;
  name: string;
  role: string;
  image: string;
  objectPosition: string;
  topStickerLabel: string;
  topStickerSub: string;
  topStickerRotation: number;
  scripture: string;
  bioParagraphs: string[];
  ministryFocus: string[];
  socials: {
    youtube?: string;
    instagram?: string;
    facebook?: string;
    twitter?: string;
    linkedin?: string;
  };
}

export interface WhoWeArePillar {
  id: string;
  kicker: string;
  title: string;
  navTitle: string;
  cardCaption: string;
  bgImage: string;
  bgPosition?: string;
  previewImage: string;
  shortLead: string;
  inlineHighlights: string[];
  drawerEyebrow: string;
  drawerScripture: string;
  drawerParagraphs: string[];
  numberedOrders?: string[];
  pillarsBreakdown?: Array<{ label: string; detail: string }>;
  ctaLabel: string;
  ctaTo: string;
}

export interface CoreValueItem {
  id: string;
  index: string;
  name: string;
  pillar: string;
  scripture: string;
  description: string;
  image: string;
}

export interface AboutBottomNavItem {
  id: AboutSectionId;
  label: string;
  to: string;
}

export const ABOUT_HERO = {
  leadStatement:
    'Remnant Christian Network Warri is an apostolic movement striving towards the rebirth of Apostolic Christianity — restoring the prayer commission of the church in fulfillment of Matthew 21:13: “My house shall be called the house of prayer.”',
  paragraphs: [
    'It is an apostolic movement that seeks to torpedo world systems and make able ministers out of Nigeria’s youth, who will take the gospel to every nook and cranny of the earth in tandem with the divine mandate for the last apostolic dispensation, as revealed by the ancients that “Nigeria is the trigger.”',
    'If the glory of the Lord must fill the earth as the waters cover the sea; if revival must occur before the second coming of the Lord, men must watch, pray and spread the good news. This is RCN Warri’s mandate: to raise sons of order; men and women – intercessors, prophets, evangelists and teachers who function in the reality and outflow of the Holy Spirit expressed by godly character and supernatural power.',
    'Welcome to RCN Warri — maturing believers for community impact at The Refinery and across our Prayer Hubs in Delta State, committed to the sound, undiluted Word of God, travailing intercession, and the ancient apostolic lifestyle.',
  ],
};

export const ABOUT_REEL_SLIDES = [
  {
    src: ASSETS.about.whoWeAreHero,
    alt: 'Remnant Christian Network Warri auditorium gathering in worship',
    caption: 'THE REFINERY · WARRI, DELTA STATE',
  },
  {
    src: ASSETS.about.ministersBanner,
    alt: 'RCN Warri Pastoral Team ministering together in prayer',
    caption: 'PSALM 104:4 · FLAMES OF FIRE',
  },
  {
    src: ASSETS.about.prayerBanner,
    alt: 'Believers in fervent corporate intercession at RCN Warri',
    caption: 'MATTHEW 21:13 · HOUSE OF PRAYER',
  },
  {
    src: ASSETS.about.campusInvasion,
    alt: 'RCN Warri youth and outreach ministry team in Delta State',
    caption: 'DELTA STATE OUTREACH · ABLE MINISTERS',
  },
];

export const MANDATE_SECTION = {
  label: 'Our Mandate',
  hoverMedia: [
    ASSETS.about.marchingOrders,
    ASSETS.about.cultureValues,
    ASSETS.about.prayerBanner,
    ASSETS.about.bibleStudy,
    ASSETS.about.territorialWarfare,
    ASSETS.about.conclave,
    ASSETS.about.campusInvasion,
  ],
};

export const PASTORAL_TEAM: PastoralMember[] = [
  {
    id: 'apostle-arome-osayi',
    name: 'Apostle Arome Osayi',
    role: 'Point Man RCN Global',
    image: ASSETS.about.apostleArome,
    objectPosition: '50% 14%',
    topStickerLabel: 'POINT MAN',
    topStickerSub: 'RCN GLOBAL',
    topStickerRotation: -5,
    scripture: '“It is written, My house shall be called a house of prayer.” — Matthew 21:13',
    bioParagraphs: [
      'Apostle Arome Osayi is the Founder and Point Man of Remnant Christian Network (RCN Global), an interdenominational and non-denominational apostolic ministry headquartered in Makurdi, Benue State, Nigeria, with apostolic centers and prayer hubs across Nigeria and the nations.',
      'Called by God to strive towards the rebirth of Apostolic Christianity in these last days, he labors fervently in sound apostolic doctrine, travailing intercession, and raising faithful witnesses who manifest the life, power, and character of Jesus Christ.',
    ],
    ministryFocus: [
      'Point Man — Remnant Christian Network Global (RCN)',
      'Apostolic Teaching, Prayer Commission & Revival Oversight',
      'Mentoring Apostolic Centers, Leaders & Watchmen Globally',
    ],
    socials: {
      youtube: 'https://www.youtube.com/@RCNGlobal',
      instagram: 'https://www.instagram.com/aromeosayi/',
      facebook: 'https://www.facebook.com/rcnglobal/',
    },
  },
  {
    id: 'evang-kesiena-esiri',
    name: 'Evang. Kesiena Esiri',
    role: 'Point Man',
    image: ASSETS.about.pastorKesiena,
    objectPosition: '50% 15%',
    topStickerLabel: 'POINT MAN',
    topStickerSub: 'RCN WARRI',
    topStickerRotation: -6,
    scripture: '“…He makes His Ministers flames of fire” — Psalms 104:4',
    bioParagraphs: [
      'Evang. Kesiena Esiri is the Point-Man of RCN Warri, a preacher of God’s Word who is deeply committed to seeing Christians live the supernatural life naturally. He is given to developing and growing individuals who would build their Christian lives on a personal encounter with God and passionately pursues this course in the body of Christ.',
      'He lives in Nigeria with his wife and three children from where God privileges him to travel around speaking at churches, fellowships and conferences. Kesiena is the host of “The Conclave” a monthly gathering where prophetic and apostolic saints are activated for Kingdom advancement and impact.',
      'For his passion, spirit-filled words and stirring cry for the move of the Spirit in the church, he has been called a voice of revival by some. He is the author of Organized Religion, a book labelled by many as a voice from God for His church.',
    ],
    ministryFocus: [
      'Point-Man — Remnant Christian Network Warri',
      'Host — The Conclave Apostolic Convocation',
      'Author — Organized Religion',
      'Apostolic Teaching, Revival & Prophetic Equipping',
    ],
    socials: {
      youtube: 'https://www.youtube.com/@RCNWarri',
      facebook: 'https://web.facebook.com/kesienaesiri',
      twitter: 'https://twitter.com/KesienaEsiri',
      instagram: 'https://www.instagram.com/kesienaesiri/',
    },
  },
  {
    id: 'tracy-esiri',
    name: 'Tracy Esiri',
    role: 'Pastor',
    image: ASSETS.about.pastorTracy,
    objectPosition: '50% 12%',
    topStickerLabel: 'PASTOR',
    topStickerSub: 'RCN WARRI',
    topStickerRotation: 5,
    scripture: '“…He makes His Ministers flames of fire” — Psalms 104:4',
    bioParagraphs: [
      'Pastor Tracy Esiri is the wife of the Point Man of Remnant Christian Network, Warri, serving faithfully alongside Evang. Kesiena Esiri in shepherding the house and nurturing believers into spiritual maturity.',
      'With a heart for prayer, discipleship, and building strong Kingdom families, she ministers across RCN Warri gatherings and encourages men and women to walk in godly character and intimate fellowship with the Holy Spirit.',
    ],
    ministryFocus: [
      'Pastoral Care & Family Discipleship',
      'Corporate Intercession & Prayer Oversight',
      'Mentoring Women & Next-Generation Believers',
    ],
    socials: {
      instagram: 'https://www.instagram.com/weyinmiesiri/',
      facebook: 'https://web.facebook.com/tracyweyinmi.esiri',
      twitter: 'https://twitter.com/tracy_esiri',
    },
  },
  {
    id: 'goodluck-oyenuwe',
    name: 'Goodluck Oyenuwe',
    role: 'Pastor',
    image: ASSETS.about.pastorGoodluck,
    objectPosition: '50% 14%',
    topStickerLabel: 'PASTOR',
    topStickerSub: 'RCN WARRI',
    topStickerRotation: -4,
    scripture: '“…He makes His Ministers flames of fire” — Psalms 104:4',
    bioParagraphs: [
      'Pastor Goodluck Oyenuwe serves on the Pastoral Team of Remnant Christian Network Warri, laboring in sound apostolic doctrine, corporate intercession, and practical discipleship across the ministry.',
      'Committed to raising believers who can see with the eyes of the Kingdom, he supports weekly Word sessions, territorial warfare watches, and leadership development at The Refinery and across Delta State.',
    ],
    ministryFocus: [
      'Pastoral Leadership & Teaching Ministry',
      'Territorial Warfare & Intercession',
      'Winepress Discipleship & Spiritual Maturity',
    ],
    socials: {
      instagram: 'https://www.instagram.com/oyenuwegoodluck/',
      facebook: 'https://web.facebook.com/oyenuweg1',
    },
  },
  {
    id: 'oghenemine-akokevwo',
    name: 'Oghenemine Akokevwo',
    role: 'Pastor',
    image: ASSETS.about.pastorOghenemine,
    objectPosition: '50% 14%',
    topStickerLabel: 'PASTOR',
    topStickerSub: 'RCN WARRI',
    topStickerRotation: 6,
    scripture: '“…He makes His Ministers flames of fire” — Psalms 104:4',
    bioParagraphs: [
      'Pastor Oghenemine Akokevwo serves on the Pastoral Team of Remnant Christian Network Warri, dedicated to establishing believers in the apostolic order of Bible study, fervent prayer, and Kingdom witness.',
      'Passionate about equipping young people and emerging leaders across Warri and tertiary campuses, he helps translate apostolic truth into faithful daily living and community transformation.',
    ],
    ministryFocus: [
      'Pastoral Ministry & Youth Equipping',
      'Campus Invasions & Evangelism',
      'Prayer Hubs & Community Impact',
    ],
    socials: {
      instagram: 'https://www.instagram.com/minelynxo2/',
      facebook: 'https://web.facebook.com/profile.php?id=100091270899407',
      linkedin: 'https://www.linkedin.com/in/mine-akokevwo-651065230/',
    },
  },
  {
    id: 'obaro-sowho',
    name: 'Obaro Sowho',
    role: 'Minister',
    image: ASSETS.about.ministerObaro,
    objectPosition: '50% 14%',
    topStickerLabel: 'MINISTER',
    topStickerSub: 'RCN WARRI',
    topStickerRotation: -5,
    scripture: '“…He makes His Ministers flames of fire” — Psalms 104:4',
    bioParagraphs: [
      'Minister Obaro Sowho serves as a Minister at Remnant Christian Network Warri, advancing the ministry’s tripod culture of intercession, evangelism, and discipleship.',
      'He labors with passion in prayer, outreach, and strengthening believers in the discipline of personal encounter with God and faithful stewardship of the Gospel.',
    ],
    ministryFocus: [
      'Word Ministry & Intercessory Watches',
      'Outreach, Follow-Up & Discipleship',
      'Stewarding the Apostolic Culture at The Refinery',
    ],
    socials: {
      linkedin: 'https://www.linkedin.com/in/obaro-sowho-62a662142/',
      facebook: 'https://web.facebook.com/kings.sowho',
    },
  },
];

export const WHO_WE_ARE_PILLARS: WhoWeArePillar[] = [
  {
    id: 'our-marching-orders',
    kicker: '01 / WHO WE ARE',
    title: 'Our Marching Orders',
    navTitle: 'Our Marching Orders',
    cardCaption: 'READ ALL 6 ORDERS',
    bgImage: ASSETS.about.marchingOrders,
    bgPosition: 'center 25%',
    previewImage: ASSETS.about.prayerGroup,
    shortLead:
      'Six apostolic directives governing how we teach, pray, disciple, and contend for revival in our generation.',
    inlineHighlights: [
      '01. To raise believers who can see with the eyes of the Kingdom',
      '02. To restore Apostolic thinking in the hearts of the Christian',
      '03. To revive true apostolic teaching in the Body',
      '04. To renew the Christian’s individual experience of and walk with God',
      '05. A genuine and passionate pursuit of God',
      '06. A commitment to the life patterns of our ancestors (Bible study and prayer)',
    ],
    drawerEyebrow: 'Who We Are · Apostolic Directives',
    drawerScripture: '“Stand in the ways and see, and ask for the old paths, where the good way is, and walk in it.” — Jeremiah 6:16',
    drawerParagraphs: [
      'Our Marching Orders articulate the clear operational charge given to Remnant Christian Network Warri — moving believers beyond nominal religion into vibrant, Scripture-anchored apostolic Christianity.',
    ],
    numberedOrders: [
      'To raise believers who can see with the eyes of the Kingdom',
      'To restore Apostolic thinking in the hearts of the Christian',
      'To revive true apostolic teaching in the Body',
      'To renew the Christian’s individual experience of and walk with God.',
      'A genuine and passionate pursuit of God',
      'A commitment to the life patterns of our ancestors. (Bible study and prayer)',
    ],
    ctaLabel: 'Explore Messages & Teaching',
    ctaTo: '/messages/',
  },
  {
    id: 'our-culture-system',
    kicker: '02 / WHO WE ARE',
    title: 'Our Culture & System',
    navTitle: 'Our Culture & System',
    cardCaption: 'INTERCESSION · EVANGELISM · DISCIPLESHIP',
    bgImage: ASSETS.about.cultureValues,
    bgPosition: 'center 30%',
    previewImage: ASSETS.about.campusInvasion,
    shortLead: 'Intercession  |  Evangelism  |  Discipleship',
    inlineHighlights: [
      'Intercession — Watching and manning spiritual gates through Territorial Warfare, 10 Hours of Prayers, and Prayer Hubs',
      'Evangelism — Taking the Gospel across Warri City Crusades and Delta State Campus Invasions',
      'Discipleship — Forging mature Kingdom ambassadors through Bible Study and Winepress School of Discipleship',
    ],
    drawerEyebrow: 'Who We Are · The Tripod Culture',
    drawerScripture: '“And they continued steadfastly in the apostles’ doctrine and fellowship, in the breaking of bread, and in prayers.” — Acts 2:42',
    drawerParagraphs: [
      'Remnant Christian Network Warri functions on an enduring spiritual tripod — Intercession, Evangelism, and Discipleship. Every weekly gathering, prayer cell, crusade, and training class flows directly from these three pillars.',
    ],
    pillarsBreakdown: [
      {
        label: 'Intercession',
        detail:
          'Restoring the prayer commission of the church (Matthew 21:13) through Wednesday Territorial Warfare, bi-monthly 10 Hours of Prayers, 150 Days Night Prayers, and local Prayer Hubs across Sapele, Jeddo, Oghara, and DELSU Abraka.',
      },
      {
        label: 'Evangelism',
        detail:
          'Putting the Master’s sickle to the harvest through the annual Warri City Crusade and Campus Invasions across tertiary institutions in and around Delta State, releasing men from sin and dead religion.',
      },
      {
        label: 'Discipleship',
        detail:
          'Establishing believers in sound doctrine and spiritual competence through Sunday Bible Study, The Conclave, and Winepress School of Discipleship (Basic & Advanced Classes).',
      },
    ],
    ctaLabel: 'Explore Winepress Discipleship',
    ctaTo: '/about-winepress/',
  },
  {
    id: 'our-vision-mission',
    kicker: '03 / WHO WE ARE',
    title: 'Our Vision & Mission',
    navTitle: 'Our Vision & Mission',
    cardCaption: 'MATTHEW 21:13 · REBIRTH OF APOSTOLIC CHRISTIANITY',
    bgImage: ASSETS.about.whoWeAreHero,
    bgPosition: 'center center',
    previewImage: ASSETS.about.prayerBanner,
    shortLead:
      'Striving towards the rebirth of Apostolic Christianity — restoring the prayer commission of the church and heralding the return of the Lord.',
    inlineHighlights: [
      'Global Vision — Restoring the apostolic order and lifestyle of the first-generation church of Jesus Christ',
      'Singular Focus — Restoring the prayer commission of the church: “My house shall be called the house of prayer” (Matthew 21:13)',
      'Mission in Warri — Maturing believers for community impact and making able ministers out of Nigeria’s youth to reach every nook and cranny of the earth',
    ],
    drawerEyebrow: 'Who We Are · Vision & Mission',
    drawerScripture: '“It is written, ‘My house shall be called a house of prayer.’” — Matthew 21:13',
    drawerParagraphs: [
      'Remnant Christian Network is an interdenominational and non-denominational apostolic movement ordained by God to strive towards the rebirth of Apostolic Christianity in these last days, restoring the lifestyle and spiritual stature of the first-generation church and heralding the return of the Lord Jesus Christ.',
      'As an apostolic center of the network, Remnant Christian Network Warri carries a singular focus to restore the prayer commission of the church. We seek to torpedo world systems and make able ministers out of Nigeria’s youth who will carry the gospel to every nook and cranny of the earth.',
      'Our mission is realized as men watch, pray, grow in sound apostolic doctrine, and live out the reality and outflow of the Holy Spirit expressed by godly character and supernatural power.',
    ],
    ctaLabel: 'Plan Your Visit to The Refinery',
    ctaTo: '/visit/',
  },
  {
    id: 'our-gatherings',
    kicker: '04 / LIVING EXPRESSION',
    title: 'The Refinery & Gatherings',
    navTitle: 'The Refinery & Gatherings',
    cardCaption: 'THE REFINERY · PRAYER HUBS · CONCLAVE',
    bgImage: ASSETS.about.ministersBanner,
    bgPosition: 'center 20%',
    previewImage: ASSETS.about.conclave,
    shortLead:
      'Experience the sweet fellowship of the Holy Spirit across our weekly services, bi-monthly convocations, and regional Prayer Hubs.',
    inlineHighlights: [
      'Sunday Bible Study & Wednesday Territorial Warfare at The Refinery, Okpaka Junction, Warri',
      'The Conclave (3-day apostolic convocation) & 10 Hours of Prayers',
      'Prayer Hubs in Sapele, Jeddo, Oghara & DELSU Abraka',
    ],
    drawerEyebrow: 'Services, Programmes & Hubs',
    drawerScripture: '“Men always ought to pray and not lose heart.” — Luke 18:1',
    drawerParagraphs: [
      'Everything we believe takes tangible shape when the saints gather to search the Scriptures, contend in territorial intercession, and reach our city with the power of the Gospel.',
    ],
    pillarsBreakdown: [
      {
        label: 'Bible Study (Sundays)',
        detail:
          'Practical, Spirit-energized immersion in the sound, undiluted Word of God every Sunday at The Refinery, Okpaka Junction, off DSC Expressway, Warri.',
      },
      {
        label: 'Territorial Warfare (Wednesdays, 4:00 PM)',
        detail:
          'Manning the gates in corporate intercession; keeping watch for the people and territories of Warri, Delta State, and the South-South region of Nigeria.',
      },
      {
        label: 'The Conclave & 10 Hours of Prayers',
        detail:
          'Extended bi-monthly seasons of grace, supplication, and apostolic equipping — forging believers into accurate representatives of Jesus in every sphere of human endeavor.',
      },
      {
        label: 'Warri City Crusade & Campus Invasions',
        detail:
          'City-wide evangelistic campaigns and tertiary campus revivals fanning the flames of awakening across Delta State.',
      },
    ],
    ctaLabel: 'Locate The Refinery & Prayer Hubs',
    ctaTo: '/visit/',
  },
];

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'dedication',
    index: '01',
    name: 'Dedication',
    pillar: 'Unreserved Devotion',
    scripture: 'Romans 12:1 — “Present your bodies a living sacrifice, holy, acceptable to God.”',
    description:
      'We give ourselves wholly to God’s purpose, pursuing Him with undivided hearts in private devotion, corporate prayer, and faithful stewardship of His call.',
    image: ASSETS.about.marchingOrders,
  },
  {
    id: 'relevance',
    index: '02',
    name: 'Relevance',
    pillar: 'Kingdom Impact',
    scripture: '1 Chronicles 12:32 — “Sons of Issachar who had understanding of the times.”',
    description:
      'We carry timeless apostolic truth with prophetic discernment, equipping believers to represent Christ accurately in every sphere of society, campus, and vocation.',
    image: ASSETS.about.campusInvasion,
  },
  {
    id: 'excellence',
    index: '03',
    name: 'Excellence',
    pillar: 'Spirit-Led Distinction',
    scripture: 'Daniel 6:3 — “An excellent spirit was in him.”',
    description:
      'Because we serve the King of kings, we bring wholehearted preparation, order, and spiritual diligence to every gathering, outreach, and ministry assignment.',
    image: ASSETS.about.whoWeAreHero,
  },
  {
    id: 'accountability',
    index: '04',
    name: 'Accountability',
    pillar: 'Truth & Covering',
    scripture: 'Proverbs 27:17 — “As iron sharpens iron, so a man sharpens the countenance of his friend.”',
    description:
      'Sons of order walk in transparent character, submission to godly leadership, and mutual responsibility within the household of faith.',
    image: ASSETS.about.prayerBanner,
  },
  {
    id: 'resilience',
    index: '05',
    name: 'Resilience',
    pillar: 'Steadfast Endurance',
    scripture: '2 Timothy 2:3 — “Endure hardship as a good soldier of Jesus Christ.”',
    description:
      'We stand unshaken in travailing prayer and apostolic witness, refusing to faint until the counsel of God is established in Warri, Nigeria, and the nations.',
    image: ASSETS.about.ministersBanner,
  },
  {
    id: 'forbearance',
    index: '06',
    name: 'Forbearance',
    pillar: 'Grace & Unity',
    scripture: 'Ephesians 4:2 — “With all lowliness and gentleness, with longsuffering, bearing with one another in love.”',
    description:
      'We cultivate humility, mercy, and enduring love toward one another, preserving the unity of the Spirit in the bond of peace as an interdenominational movement.',
    image: ASSETS.about.prayerGroup,
  },
  {
    id: 'faithfulness',
    index: '07',
    name: 'Faithfulness',
    pillar: 'The Ancient Path',
    scripture: '1 Corinthians 4:2 — “It is required in stewards that one be found faithful.”',
    description:
      'We remain steadfastly committed to the life patterns of our spiritual ancestors — sound Bible study, fervent prayer, and uncompromising devotion to Jesus Christ.',
    image: ASSETS.about.cultureValues,
  },
];

export const ABOUT_BOTTOM_NAV_ITEMS: AboutBottomNavItem[] = [
  { id: 'about-rcn-warri', label: 'About', to: '/about-rcn-warri/' },
  { id: 'our-mandate', label: 'Mandate', to: '/our-mandate/' },
  { id: 'pastoral-team', label: 'Pastors', to: '/about-rcn-warri/#pastoral-team' },
  { id: 'our-marching-orders', label: 'Orders', to: '/our-marching-orders/' },
  { id: 'our-culture-system', label: 'Culture', to: '/our-culture-system/' },
  { id: 'our-vision-mission', label: 'Vision', to: '/our-vision-mission/' },
  { id: 'core-values', label: 'Values', to: '/core-values/' },
];

export const ABOUT_SOCIALS = [
  { label: 'Instagram', href: 'https://www.instagram.com/rcnwarri/' },
  { label: 'Facebook', href: 'https://web.facebook.com/rcnwarri' },
  { label: 'YouTube', href: 'https://www.youtube.com/@RCNWarri/featured' },
  { label: 'X', href: 'https://twitter.com/RcnWarri' },
];

export const ABOUT_CONNECT_INTERESTS = [
  'Bible Study',
  'Prayer Hub',
  'Winepress',
  'Partnership',
  'Volunteering',
];

export const ABOUT_CONNECT_HUBS = [
  'The Refinery',
  'Sapele Hub',
  'Jeddo Hub',
  'Oghara Hub',
  'DELSU Abraka',
];
