/**
 * Editable Winepress — School of Discipleship Data Module
 *
 * Content, photography, classes, activities, guidelines, testimonials,
 * registration status, and contact details sourced verbatim from
 * https://rcnwarri.org/winepress/.
 *
 * Layout architecture, typography, color bands, and UI/UX follow
 * https://www.marinerschurch.org/join-a-course/.
 */

import { ASSETS } from './assets';

export type WinepressSectionId =
  | 'about-winepress'
  | 'school-of-discipleship'
  | 'winepress-activities'
  | 'winepress-gallery'
  | 'winepress-guidelines'
  | 'winepress-basic-class'
  | 'winepress-advanced-class'
  | 'winepress-testimonials'
  | 'winepress-registration'
  | 'contact-winepress';

export interface WinepressStatItem {
  value: string;
  label: string;
}

export interface WinepressActivityItem {
  id: string;
  title: string;
  description: string;
}

export interface WinepressGuidelineItem {
  number: string;
  lead: string;
  detail: string;
}

export interface WinepressClassCategory {
  id: 'basic' | 'advanced';
  sectionId: WinepressSectionId;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  secondaryNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface WinepressGalleryPhoto {
  id: string;
  src: string;
  caption: string;
  alt: string;
}

export interface WinepressTestimonial {
  id: string;
  name: string;
  origin?: string;
  rating: number;
  quote: string;
}

export interface WinepressRegistrationStep {
  step: string;
  title: string;
}

export interface WinepressContactChannel {
  id: string;
  label: string;
  value: string;
  subtext: string;
  href?: string;
  internalTo?: string;
}

export const WINEPRESS_HERO = {
  breadcrumbParent: 'Home',
  breadcrumbCurrent: 'Winepress – School of Discipleship',
  title: 'Winepress',
  kicker: 'School of Discipleship — RCN Warri',
  enrollmentBadge: 'Enrollment Temporarily Closed',
};

export const WINEPRESS_INTRO = {
  image: ASSETS.winepress.heroGrad,
  imageAlt: 'Winepress School of Discipleship graduates standing on stage inside RCN Warri',
  leadParagraph:
    'The Winepress is the School of Discipleship of Remnant Christian Network Warri, saddled with the responsibility of raising a word and prayer based generation according to Malachi 1:11.',
  welcomeParagraph:
    'Welcome to the official page of the Winepress — School of Discipleship, Remnant Christian Network Warri. We are excited to have you join us. This is a place of rigorous training, spiritual focus, and communal growth designed to equip you for the harvest.',
  guidelinesLinkText: 'Guidelines section',
  contactLinkText: 'here',
  contactEmail: 'winepress@rcnwarri.org',
};

export const WINEPRESS_STATS: WinepressStatItem[] = [
  { value: '3 Months', label: 'Intensive Training' },
  { value: 'Mode', label: 'Onsite & Online' },
  { value: 'Weekly', label: 'Mon & Tue (Onsite) | Wed & Thu (Online)' },
  { value: 'Outreach', label: '2 Days Outreach Program' },
];

export const WINEPRESS_CLASSES: {
  basic: WinepressClassCategory;
  advanced: WinepressClassCategory;
} = {
  basic: {
    id: 'basic',
    sectionId: 'winepress-basic-class',
    badge: 'Basic',
    title: 'Basic Class',
    subtitle: 'For New Converts',
    description:
      'This class is designed for those who are new to the faith. If you have recently given your life to Christ or are just beginning your journey as a disciple, this is the right starting point for you. You will be grounded in the foundational truths of the Christian life.',
    secondaryNote:
      '3 Months Intensive Training — Onsite classes run Mondays & Tuesdays; Online classes run Wednesdays & Thursdays.',
    ctaLabel: 'REGISTER',
    ctaHref: '#winepress-registration',
  },
  advanced: {
    id: 'advanced',
    sectionId: 'winepress-advanced-class',
    badge: 'Advanced',
    title: 'Advanced Class',
    subtitle: 'For Rooted Disciples',
    description:
      'This class is for believers who are already grounded in the Word and are ready to go deeper. If you have been walking with God and desire a more intensive discipleship experience, this class will challenge and sharpen you for greater Kingdom impact.',
    secondaryNote:
      'Includes New Testament reading, weekly practicums, intercessory labours, book reviews, departmental internships, and the compulsory 3-day prayer bootcamp.',
    ctaLabel: 'LEARN MORE',
    ctaHref: '#winepress-guidelines',
  },
};

export const WINEPRESS_ACTIVITIES_META = {
  heading: 'Activities',
  intro:
    'During the course of this program, there are activities lined up for us. These activities are designed to make us formidable disciples of Jesus in our various callings and ministries.',
  image: ASSETS.winepress.activities,
  imageAlt: 'RCN Warri ministers teaching during Winepress School of Discipleship',
  ctaLabel: 'LEARN MORE',
  ctaHref: '#winepress-registration',
};

export const WINEPRESS_ACTIVITIES: WinepressActivityItem[] = [
  {
    id: 'prayer-vigils',
    title: 'Prayer Vigils & Retreats',
    description:
      'Students participate in intercessory labours weekly. A compulsory 3-day prayer bootcamp takes place at the end of the program.',
  },
  {
    id: 'evangelism',
    title: 'Evangelism',
    description:
      'Students are practically introduced to sharing their faith. Onsite classes run Mondays & Tuesdays; Online classes run Wednesdays & Thursdays.',
  },
  {
    id: 'bible-reading',
    title: 'Bible Reading',
    description:
      'Students must complete the New Testament. A reading plan with dates and verses will be shared with all enrolled students.',
  },
  {
    id: 'outreach-program',
    title: 'Outreach Program',
    description:
      'Students organise a 2-day Outreach Program before graduation to sharpen their evangelistic and mission mindset.',
  },
];

export const WINEPRESS_REGISTRATION = {
  badge: 'Enrollment Temporarily Closed',
  heading: 'Register for the next Winepress batch',
  noticeTitle: 'Registration Temporarily Closed',
  noticeMessage:
    'Registration for the current Winepress batch is paused. Please check back soon or contact us for more information.',
  portalLabel: 'Official Registration Portal',
  steps: [
    { step: 'Step 01', title: 'Submit your online form' },
    { step: 'Step 02', title: 'Get notified on start date' },
    { step: 'Step 03', title: 'Class induction & startup' },
  ] as WinepressRegistrationStep[],
};

export const WINEPRESS_GUIDELINES_META = {
  heading: 'Guidelines',
  intro:
    'As we embark on this journey of faith, certain things are required of us. These requirements are core to the training you will receive over the next three months.',
  image: ASSETS.winepress.guidelines,
  imageAlt: 'Winepress graduate holding Certificate of Completion inside RCN Warri',
};

export const WINEPRESS_GUIDELINES: WinepressGuidelineItem[] = [
  {
    number: '01',
    lead: '75% Attendance Requirement:',
    detail: '75% attendance (online or onsite) is required for graduation.',
  },
  {
    number: '02',
    lead: 'Daily Bible Study Summaries:',
    detail: 'Daily online Bible study summaries are mandatory for all students.',
  },
  {
    number: '03',
    lead: 'Weekly Practicum Forms:',
    detail: 'Weekly practicum forms must be completed; online students receive submission links.',
  },
  {
    number: '04',
    lead: 'Daily Online Prayers:',
    detail: 'Daily online prayers — attendance is compulsory for all students.',
  },
  {
    number: '05',
    lead: 'Prayer Partner:',
    detail: 'Students must have a prayer partner throughout the program.',
  },
  {
    number: '06',
    lead: 'Bi-Weekly Saturday Evangelism:',
    detail:
      'Evangelism is held every Saturday bi-weekly. Online students evangelize at their locations.',
  },
  {
    number: '07',
    lead: 'Compulsory 3-Day Prayer Bootcamp:',
    detail: 'A compulsory 3-day prayer bootcamp takes place at the end of the program.',
  },
  {
    number: '08',
    lead: 'Reading & Book Review:',
    detail: 'Students must read at least 2 books and participate in a book review.',
  },
  {
    number: '09',
    lead: 'Church Department Internships:',
    detail: 'Internships in various church departments will be assigned.',
  },
  {
    number: '10',
    lead: 'Personal Weekly Fast:',
    detail: 'A personal weekly fast is expected of all enrolled students.',
  },
];

export const WINEPRESS_GALLERY_META = {
  tag: 'Gallery',
  heading: 'Moments of Impact',
  subtitle:
    'Witness the transformation and spiritual fellowship that defines our journey together.',
  ctaLabel: 'REGISTER FOR NEXT BATCH',
  ctaHref: '#winepress-registration',
};

export const WINEPRESS_GALLERY: WinepressGalleryPhoto[] = [
  {
    id: 'wp-moment-1',
    src: ASSETS.winepress.gallery1,
    caption: 'Graduation & Impartation Celebration',
    alt: 'Winepress graduates celebrating with certificates in hand inside the sanctuary',
  },
  {
    id: 'wp-moment-2',
    src: ASSETS.winepress.gallery2,
    caption: 'Worship & Consecration Together',
    alt: 'Winepress graduating students in white attire worshipping and praying fervently',
  },
  {
    id: 'wp-moment-3',
    src: ASSETS.winepress.gallery3,
    caption: 'Fellowship of Rooted Disciples',
    alt: 'Winepress disciples singing together while holding their graduation certificates',
  },
  {
    id: 'wp-moment-4',
    src: ASSETS.winepress.gallery4,
    caption: 'Commissioned for the Harvest',
    alt: 'Male Winepress graduates standing attentively with certificates of completion',
  },
];

export const WINEPRESS_TESTIMONIALS_META = {
  heading: 'Hear From Our Disciples',
  subtitle: 'Stories of doctrinal clarity, spiritual stability, and total devotion to Christ.',
};

export const WINEPRESS_TESTIMONIALS: WinepressTestimonial[] = [
  {
    id: 'komungeya-juliet',
    name: 'Komungeya Juliet',
    origin: 'Uganda',
    rating: 5,
    quote:
      'My name is Komungeya Juliet from Uganda. The time in Winepress was an answered prayer and I give all the Glory to God. As a young Christian I got introduced to the prosperity gospel. Not long after I joined RCN, discipleship happened. I have learnt that what took Jesus to the cross wasn\u2019t so I could have money but life. I have learnt that tribulation, suffering and persecution are part of the Christian journey and now I am sold out for Jesus. Amen.',
  },
  {
    id: 'elendu-chukwudi-joshua',
    name: 'Elendu Chukwudi Joshua',
    origin: 'Winepress Alumnus',
    rating: 5,
    quote:
      'Before attending Winepress, I was confused about the Christian faith despite being in church for many years. Through the teachings, I gained a clear understanding of biblical Christianity, the Trinity, baptism, and sound Bible interpretation. My spiritual life has been transformed, and I now study the Scriptures with greater understanding and conviction.',
  },
  {
    id: 'saint-choice-odemero',
    name: 'Saint Choice Odemero',
    origin: 'Winepress Alumnus',
    rating: 5,
    quote:
      'Before I joined Winepress I was not stable financially, spiritually, and I was confused with life. But during the Winepress I told God that my faith cannot carry it anymore — and before Winepress ended I got a good place and my spiritual life is better. If it is possible for me to attend Winepress again I will gladly attend.',
  },
];

export const WINEPRESS_CONTACT = {
  heading: 'Contact Winepress',
  description:
    'We are here to support your spiritual growth. Reach out through any of our official channels or visit us at our location in Warri.',
  image: ASSETS.home.event1,
  imageAlt: 'The Refinery — Remnant Christian Network Warri permanent site entrance',
  channels: [
    {
      id: 'location',
      label: 'Main Location',
      value: 'The Refinery, By Okpaka Junction, off DSC Expressway, Okpaka.',
      subtext: 'Warri, Delta State',
      internalTo: '/visit/#the-refinery',
    },
    {
      id: 'helpline',
      label: 'Helpline',
      value: '+234 8132405258',
      subtext: 'Mon – Sat, 9am – 5pm',
      href: 'tel:+2348132405258',
    },
    {
      id: 'email',
      label: 'Email',
      value: 'winepress@rcnwarri.org',
      subtext: 'Send us a message anytime',
      href: 'mailto:winepress@rcnwarri.org',
    },
  ] as WinepressContactChannel[],
  socials: [
    { label: 'Facebook', href: 'https://web.facebook.com/rcnwarri' },
    { label: 'X / Twitter', href: 'https://twitter.com/RcnWarri' },
    { label: 'YouTube', href: 'https://www.youtube.com/@RCNWarri' },
    { label: 'Instagram', href: 'https://www.instagram.com/rcnwarri/' },
  ],
};
