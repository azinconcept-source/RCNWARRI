import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CONGREGATIONS, SIDEBAR_ROUTE_ENTRIES, STORIES } from './data/siteData';
import { CmsProvider, useCms } from './context/CmsContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { AdminQuickBar } from './components/AdminQuickBar';
import { HomePage } from './pages/HomePage';
import { VisitPage } from './pages/VisitPage';
import { MessagesPage } from './pages/MessagesPage';
import { MessagesSectionId } from './data/messagesData';
import { WinepressPage } from './pages/WinepressPage';
import { WinepressSectionId } from './data/winepressData';
import { SeriesDetailPage } from './pages/SeriesDetailPage';
import { JoinGroupPage } from './pages/JoinGroupPage';
import { GivePage } from './pages/GivePage';
import { GiveSectionId } from './data/giveData';
import { PartnershipPage } from './pages/PartnershipPage';
import { PartnershipSectionId } from './data/partnershipData';
import { AboutPage } from './pages/AboutPage';
import { AboutSectionId } from './data/aboutData';
import { TheLoopPage } from './pages/TheLoopPage';
import { CongregationPage } from './pages/CongregationPage';
import { EventsPage } from './pages/EventsPage';
import { TheWeeklyPage } from './pages/TheWeeklyPage';
import { ContactPage } from './pages/ContactPage';
import { ContactSectionId } from './data/contactData';
import { StoriesArchivePage, StoryDetailPage } from './pages/StoriesPage';
import { PostDetailPage, PostsArchivePage } from './pages/PostsPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { StatementOfFaithPage } from './pages/StatementOfFaithPage';
import { SearchPage } from './pages/SearchPage';
import { MinistryPage } from './pages/MinistryPage';
import { ChurchPortalPage } from './pages/ChurchPortalPage';
import { WebsiteAdminPage } from './pages/WebsiteAdminPage';

const ABOUT_SECTION_ROUTES: Array<{ slug: string; section: AboutSectionId }> = [
  { slug: 'about-rcn-warri', section: 'about-rcn-warri' },
  { slug: 'our-mandate', section: 'our-mandate' },
  { slug: 'our-marching-orders', section: 'our-marching-orders' },
  { slug: 'our-culture-system', section: 'our-culture-system' },
  { slug: 'our-vision-mission', section: 'our-vision-mission' },
  { slug: 'core-values', section: 'core-values' },
];

const ABOUT_ROUTE_PATHS = ABOUT_SECTION_ROUTES.map((r) => `/${r.slug}`);

const MESSAGES_SECTION_ROUTES: Array<{ slug: string; section: MessagesSectionId }> = [
  { slug: 'messages', section: 'latest-messages' },
  { slug: 'sermon-series', section: 'sermon-series' },
  { slug: 'audio-messages', section: 'audio-messages' },
  { slug: 'video-messages', section: 'video-messages' },
  { slug: 'youtube-channel', section: 'youtube-channel' },
  { slug: 'message-archives', section: 'video-messages' },
  { slug: 'mixlr', section: 'audio-messages' },
];

const MESSAGES_ROUTE_PATHS = MESSAGES_SECTION_ROUTES.map((r) => `/${r.slug}`);

const WINEPRESS_SECTION_ROUTES: Array<{ slug: string; section: WinepressSectionId }> = [
  { slug: 'winepress', section: 'about-winepress' },
  { slug: 'about-winepress', section: 'about-winepress' },
  { slug: 'school-of-discipleship', section: 'school-of-discipleship' },
  { slug: 'winepress-activities', section: 'winepress-activities' },
  { slug: 'winepress-gallery', section: 'winepress-gallery' },
  { slug: 'winepress-guidelines', section: 'winepress-guidelines' },
  { slug: 'winepress-basic-class', section: 'winepress-basic-class' },
  { slug: 'winepress-advanced-class', section: 'winepress-advanced-class' },
  { slug: 'winepress-testimonials', section: 'winepress-testimonials' },
  { slug: 'winepress-registration', section: 'winepress-registration' },
  { slug: 'contact-winepress', section: 'contact-winepress' },
];

const WINEPRESS_ROUTE_PATHS = WINEPRESS_SECTION_ROUTES.map((r) => `/${r.slug}`);

const PARTNERSHIP_SECTION_ROUTES: Array<{ slug: string; section: PartnershipSectionId }> = [
  { slug: 'partner-with-us', section: 'partner-with-us' },
  { slug: 'partnership', section: 'partner-with-us' },
  { slug: 'about-rks', section: 'about-rks' },
  { slug: 'rks-mission-vision', section: 'rks-mission-vision' },
  { slug: 'rks-objectives', section: 'rks-objectives' },
  { slug: 'rks-committee', section: 'rks-committee' },
  { slug: 'partnership-commitment', section: 'partnership-commitment' },
  { slug: 'partnership-registration', section: 'partnership-registration' },
  { slug: 'make-partnership-payment', section: 'make-partnership-payment' },
  { slug: 'submit-payment-receipt', section: 'submit-payment-receipt' },
];

const PARTNERSHIP_ROUTE_PATHS = PARTNERSHIP_SECTION_ROUTES.map((r) => `/${r.slug}`);

const CONTACT_SECTION_ROUTES: Array<{ slug: string; section: ContactSectionId }> = [
  { slug: 'contact', section: 'contact-info' },
  { slug: 'contact-us', section: 'contact-info' },
  { slug: 'send-an-enquiry', section: 'send-an-enquiry' },
  { slug: 'prayer-requests', section: 'prayer-requests' },
  { slug: 'counselling', section: 'counselling' },
];

const CONTACT_ROUTE_PATHS = CONTACT_SECTION_ROUTES.map((r) => `/${r.slug}`);

const GIVE_SECTION_ROUTES: Array<{ slug: string; section: GiveSectionId }> = [
  { slug: 'give', section: 'paystack-give' },
  { slug: 'paystack-give', section: 'paystack-give' },
  { slug: 'general-donations', section: 'general-donations' },
  { slug: 'special-giving', section: 'special-giving' },
  { slug: 'giving-testimonies', section: 'giving-testimonies' },
  { slug: 'giving-payment-information', section: 'giving-payment-information' },
];

const GIVE_ROUTE_PATHS = GIVE_SECTION_ROUTES.map((r) => `/${r.slug}`);

const PLAIN_HEADER_PATHS = [
  '/join-a-group',
  '/about-mariners',
  ...ABOUT_ROUTE_PATHS,
  ...CONTACT_ROUTE_PATHS,
  '/the-weekly',
  '/leadership',
  '/statement-of-faith',
  '/privacy-policy',
];

const MENU_MINISTRY_SLUGS = [
  'rooted',
  'careers',
  'junior-high-jhm-live',
  'im-new',
  'volunteer-at-mariners',
  'baptism',
  'about-outreach',
  'local-outreach',
  'global-outreach',
  'city-outreach',
  'disaster-relief',
  'worship',
  'women',
  'men',
  'kids',
  'youth-night',
  'young-adults',
  'marriage',
  'care-recovery',
  'special-needs',
  'flourish',
  'parenting',
  'prayer',
  'chaplains',
  'weddings-memorials',
  'cafe',
  'food-pantry-thrift-store',
  'ell',
  'live-translations',
  'ibelieve',
  'privacy-policy',
];

const MERGED_VISIT_REDIRECTS: Array<{ slug: string; to: string }> = [
  { slug: 'the-refinery', to: '/visit/#the-refinery' },
  { slug: 'about-prayer-hubs', to: '/visit/#about-prayer-hubs' },
  { slug: 'sapele-prayer-hub', to: '/visit/#sapele-prayer-hub' },
  { slug: 'jeddo-prayer-hub', to: '/visit/#jeddo-prayer-hub' },
  { slug: 'oghara-prayer-hub', to: '/visit/#oghara-prayer-hub' },
  { slug: 'delsu-abraka-prayer-hub', to: '/visit/#delsu-abraka-prayer-hub' },
  { slug: 'join-a-prayer-hub', to: '/visit/#join-prayer-hub' },
  { slug: 'find-our-location', to: '/visit/' },
];

const AppShell: React.FC = () => {
  const { cms } = useCms();
  const { pathname, hash } = useLocation();
  const normalized = pathname.replace(/\/+$/, '') || '/';

  const isAdminRoute = normalized === '/admin' || normalized === '/website-admin';
  const isPlainHeader = PLAIN_HEADER_PATHS.includes(normalized);
  const isLoopPage = normalized === '/the-loop';
  const isAboutPage = ABOUT_ROUTE_PATHS.includes(normalized);
  const isMessagesPage = MESSAGES_ROUTE_PATHS.includes(normalized);
  const isWinepressPage = WINEPRESS_ROUTE_PATHS.includes(normalized);
  const isPartnershipPage = PARTNERSHIP_ROUTE_PATHS.includes(normalized);
  const isContactPage = CONTACT_ROUTE_PATHS.includes(normalized);
  const isGivePage = GIVE_ROUTE_PATHS.includes(normalized);

  useEffect(() => {
    if (
      isAboutPage ||
      isMessagesPage ||
      isWinepressPage ||
      isPartnershipPage ||
      isContactPage ||
      isGivePage ||
      isAdminRoute
    ) {
      return;
    }
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const targetId = hash.replace(/^#/, '');
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [
    pathname,
    hash,
    isAboutPage,
    isMessagesPage,
    isWinepressPage,
    isPartnershipPage,
    isContactPage,
    isGivePage,
    isAdminRoute,
  ]);

  if (isAdminRoute) {
    return <WebsiteAdminPage />;
  }

  const customCmsPages = cms.pages.filter((p) => p.type === 'custom' && p.slug.trim());

  return (
    <div id="page" className="site">
      <Header plainBanner={isPlainHeader} />
      <main id="primary" className="site-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<WebsiteAdminPage />} />
          <Route path="/admin/" element={<WebsiteAdminPage />} />
          <Route path="/website-admin" element={<WebsiteAdminPage />} />
          <Route path="/website-admin/" element={<WebsiteAdminPage />} />

          <Route path="/visit" element={<VisitPage />} />
          <Route path="/visit/" element={<VisitPage />} />
          {MERGED_VISIT_REDIRECTS.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<Navigate to={r.to} replace />} />
              <Route path={`/${r.slug}/`} element={<Navigate to={r.to} replace />} />
            </React.Fragment>
          ))}

          {/* All "Winepress" RCN Warri School of Discipleship Section Routes */}
          {WINEPRESS_SECTION_ROUTES.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<WinepressPage initialSection={r.section} />} />
              <Route path={`/${r.slug}/`} element={<WinepressPage initialSection={r.section} />} />
            </React.Fragment>
          ))}
          <Route path="/join-a-course" element={<Navigate to="/winepress/" replace />} />
          <Route path="/join-a-course/" element={<Navigate to="/winepress/" replace />} />

          {/* All "Messages" RCN Warri Section Routes */}
          {MESSAGES_SECTION_ROUTES.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<MessagesPage initialSection={r.section} />} />
              <Route path={`/${r.slug}/`} element={<MessagesPage initialSection={r.section} />} />
            </React.Fragment>
          ))}
          <Route path="/series/:slug" element={<SeriesDetailPage />} />
          <Route path="/series/:slug/" element={<SeriesDetailPage />} />
          <Route path="/join-a-group" element={<JoinGroupPage />} />
          <Route path="/join-a-group/" element={<JoinGroupPage />} />

          {/* All "Give" RCN Warri Paystack & Offline Giving Section Routes */}
          {GIVE_SECTION_ROUTES.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<GivePage initialSection={r.section} />} />
              <Route path={`/${r.slug}/`} element={<GivePage initialSection={r.section} />} />
            </React.Fragment>
          ))}

          {/* All "Partnership" RCN Warri RKS Section Routes */}
          {PARTNERSHIP_SECTION_ROUTES.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<PartnershipPage initialSection={r.section} />} />
              <Route path={`/${r.slug}/`} element={<PartnershipPage initialSection={r.section} />} />
            </React.Fragment>
          ))}

          {/* All "Who We Are" About RCN Warri Section Routes */}
          {ABOUT_SECTION_ROUTES.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<AboutPage initialSection={r.section} />} />
              <Route path={`/${r.slug}/`} element={<AboutPage initialSection={r.section} />} />
            </React.Fragment>
          ))}
          <Route path="/about-mariners" element={<Navigate to="/about-rcn-warri/" replace />} />
          <Route path="/about-mariners/" element={<Navigate to="/about-rcn-warri/" replace />} />
          <Route path="/about" element={<Navigate to="/about-rcn-warri/" replace />} />
          <Route path="/about/" element={<Navigate to="/about-rcn-warri/" replace />} />
          <Route path="/who-we-are" element={<Navigate to="/about-rcn-warri/" replace />} />
          <Route path="/who-we-are/" element={<Navigate to="/about-rcn-warri/" replace />} />
          <Route
            path="/pastoral-team"
            element={<Navigate to="/about-rcn-warri/#pastoral-team" replace />}
          />
          <Route
            path="/pastoral-team/"
            element={<Navigate to="/about-rcn-warri/#pastoral-team" replace />}
          />

          <Route path="/the-loop" element={<TheLoopPage />} />
          <Route path="/the-loop/" element={<TheLoopPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/" element={<EventsPage />} />
          <Route path="/the-weekly" element={<TheWeeklyPage />} />
          <Route path="/the-weekly/" element={<TheWeeklyPage />} />

          {/* All "Contact Us" RCN Warri Section Routes */}
          {CONTACT_SECTION_ROUTES.map((r) => (
            <React.Fragment key={r.slug}>
              <Route path={`/${r.slug}`} element={<ContactPage initialSection={r.section} />} />
              <Route path={`/${r.slug}/`} element={<ContactPage initialSection={r.section} />} />
            </React.Fragment>
          ))}

          {/* Our Testimonies Archive & Details (also keeps legacy /channels/stories/ routes working) */}
          <Route path="/testimonies" element={<StoriesArchivePage />} />
          <Route path="/testimonies/" element={<StoriesArchivePage />} />
          <Route path="/testimonies/:slug" element={<StoryDetailPage />} />
          <Route path="/testimonies/:slug/" element={<StoryDetailPage />} />
          <Route path="/channels/testimonies" element={<StoriesArchivePage />} />
          <Route path="/channels/testimonies/" element={<StoriesArchivePage />} />
          <Route path="/channels/stories" element={<StoriesArchivePage />} />
          <Route path="/channels/stories/" element={<StoriesArchivePage />} />

          {/* Posts & Ministry Updates */}
          <Route path="/posts" element={<PostsArchivePage />} />
          <Route path="/posts/" element={<PostsArchivePage />} />
          <Route path="/posts/:slug" element={<PostDetailPage />} />
          <Route path="/posts/:slug/" element={<PostDetailPage />} />

          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/leadership/" element={<LeadershipPage />} />
          <Route path="/statement-of-faith" element={<StatementOfFaithPage />} />
          <Route path="/statement-of-faith/" element={<StatementOfFaithPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/search/" element={<SearchPage />} />
          <Route path="/church-portal" element={<ChurchPortalPage />} />
          <Route path="/church-portal/" element={<ChurchPortalPage />} />
          <Route
            path="/irvine/singles/*"
            element={<MinistryPage pageKey="singles" fallbackTitle="Singles Ministry" />}
          />

          {/* Custom Pages created in Website Admin */}
          {customCmsPages.map((p) => (
            <React.Fragment key={p.id}>
              <Route
                path={`/${p.slug}`}
                element={
                  <MinistryPage pageKey={p.slug} fallbackTitle={p.title} fallbackKicker={p.kicker} />
                }
              />
              <Route
                path={`/${p.slug}/`}
                element={
                  <MinistryPage pageKey={p.slug} fallbackTitle={p.title} fallbackKicker={p.kicker} />
                }
              />
            </React.Fragment>
          ))}

          {/* All 17 Congregation / Location Routes */}
          {CONGREGATIONS.map((c) => (
            <React.Fragment key={c.slug}>
              <Route path={`/${c.slug}`} element={<CongregationPage slug={c.slug} />} />
              <Route path={`/${c.slug}/`} element={<CongregationPage slug={c.slug} />} />
            </React.Fragment>
          ))}

          {/* Legacy & CMS Testimony Slug Routes (deduplicated) */}
          {Array.from(
            new Set([
              ...STORIES.map((s) => s.slug),
              ...cms.posts.testimonies.map((s) => s.slug).filter(Boolean),
            ])
          ).map((slug) => (
            <React.Fragment key={`story-route-${slug}`}>
              <Route path={`/${slug}`} element={<StoryDetailPage slug={slug} />} />
              <Route path={`/${slug}/`} element={<StoryDetailPage slug={slug} />} />
            </React.Fragment>
          ))}

          {/* All RCN Warri Sidebar Navigation Routes */}
          {SIDEBAR_ROUTE_ENTRIES.map((entry) => (
            <React.Fragment key={entry.slug}>
              <Route
                path={`/${entry.slug}`}
                element={
                  <MinistryPage
                    pageKey={entry.slug}
                    fallbackTitle={entry.title}
                    fallbackKicker={entry.kicker}
                  />
                }
              />
              <Route
                path={`/${entry.slug}/`}
                element={
                  <MinistryPage
                    pageKey={entry.slug}
                    fallbackTitle={entry.title}
                    fallbackKicker={entry.kicker}
                  />
                }
              />
            </React.Fragment>
          ))}

          {/* All Menu Ministry, Outreach & Resource Routes */}
          {MENU_MINISTRY_SLUGS.map((slug) => (
            <React.Fragment key={slug}>
              <Route path={`/${slug}`} element={<MinistryPage pageKey={slug} />} />
              <Route path={`/${slug}/`} element={<MinistryPage pageKey={slug} />} />
            </React.Fragment>
          ))}

          {/* Fallback to Homepage */}
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      {!isLoopPage && <Footer />}
      <CookieBanner />
      <AdminQuickBar />
    </div>
  );
};

export const App: React.FC = () => (
  <BrowserRouter>
    <CmsProvider>
      <AppShell />
    </CmsProvider>
  </BrowserRouter>
);

export default App;
