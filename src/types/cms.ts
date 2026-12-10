export type PublishStatus = 'published' | 'draft' | 'hidden';
export type AnnouncementStatus = 'published' | 'draft' | 'archived';

export interface CmsSiteSettings {
  siteName: string;
  shareTitle: string;
  shareDescription: string;
  shareImage: string;
  logoLight: string;
  logoDark: string;
  socialLinks: {
    instagram: string;
    facebook: string;
    youtube: string;
    spotify: string;
  };
  footerNewsletterText: string;
  footerNewsletterCtaLabel: string;
  footerNewsletterCtaTo: string;
  footerCopyright: string;
  adminPasscode: string;
}

export interface CmsPageItem {
  id: string;
  slug: string;
  type: 'core' | 'ministry' | 'custom';
  status: PublishStatus;
  kicker: string;
  title: string;
  subtitle: string;
  heroImage: string;
  plainBanner?: boolean;
  body: string[];
  ctaLabel?: string;
  ctaTo?: string;
  showConnectForm?: boolean;
  showInMenu?: boolean;
  seoTitle?: string;
  seoDescription?: string;
  updatedAt: string;
}

export interface CmsMediaAsset {
  id: string;
  name: string;
  url: string;
  category: string;
  alt: string;
  uploadedAt: string;
  source: 'upload' | 'url' | 'project';
}

export interface CmsImageSlots {
  logoLight: string;
  logoDark: string;
  shareImage: string;
  giveBannerDesktop: string;
  giveBannerMobile: string;
  featuredProgramBanner: string;
  aboutHero: string;
  messagesHero: string;
  campusMap: string;
}

export interface CmsTestimony {
  id: string;
  slug: string;
  kicker: string;
  quote: string;
  fullText: string;
  duration: string;
  congregation: string;
  image: string;
  videoUrl?: string;
  status: 'published' | 'draft';
  featured?: boolean;
  publishedAt: string;
}

export interface CmsArticlePost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  excerpt: string;
  content: string[];
  coverImage: string;
  status: 'published' | 'draft';
  featured?: boolean;
  publishedAt: string;
}

export interface CmsSocialPost {
  id: string;
  area: 'one' | 'two' | 'three' | 'four' | 'five' | 'six' | 'seven';
  image: string;
  href: string;
  type: 'photo' | 'video' | 'carousel';
  caption: string;
  visible: boolean;
}

export interface CmsPostsData {
  testimonies: CmsTestimony[];
  articles: CmsArticlePost[];
  socialPosts: CmsSocialPost[];
}

export interface CmsAnnouncementBanner {
  enabled: boolean;
  badge: string;
  message: string;
  ctaLabel: string;
  ctaTo: string;
  theme: 'teal' | 'coral' | 'navy' | 'gold' | 'emerald';
  dismissible: boolean;
}

export interface CmsAnnouncementPopup {
  enabled: boolean;
  eyebrow: string;
  title: string;
  subtitle: string;
  dates: string;
  ctaLabel: string;
  ctaTo: string;
  caption: string;
  image?: string;
  showOncePerSession: boolean;
}

export interface CmsAnnouncementItem {
  id: string;
  title: string;
  category: string;
  dateLabel: string;
  location: string;
  summary: string;
  ctaLabel: string;
  ctaTo: string;
  pinned: boolean;
  status: AnnouncementStatus;
  createdAt: string;
}

export interface CmsAnnouncementsData {
  banner: CmsAnnouncementBanner;
  popup: CmsAnnouncementPopup;
  items: CmsAnnouncementItem[];
}

export interface CmsHeroSlide {
  id: string;
  pillar: string;
  headline: string;
  alt: string;
  visible: boolean;
}

export interface CmsHeroBackground {
  id: string;
  image: string;
  alt: string;
  visible: boolean;
}

export interface CmsHomeProgramCard {
  id: string;
  imageSrc: string;
  title: string;
  description: string;
  summary: string;
  details: string[];
  ctaLabel: string;
  ctaTo: string;
  visible: boolean;
}

export interface CmsUpcomingFeaturedCard {
  enabled: boolean;
  tabNumber: string;
  title: string;
  tabMeta: string;
  image: string;
  alt: string;
  to: string;
}

export interface CmsUpcomingProgramCard {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  meta: string;
  ctaLabel: string;
  to: string;
  image: string;
  alt: string;
  visible: boolean;
}

export interface CmsBookItem {
  id: string;
  title: string;
  meta: string;
  description: string;
  buyUrl: string;
  image: string;
  alt: string;
  visible: boolean;
}

export interface CmsLoopMorphSlide {
  id: string;
  heading: string;
  body: string;
  visible: boolean;
}

export interface CmsLoopStage {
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
  visible: boolean;
}

export interface CmsCarouselsData {
  heroIntervalMs: number;
  heroSlides: CmsHeroSlide[];
  heroBackgrounds: CmsHeroBackground[];
  homeProgramsAutoSlide: boolean;
  homeProgramsIntervalMs: number;
  homePrograms: CmsHomeProgramCard[];
  upcomingFeaturedCard: CmsUpcomingFeaturedCard;
  upcomingPrograms: CmsUpcomingProgramCard[];
  books: CmsBookItem[];
  loopMorphSlides: CmsLoopMorphSlide[];
  loopStages: CmsLoopStage[];
}

export type HomepageSectionKey =
  | 'hero'
  | 'homePrograms'
  | 'announcements'
  | 'giveBanner'
  | 'upcomingPrograms'
  | 'booksAvailable'
  | 'transformationalLoop'
  | 'testimonies'
  | 'postsFeed'
  | 'socialFeed';

export interface CmsWebsiteSection {
  id: HomepageSectionKey;
  label: string;
  description: string;
  visible: boolean;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
  ctaTo?: string;
  secondaryLabel?: string;
  extraText?: string;
}

export interface CmsContentState {
  version: number;
  updatedAt: string;
  settings: CmsSiteSettings;
  imageSlots: CmsImageSlots;
  customMedia: CmsMediaAsset[];
  pages: CmsPageItem[];
  posts: CmsPostsData;
  announcements: CmsAnnouncementsData;
  carousels: CmsCarouselsData;
  sections: CmsWebsiteSection[];
}

export interface CmsSnapshot {
  id: string;
  savedAt: string;
  label: string;
  data: CmsContentState;
}
