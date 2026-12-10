import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'motion/react';
import { ASSETS } from '../data/assets';
import {
  WINEPRESS_ACTIVITIES,
  WINEPRESS_ACTIVITIES_META,
  WINEPRESS_CLASSES,
  WINEPRESS_CONTACT,
  WINEPRESS_GALLERY,
  WINEPRESS_GALLERY_META,
  WINEPRESS_GUIDELINES,
  WINEPRESS_GUIDELINES_META,
  WINEPRESS_HERO,
  WINEPRESS_INTRO,
  WINEPRESS_REGISTRATION,
  WINEPRESS_STATS,
  WINEPRESS_TESTIMONIALS,
  WINEPRESS_TESTIMONIALS_META,
  WinepressSectionId,
} from '../data/winepressData';
import {
  ThreeMonthTimerBox,
  TimeMachineItem,
  TimeMachineStack,
} from '../components/TimeMachineStack';

interface WinepressPageProps {
  initialSection?: WinepressSectionId;
}

const LocationPinSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const PhoneSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MailSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const TIME_MACHINE_GALLERY_ITEMS: TimeMachineItem[] = [
  ...WINEPRESS_GALLERY.map((g) => ({
    id: g.id,
    src: g.src,
    title: g.caption,
    subtitle: 'Winepress — School of Discipleship',
    alt: g.alt,
  })),
  {
    id: 'tm-hero-grad',
    src: ASSETS.winepress.heroGrad,
    title: 'Graduation & Commissioning',
    subtitle: 'Remnant Christian Network Warri',
    alt: WINEPRESS_INTRO.imageAlt,
  },
  {
    id: 'tm-activities',
    src: ASSETS.winepress.activities,
    title: 'Word & Prayer Equipping',
    subtitle: 'Weekly Onsite & Online Sessions',
    alt: WINEPRESS_ACTIVITIES_META.imageAlt,
  },
  {
    id: 'tm-guidelines',
    src: ASSETS.winepress.guidelines,
    title: 'Certificate of Completion',
    subtitle: '3 Months Intensive Training',
    alt: WINEPRESS_GUIDELINES_META.imageAlt,
  },
  {
    id: 'tm-botanical',
    src: ASSETS.winepress.artBotanicalVine,
    title: 'Abiding in the True Vine',
    subtitle: 'Malachi 1:11 · John 15',
    alt: 'Botanical vine fruit illustration for Winepress School of Discipleship',
  },
];

export const WinepressPage: React.FC<WinepressPageProps> = ({
  initialSection = 'about-winepress',
}) => {
  const location = useLocation();

  // Section scroll refs for scroll-driven transitions
  const introRef = useRef<HTMLElement | null>(null);
  const basicRef = useRef<HTMLElement | null>(null);
  const advancedRef = useRef<HTMLElement | null>(null);
  const activitiesRef = useRef<HTMLElement | null>(null);
  const guidelinesRef = useRef<HTMLElement | null>(null);

  // Band 1 (Text Body 1): image left moves out left, smaller text right moves out right
  const { scrollYProgress: introScroll } = useScroll({
    target: introRef,
    offset: ['start end', 'end start'],
  });
  const introImgX = useTransform(introScroll, [0, 0.32, 0.68, 1], [-65, 0, 0, -110]);
  const introImgScale = useTransform(introScroll, [0, 0.32, 0.68, 1], [0.93, 1, 1, 0.92]);
  const introTextX = useTransform(introScroll, [0, 0.32, 0.68, 1], [65, 0, 0, 110]);
  const introOpacity = useTransform(introScroll, [0, 0.22, 0.78, 1], [0.35, 1, 1, 0.25]);

  // Band 2 (Basic Class — Text Body 3 on LEFT, Green Grapes image on right transitioning out)
  const { scrollYProgress: basicScroll } = useScroll({
    target: basicRef,
    offset: ['start end', 'end start'],
  });
  const basicTextX = useTransform(basicScroll, [0, 0.32, 0.68, 1], [-55, 0, 0, -90]);
  const basicArtX = useTransform(basicScroll, [0, 0.32, 0.68, 1], [55, 0, 0, 95]);
  const basicArtScale = useTransform(basicScroll, [0, 0.32, 0.68, 1], [0.9, 1, 1, 0.9]);

  // Band 3 (Advanced Class — D removed, Purple Grapes at extreme left edge transitioning out)
  const { scrollYProgress: advancedScroll } = useScroll({
    target: advancedRef,
    offset: ['start end', 'end start'],
  });
  const advArtX = useTransform(advancedScroll, [0, 0.32, 0.68, 1], [-85, 0, 0, -115]);
  const advTextX = useTransform(advancedScroll, [0, 0.32, 0.68, 1], [55, 0, 0, 90]);

  // Band 4 (Text Body 5 — Stackable Activity Headings revealing & disappearing on scroll)
  const { scrollYProgress: activitiesScroll } = useScroll({
    target: activitiesRef,
    offset: ['start center', 'end center'],
  });
  const [activeActivityIdx, setActiveActivityIdx] = useState(0);
  const manualOverrideRef = useRef<number>(0);

  useMotionValueEvent(activitiesScroll, 'change', (latest) => {
    if (Date.now() - manualOverrideRef.current < 1600) return;
    const count = WINEPRESS_ACTIVITIES.length;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const idx = Math.floor(clamped * count);
    setActiveActivityIdx((prev) => (prev === idx ? prev : idx));
  });

  // Band 7 (Guidelines — Image & Text side by side, transitioning UP and DOWN when scrolling out)
  const { scrollYProgress: guidelinesScroll } = useScroll({
    target: guidelinesRef,
    offset: ['start end', 'end start'],
  });
  const guideImgY = useTransform(guidelinesScroll, [0, 0.32, 0.68, 1], [44, 0, 0, -82]);
  const guideTextY = useTransform(guidelinesScroll, [0, 0.32, 0.68, 1], [-34, 0, 0, 74]);

  // Interactive Next-Batch Waitlist Notification state
  const [notifyName, setNotifyName] = useState('');
  const [notifyContact, setNotifyContact] = useState('');
  const [notifyClass, setNotifyClass] = useState<'Basic Class' | 'Advanced Class'>('Basic Class');
  const [notifyMode, setNotifyMode] = useState<'Onsite (Mon & Tue)' | 'Online (Wed & Thu)'>(
    'Onsite (Mon & Tue)'
  );
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  // Interactive Gallery Lightbox state
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  // Sync document title and scroll smoothly to targeted Winepress section on route/hash arrival
  useEffect(() => {
    const hashId = location.hash.replace(/^#/, '') as WinepressSectionId | '';
    const targetSection: WinepressSectionId = (hashId || initialSection) as WinepressSectionId;

    const titleMap: Record<WinepressSectionId, string> = {
      'about-winepress': 'Winepress – School of Discipleship - RCN Warri',
      'school-of-discipleship': 'Winepress – School of Discipleship - RCN Warri',
      'winepress-basic-class': 'Basic Class — Winepress School of Discipleship - RCN Warri',
      'winepress-advanced-class': 'Advanced Class — Winepress School of Discipleship - RCN Warri',
      'winepress-activities': 'Activities — Winepress School of Discipleship - RCN Warri',
      'winepress-registration': 'Registration — Winepress School of Discipleship - RCN Warri',
      'contact-winepress': 'Contact Winepress — RCN Warri',
      'winepress-guidelines': 'Guidelines — Winepress School of Discipleship - RCN Warri',
      'winepress-gallery': 'Gallery — Winepress School of Discipleship - RCN Warri',
      'winepress-testimonials': 'Testimonials — Winepress School of Discipleship - RCN Warri',
    };
    document.title = titleMap[targetSection] || 'Winepress – School of Discipleship - RCN Warri';

    const timer = window.setTimeout(() => {
      if (targetSection === 'about-winepress' || targetSection === 'school-of-discipleship') {
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
      const el = document.getElementById(targetSection);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 65);

    return () => window.clearTimeout(timer);
  }, [initialSection, location.pathname, location.hash]);

  // Escape / Arrow keys for Gallery Lightbox
  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % TIME_MACHINE_GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + TIME_MACHINE_GALLERY_ITEMS.length) % TIME_MACHINE_GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const handleAnchorScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const cleanId = targetId.replace(/^#/, '');
    const target = document.getElementById(cleanId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyName.trim() || !notifyContact.trim()) return;
    setNotifySubmitted(true);
  };

  const activePhoto = lightboxIdx !== null ? TIME_MACHINE_GALLERY_ITEMS[lightboxIdx] : null;
  const remainingStats = WINEPRESS_STATS.slice(1);

  return (
    <div data-page-namespace="winepress" id="about-winepress">
      {/* BAND 0 — MARINERS #1A374F NAVY PAGE BANNER */}
      <section
        id="school-of-discipleship"
        className="wp-course-banner"
        aria-label="Winepress School of Discipleship Header"
      >
        <nav className="wp-course-banner__breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">{WINEPRESS_HERO.breadcrumbParent}</Link>
          <span className="wp-course-banner__sep" aria-hidden="true">
            ›
          </span>
          <span>{WINEPRESS_HERO.breadcrumbCurrent}</span>
        </nav>

        <div className="wp-course-banner__inner">
          <h1 id="page-title" className="wp-course-banner__title">
            {WINEPRESS_HERO.title}
          </h1>
          <p className="wp-course-banner__kicker">{WINEPRESS_HERO.kicker}</p>
        </div>
      </section>

      {/* BAND 1 — TEXT BODY 1 (Smaller, Right) + Left Image moving out left/right + Centered TEXT BODY 2 with 3->2->1 Timer */}
      <section ref={introRef} className="wp-band wp-band--white" aria-label="About Winepress">
        <div className="wp-inner">
          <div className="wp-cols wp-cols--intro-compact">
            <motion.div
              className="wp-col"
              style={{ x: introImgX, scale: introImgScale, opacity: introOpacity }}
            >
              <div className="wp-tm-frame">
                <div className="wp-intro-photo">
                  <img src={WINEPRESS_INTRO.image} alt={WINEPRESS_INTRO.imageAlt} />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="wp-col wp-intro-right"
              style={{ x: introTextX, opacity: introOpacity }}
            >
              <p className="wp-body wp-body--compact">{WINEPRESS_INTRO.leadParagraph}</p>
              <p className="wp-body wp-body--compact">
                {WINEPRESS_INTRO.welcomeParagraph} Review our{' '}
                <a
                  href="#winepress-guidelines"
                  className="wp-inline-link"
                  onClick={(e) => handleAnchorScroll(e, '#winepress-guidelines')}
                >
                  {WINEPRESS_INTRO.guidelinesLinkText}
                </a>{' '}
                or get in touch with our team{' '}
                <a href={`mailto:${WINEPRESS_INTRO.contactEmail}`} className="wp-inline-link">
                  {WINEPRESS_INTRO.contactLinkText}
                </a>
                .
              </p>
            </motion.div>
          </div>

          {/* TEXT BODY 2 — Centered in the middle with Square 3->2->1 Countdown Timer Box */}
          <div className="wp-stats-centered" aria-label="Winepress program overview">
            <ThreeMonthTimerBox />
            {remainingStats.map((stat) => (
              <div key={stat.value} className="wp-stat-cell wp-stat-cell--centered">
                <div className="wp-stat-cell__value">{stat.value}</div>
                <div className="wp-stat-cell__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 2 — MINT/AQUA (#7BC7CF) BASIC CLASS (Text Body 3 to the LEFT + Green Grapes Art transitioning out) */}
      <section
        id={WINEPRESS_CLASSES.basic.sectionId}
        ref={basicRef}
        className="wp-band wp-band--mint wp-band--basic"
        aria-label="Basic Class"
      >
        <div className="wp-inner">
          <div className="wp-cols">
            <motion.div className="wp-col wp-basic-copy" style={{ x: basicTextX }}>
              <span className="wp-class-eyebrow">{WINEPRESS_CLASSES.basic.subtitle}</span>
              <h2 className="wp-h3">{WINEPRESS_CLASSES.basic.title}</h2>
              <p className="wp-body">{WINEPRESS_CLASSES.basic.description}</p>
              <p className="wp-body">{WINEPRESS_CLASSES.basic.secondaryNote}</p>
              <a
                href={WINEPRESS_CLASSES.basic.ctaHref}
                className="wp-course-btn"
                onClick={(e) => handleAnchorScroll(e, WINEPRESS_CLASSES.basic.ctaHref)}
              >
                {WINEPRESS_CLASSES.basic.ctaLabel}
              </a>
            </motion.div>

            <motion.div
              className="wp-col wp-col--center wp-basic-art"
              style={{ x: basicArtX, scale: basicArtScale }}
            >
              <div className="wp-tm-frame wp-tm-frame--art">
                <img
                  src={ASSETS.winepress.artGreenGrapes}
                  alt="Green grapes illustration for Winepress Basic Class"
                  className="wp-class-art-img"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 3 — BLUE (#3364A0) ADVANCED CLASS (D removed; Purple Grapes pushed to extreme left edge) */}
      <section
        id={WINEPRESS_CLASSES.advanced.sectionId}
        ref={advancedRef}
        className="wp-band wp-band--blue wp-band--edge-left"
        aria-label="Advanced Class"
      >
        <div className="wp-edge-split">
          <motion.div className="wp-edge-split__art" style={{ x: advArtX }}>
            <div className="wp-tm-frame wp-tm-frame--edge-left">
              <img
                src={ASSETS.winepress.artPurpleGrapes}
                alt="Purple grapes illustration for Winepress Advanced Class"
                className="wp-class-art-img"
              />
            </div>
          </motion.div>

          <motion.div className="wp-edge-split__copy" style={{ x: advTextX }}>
            <span className="wp-class-eyebrow wp-class-eyebrow--light">
              {WINEPRESS_CLASSES.advanced.subtitle}
            </span>
            <h2 className="wp-h4">{WINEPRESS_CLASSES.advanced.title}</h2>
            <p className="wp-body">{WINEPRESS_CLASSES.advanced.description}</p>
            <p className="wp-body">{WINEPRESS_CLASSES.advanced.secondaryNote}</p>
            <a
              href={WINEPRESS_CLASSES.advanced.ctaHref}
              className="wp-course-btn"
              onClick={(e) => handleAnchorScroll(e, WINEPRESS_CLASSES.advanced.ctaHref)}
            >
              {WINEPRESS_CLASSES.advanced.ctaLabel}
            </a>
          </motion.div>
        </div>
      </section>

      {/* BAND 4 — TEAL (#39A1B1) ACTIVITIES (Text Body 5 — Stackable Headings with Scroll Reveal/Disappear) */}
      <section
        id="winepress-activities"
        ref={activitiesRef}
        className="wp-band wp-band--teal"
        aria-label="Winepress Activities"
      >
        <div className="wp-inner">
          <div className="wp-cols wp-cols--top">
            <div className="wp-col wp-col--center wp-activities-sticky-media">
              <div className="wp-tm-frame wp-activities-photo-wrap">
                <div className="wp-media-rounded wp-activities-photo">
                  <img
                    src={WINEPRESS_ACTIVITIES_META.image}
                    alt={WINEPRESS_ACTIVITIES_META.imageAlt}
                  />
                </div>
              </div>
              <a
                href={WINEPRESS_ACTIVITIES_META.ctaHref}
                className="wp-course-btn"
                onClick={(e) => handleAnchorScroll(e, WINEPRESS_ACTIVITIES_META.ctaHref)}
              >
                {WINEPRESS_ACTIVITIES_META.ctaLabel}
              </a>
            </div>

            <div className="wp-col">
              <p className="wp-body" style={{ fontWeight: 500, marginBottom: 24 }}>
                {WINEPRESS_ACTIVITIES_META.intro}
              </p>

              <div className="wp-stack-accordion" role="list" aria-label="Winepress activities">
                {WINEPRESS_ACTIVITIES.map((act, idx) => {
                  const isActive = idx === activeActivityIdx;
                  return (
                    <div
                      key={act.id}
                      role="listitem"
                      className={`wp-stack-item${isActive ? ' is-open' : ''}`}
                      style={{ top: `${86 + idx * 54}px` }}
                    >
                      <button
                        type="button"
                        className="wp-stack-item__head"
                        aria-expanded={isActive}
                        onClick={() => {
                          manualOverrideRef.current = Date.now();
                          setActiveActivityIdx(idx);
                        }}
                      >
                        <span className="wp-stack-item__index">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="wp-stack-item__title">{act.title}</span>
                        <span className="wp-stack-item__chevron" aria-hidden="true">
                          {isActive ? '−' : '+'}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            key={`${act.id}-body`}
                            className="wp-stack-item__body-wrap"
                            initial={{ height: 0, opacity: 0, y: -6 }}
                            animate={{ height: 'auto', opacity: 1, y: 0 }}
                            exit={{ height: 0, opacity: 0, y: -6 }}
                            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <p className="wp-stack-item__body">{act.description}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 5 — NAVY (#1A374F) REGISTRATION (ONLY Status Banner + Small Form Card with Overlapping Image without covering text) */}
      <section
        id="winepress-registration"
        className="wp-band wp-band--navy"
        aria-label="Winepress Registration"
      >
        <div className="wp-inner">
          {/* Status Banner */}
          <div className="wp-reg-status-banner" role="status">
            <span className="wp-portal-square__dot" aria-hidden="true" />
            <span>
              <strong>{WINEPRESS_REGISTRATION.badge}</strong> —{' '}
              {WINEPRESS_REGISTRATION.noticeMessage}
            </span>
          </div>

          {/* Small Form Card with Overlapping Illustration (never covering text) */}
          <div className="wp-reg-compact-stage">
            <div className="wp-reg-compact-card">
              <div className="wp-reg-compact-card__content">
                <span className="wp-reg-compact-card__kicker">
                  {WINEPRESS_REGISTRATION.portalLabel}
                </span>
                <h2 className="wp-reg-compact-card__title">{WINEPRESS_REGISTRATION.heading}</h2>

                {notifySubmitted ? (
                  <div className="wp-notify-success wp-notify-success--card" role="status">
                    Thank you, <strong>{notifyName}</strong>. We have noted your interest in{' '}
                    <strong>{notifyClass}</strong> ({notifyMode}) and will notify{' '}
                    <strong>{notifyContact}</strong> once enrollment opens.
                  </div>
                ) : (
                  <form className="wp-notify-form wp-notify-form--card" onSubmit={handleNotifySubmit}>
                    <div className="wp-notify-row">
                      <input
                        type="text"
                        className="wp-notify-input wp-notify-input--light"
                        placeholder="Full name"
                        aria-label="Full name"
                        value={notifyName}
                        onChange={(e) => setNotifyName(e.target.value)}
                        required
                      />
                      <input
                        type="text"
                        className="wp-notify-input wp-notify-input--light"
                        placeholder="Email or phone"
                        aria-label="Email or phone number"
                        value={notifyContact}
                        onChange={(e) => setNotifyContact(e.target.value)}
                        required
                      />
                    </div>
                    <div className="wp-notify-row">
                      <select
                        className="wp-notify-select wp-notify-select--light"
                        aria-label="Preferred class category"
                        value={notifyClass}
                        onChange={(e) =>
                          setNotifyClass(e.target.value as 'Basic Class' | 'Advanced Class')
                        }
                      >
                        <option value="Basic Class">Basic Class</option>
                        <option value="Advanced Class">Advanced Class</option>
                      </select>
                      <select
                        className="wp-notify-select wp-notify-select--light"
                        aria-label="Preferred mode of attendance"
                        value={notifyMode}
                        onChange={(e) =>
                          setNotifyMode(
                            e.target.value as 'Onsite (Mon & Tue)' | 'Online (Wed & Thu)'
                          )
                        }
                      >
                        <option value="Onsite (Mon & Tue)">Onsite (Mon &amp; Tue)</option>
                        <option value="Online (Wed & Thu)">Online (Wed &amp; Thu)</option>
                      </select>
                    </div>
                    <div className="wp-notify-actions">
                      <button type="submit" className="wp-course-btn">
                        NOTIFY ME
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Overlapping Illustration anchored into dedicated right art pocket (zero text overlap) */}
              <div className="wp-reg-overlap-art" aria-hidden="true">
                <div className="wp-tm-frame wp-tm-frame--overlap">
                  <img
                    src={ASSETS.winepress.artWineSketch}
                    alt=""
                    className="wp-reg-overlap-art__img"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 6 — BLUE (#3364A0) CONTACT WINEPRESS (Auditorium image removed — Stylish Main Location, Helpline, Email) */}
      <section
        id="contact-winepress"
        className="wp-band wp-band--blue"
        aria-label="Contact Winepress"
      >
        <div className="wp-inner">
          <div className="wp-contact-header">
            <h2 className="wp-h2 wp-contact-header__title">{WINEPRESS_CONTACT.heading}</h2>
            <p className="wp-body wp-contact-header__desc">{WINEPRESS_CONTACT.description}</p>
          </div>

          <div className="wp-contact-cards">
            {WINEPRESS_CONTACT.channels.map((ch) => (
              <div key={ch.id} className="wp-contact-card">
                <div className="wp-contact-card__icon">
                  {ch.id === 'location' ? (
                    <LocationPinSvg />
                  ) : ch.id === 'helpline' ? (
                    <PhoneSvg />
                  ) : (
                    <MailSvg />
                  )}
                </div>
                <span className="wp-contact-card__label">{ch.label}</span>
                <div className="wp-contact-card__value">
                  {ch.href ? (
                    <a href={ch.href}>{ch.value}</a>
                  ) : ch.internalTo ? (
                    <Link to={ch.internalTo}>{ch.value}</Link>
                  ) : (
                    <span>{ch.value}</span>
                  )}
                </div>
                <span className="wp-contact-card__sub">{ch.subtext}</span>
              </div>
            ))}
          </div>

          <div className="wp-contact-footer-cta">
            <a href="mailto:winepress@rcnwarri.org" className="wp-course-btn">
              EMAIL WINEPRESS
            </a>
          </div>
        </div>
      </section>

      {/* BAND 7 — LIGHT GREY (#EFF4F4) GUIDELINES (Image & Text side-by-side transitioning UP and DOWN on scroll) */}
      <section
        id="winepress-guidelines"
        ref={guidelinesRef}
        className="wp-band wp-band--grey"
        aria-label="Winepress Guidelines"
      >
        <div className="wp-inner">
          <div className="wp-guidelines-header">
            <h2 className="wp-h2">{WINEPRESS_GUIDELINES_META.heading}</h2>
            <p className="wp-body">{WINEPRESS_GUIDELINES_META.intro}</p>
          </div>

          <div className="wp-guidelines-layout">
            <motion.div className="wp-guidelines-photo-col" style={{ y: guideImgY }}>
              <div className="wp-tm-frame">
                <div className="wp-guidelines-photo">
                  <img
                    src={WINEPRESS_GUIDELINES_META.image}
                    alt={WINEPRESS_GUIDELINES_META.imageAlt}
                  />
                </div>
              </div>
            </motion.div>

            <motion.div className="wp-guidelines-list" style={{ y: guideTextY }}>
              {WINEPRESS_GUIDELINES.map((item) => (
                <p key={item.number} className="wp-guideline-p">
                  <strong>
                    {item.number}. {item.lead}
                  </strong>{' '}
                  {item.detail}
                </p>
              ))}
              <p className="wp-guideline-p">
                <strong>Questions about eligibility or class schedules?</strong> Contact{' '}
                <a href="mailto:winepress@rcnwarri.org" className="wp-inline-link">
                  our Winepress team
                </a>{' '}
                or call{' '}
                <a href="tel:+2348132405258" className="wp-inline-link">
                  +234 8132405258
                </a>{' '}
                to learn more.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BAND 8 — WHITE SHOWCASE: TIME MACHINE GALLERY STACK & TESTIMONIALS */}
      <section className="wp-band wp-band--white" aria-label="Gallery and Testimonials">
        <div className="wp-inner wp-inner--wide">
          {/* GALLERY — Moments of Impact (SmoothUI Time Machine Stack) */}
          <div id="winepress-gallery" style={{ scrollMarginTop: 96 }}>
            <div className="wp-showcase-head">
              <h2 className="wp-h3 wp-h3--display">{WINEPRESS_GALLERY_META.heading}</h2>
              <p className="wp-body">{WINEPRESS_GALLERY_META.subtitle}</p>
              <a
                href={WINEPRESS_GALLERY_META.ctaHref}
                className="wp-course-btn"
                onClick={(e) => handleAnchorScroll(e, WINEPRESS_GALLERY_META.ctaHref)}
              >
                {WINEPRESS_GALLERY_META.ctaLabel}
              </a>
            </div>

            <TimeMachineStack
              items={TIME_MACHINE_GALLERY_ITEMS}
              onSelectActive={(_, idx) => setLightboxIdx(idx)}
            />
          </div>

          <hr className="wp-showcase-divider" />

          {/* TESTIMONIALS — Hear From Our Disciples */}
          <div id="winepress-testimonials" style={{ scrollMarginTop: 96 }}>
            <div className="wp-showcase-head">
              <h2 className="wp-h3 wp-h3--display">{WINEPRESS_TESTIMONIALS_META.heading}</h2>
              <p className="wp-body">{WINEPRESS_TESTIMONIALS_META.subtitle}</p>
            </div>

            <div className="wp-testimonials-grid">
              {WINEPRESS_TESTIMONIALS.map((t) => (
                <article key={t.id} className="wp-testimonial-card">
                  <div
                    className="wp-testimonial-card__stars"
                    aria-label={`${t.rating} out of 5 stars`}
                  >
                    {'★★★★★'}
                  </div>
                  <p className="wp-testimonial-card__quote">&ldquo;{t.quote}&rdquo;</p>
                  <h3 className="wp-testimonial-card__author">{t.name}</h3>
                  {t.origin && <span className="wp-testimonial-card__origin">{t.origin}</span>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE GALLERY LIGHTBOX */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="wp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIdx(null)}
        >
          <div className="wp-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <img src={activePhoto.src} alt={activePhoto.alt} className="wp-lightbox__img" />
            <div className="wp-lightbox__caption">{activePhoto.title}</div>
            <div className="wp-lightbox__controls">
              <button
                type="button"
                className="wp-lightbox__btn"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + TIME_MACHINE_GALLERY_ITEMS.length) %
                      TIME_MACHINE_GALLERY_ITEMS.length
                  )
                }
              >
                ← Prev
              </button>
              <button
                type="button"
                className="wp-lightbox__btn"
                onClick={() => setLightboxIdx(null)}
              >
                Close ×
              </button>
              <button
                type="button"
                className="wp-lightbox__btn"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % TIME_MACHINE_GALLERY_ITEMS.length)
                }
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
