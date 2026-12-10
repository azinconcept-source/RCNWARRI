import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import { MarinersLogo } from './Icons';
import { AnnouncementBar } from './AnnouncementBar';

export interface FloatingNavItem {
  id: string;
  label: string;
  to?: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick?: () => void;
  ariaLabel?: string;
  ariaExpanded?: boolean;
}

interface FloatingNavbarProps {
  items: FloatingNavItem[];
  megaOpen: boolean;
  plainBanner?: boolean;
  onLogoClick?: () => void;
}

const SunIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="12"
    height="12"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
);

const MoonIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="12"
    height="12"
    aria-hidden="true"
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  items,
  megaOpen,
  plainBanner = false,
  onLogoClick,
}) => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('rcn-theme') === 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = isDarkMode ? 'dark' : 'light';
    try {
      window.localStorage.setItem('rcn-theme', isDarkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDarkMode]);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 40);
  });

  const activeItemId = hoveredId ?? items.find((item) => item.isActive)?.id ?? null;
  const isLightHeader = plainBanner && !isScrolled && !isDarkMode;

  return (
    <>
      {/* Previous Full-Width Long Header Banner + Desktop Centered Floating Nav Pill + Right Glassmorphism Switch */}
      <header
        id="masthead"
        role="banner"
        className={`site-header${plainBanner ? ' is-plain' : ''}${isScrolled ? ' dark-header is-scrolled' : ''}${megaOpen ? ' is-mega-open' : ''}`}
      >
        <AnnouncementBar />
        <div className="site-header__container">
          <div className="site-branding">
            <Link
              to="/"
              aria-label="Remnant Christian Network Warri"
              rel="home"
              className="logo"
              onClick={onLogoClick}
            >
              <MarinersLogo variant={isLightHeader ? 'dark' : 'light'} />
            </Link>
          </div>

          {/* Desktop SmoothUI Floating Pill Navbar (centered inside header) */}
          <motion.nav
            aria-label="Primary Navigation"
            initial={shouldReduceMotion ? false : { y: -14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className={`floating-navbar floating-navbar--desktop${isScrolled ? ' is-scrolled' : ''}${megaOpen ? ' is-hidden' : ''}`}
            onMouseLeave={() => setHoveredId(null)}
          >
            <ul className="floating-navbar__list">
              {items.map((item) => {
                const showPill = activeItemId === item.id;
                const content = (
                  <>
                    {showPill && (
                      <motion.span
                        layoutId="smoothui-floating-nav-pill-desktop"
                        className="floating-navbar__active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 420, damping: 32 }
                        }
                      />
                    )}
                    <span className="floating-navbar__icon">{item.icon}</span>
                    <span className="floating-navbar__label">{item.label}</span>
                  </>
                );

                return (
                  <li key={item.id} className="floating-navbar__item">
                    {item.to ? (
                      <motion.div whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}>
                        <Link
                          to={item.to}
                          className={`floating-navbar__action${item.isActive ? ' is-active' : ''}`}
                          onMouseEnter={() => setHoveredId(item.id)}
                          onClick={item.onClick}
                        >
                          {content}
                        </Link>
                      </motion.div>
                    ) : (
                      <motion.button
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        className={`floating-navbar__action floating-navbar__action--menu${item.isActive ? ' is-active' : ''}`}
                        aria-label={item.ariaLabel ?? item.label}
                        aria-expanded={item.ariaExpanded}
                        onMouseEnter={() => setHoveredId(item.id)}
                        onClick={item.onClick}
                      >
                        {content}
                      </motion.button>
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.nav>

          {/* Right Glassmorphism Switch Toggle */}
          <div className="header-glass-toggle-wrap">
            <button
              type="button"
              role="switch"
              aria-checked={isDarkMode}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDarkMode ? 'Light mode' : 'Dark mode'}
              className={`glass-switch${isDarkMode ? ' is-on' : ''}${isLightHeader ? ' is-light-surface' : ''}`}
              onClick={() => setIsDarkMode((prev) => !prev)}
            >
              <span className="glass-switch__icons" aria-hidden="true">
                <span className={`glass-switch__icon${!isDarkMode ? ' is-active' : ''}`}>
                  <SunIcon />
                </span>
                <span className={`glass-switch__icon${isDarkMode ? ' is-active' : ''}`}>
                  <MoonIcon />
                </span>
              </span>
              <motion.span
                layout
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 520, damping: 32 }
                }
                className="glass-switch__thumb"
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile SmoothUI Floating Pill Dock (fixed at bottom of screen on <768px, unchanged) */}
      <div
        className={`floating-navbar-shell floating-navbar-shell--mobile${megaOpen ? ' is-hidden' : ''}`}
      >
        <motion.nav
          aria-label="Mobile Floating Navigation"
          initial={shouldReduceMotion ? false : { y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 340, damping: 28 }}
          className="floating-navbar floating-navbar--mobile"
        >
          <ul className="floating-navbar__list floating-navbar__list--mobile">
            {items.map((item) => {
              const content = (
                <>
                  {item.isActive && (
                    <motion.span
                      layoutId="smoothui-floating-nav-pill-mobile"
                      className="floating-navbar__active-pill floating-navbar__active-pill--mobile"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                  <span className="floating-navbar__icon floating-navbar__icon--mobile">
                    {item.icon}
                  </span>
                  <span className="floating-navbar__label floating-navbar__label--mobile">
                    {item.label}
                  </span>
                </>
              );

              return (
                <li key={item.id} className="floating-navbar__item floating-navbar__item--mobile">
                  {item.to ? (
                    <motion.div
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                      className="floating-navbar__tap-wrap"
                    >
                      <Link
                        to={item.to}
                        className={`floating-navbar__action floating-navbar__action--mobile${item.isActive ? ' is-active' : ''}`}
                        onClick={item.onClick}
                      >
                        {content}
                      </Link>
                    </motion.div>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.92 }}
                      className={`floating-navbar__action floating-navbar__action--mobile${item.isActive ? ' is-active' : ''}`}
                      aria-label={item.ariaLabel ?? item.label}
                      aria-expanded={item.ariaExpanded}
                      onClick={item.onClick}
                    >
                      {content}
                    </motion.button>
                  )}
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </div>
    </>
  );
};
