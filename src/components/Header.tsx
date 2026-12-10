import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  MEGA_MENU_GROUPS,
  MEGA_MENU_QUICK_LINKS,
  NavLinkItem,
  SIDEBAR_LOCATION_LINKS,
} from '../data/siteData';
import {
  FacebookIcon,
  HeaderGiveIcon,
  HeaderMenuIcon,
  HeaderMessagesIcon,
  HeaderProgramsIcon,
  HeaderSearchIcon,
  InstagramIcon,
  MarinersLogo,
  PodcastIcon,
  SearchIcon,
  YouTubeIcon,
} from './Icons';
import { FloatingNavItem, FloatingNavbar } from './FloatingNavbar';
import { useCms } from '../context/CmsContext';

interface HeaderProps {
  plainBanner?: boolean;
}

const renderNavLink = (link: NavLinkItem, onSelect?: () => void) =>
  link.external ? (
    <a href={link.to} target="_blank" rel="noopener noreferrer" onClick={onSelect}>
      {link.label}
    </a>
  ) : (
    <Link to={link.to} onClick={onSelect}>
      {link.label}
    </Link>
  );

export const Header: React.FC<HeaderProps> = ({ plainBanner = false }) => {
  const { cms } = useCms();
  const location = useLocation();
  const navigate = useNavigate();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const subpanelRef = useRef<HTMLDivElement | null>(null);

  const dynamicMenuQuickLinks: NavLinkItem[] = [
    ...MEGA_MENU_QUICK_LINKS,
    { label: 'Our Testimonies', to: '/testimonies/' },
    { label: 'Posts & Updates', to: '/posts/' },
    ...cms.pages
      .filter((p) => p.type === 'custom' && p.status === 'published' && p.showInMenu)
      .map((p) => ({ label: p.title, to: `/${p.slug}/` })),
    { label: 'Website Admin', to: '/admin/' },
  ];

  // Close menus on route or hash change
  useEffect(() => {
    setMegaOpen(false);
    setMobileSubmenu(null);
  }, [location.pathname, location.hash]);

  // Reset Page 2 scroll when switching sidebar subpanel
  useEffect(() => {
    if (mobileSubmenu && subpanelRef.current) {
      subpanelRef.current.scrollTop = 0;
    }
  }, [mobileSubmenu]);

  // Body lock for mega menu
  useEffect(() => {
    if (megaOpen) {
      document.body.classList.add('open-mega-nav');
    } else {
      document.body.classList.remove('open-mega-nav');
    }
    return () => document.body.classList.remove('open-mega-nav');
  }, [megaOpen]);

  // Close menu on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaOpen(false);
        setMobileSubmenu(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setMegaOpen(false);
    setMobileSubmenu(null);
    navigate(`/search/?q=${encodeURIComponent(q)}`);
  };

  const closeAllNav = () => {
    setMegaOpen(false);
    setMobileSubmenu(null);
  };

  const activePath = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
  const activeMobileGroup = MEGA_MENU_GROUPS.find((g) => g.title === mobileSubmenu);

  const isProgramsRoute =
    (activePath === '/' &&
      (location.hash === '#upcoming-programs' || location.hash === '#home-prog-section')) ||
    [
      '/events/',
      '/sundays-bible-study/',
      '/wednesday-territorial-warfare/',
      '/150-days-night-prayers/',
      '/10-hours-of-prayers/',
      '/conclave/',
      '/warri-city-crusade/',
      '/campus-invasions/',
    ].includes(activePath);

  const isMessagesRoute = [
    '/messages/',
    '/sermon-series/',
    '/audio-messages/',
    '/video-messages/',
    '/youtube-channel/',
    '/message-archives/',
    '/mixlr/',
  ].includes(activePath);

  const handleProgramsClick = () => {
    closeAllNav();
    if (activePath === '/') {
      window.setTimeout(() => {
        document.getElementById('upcoming-programs')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 40);
    }
  };

  const floatingNavItems: FloatingNavItem[] = [
    {
      id: 'search',
      label: 'Search',
      to: '/search/',
      icon: <HeaderSearchIcon />,
      isActive: activePath === '/search/' && !megaOpen,
      onClick: closeAllNav,
    },
    {
      id: 'give',
      label: 'Give',
      to: '/give/',
      icon: <HeaderGiveIcon />,
      isActive: activePath === '/give/' && !megaOpen,
      onClick: closeAllNav,
    },
    {
      id: 'programs',
      label: 'Programs',
      to: '/#upcoming-programs',
      icon: <HeaderProgramsIcon />,
      isActive: isProgramsRoute && !megaOpen,
      onClick: handleProgramsClick,
    },
    {
      id: 'messages',
      label: 'Messages',
      to: '/messages/',
      icon: <HeaderMessagesIcon />,
      isActive: isMessagesRoute && !megaOpen,
      onClick: closeAllNav,
    },
    {
      id: 'menu',
      label: 'Menu',
      icon: <HeaderMenuIcon />,
      isActive: megaOpen,
      ariaLabel: megaOpen ? 'Close menu' : 'Open menu',
      ariaExpanded: megaOpen,
      onClick: () => {
        if (megaOpen) {
          closeAllNav();
        } else {
          setMegaOpen(true);
        }
      },
    },
  ];

  return (
    <>
      <FloatingNavbar
        items={floatingNavItems}
        megaOpen={megaOpen}
        plainBanner={plainBanner}
        onLogoClick={closeAllNav}
      />

      {/* Backdrop for sidebar drawer */}
      <div
        className={`site-nav-backdrop${megaOpen ? ' is-open' : ''}`}
        onClick={closeAllNav}
        aria-hidden="true"
      />

      {/* Full-Screen Desktop Overlay / Two-Page Slide-out Sidebar Drawer */}
      <nav
        className={`site-nav${megaOpen ? ' is-open' : ''}`}
        aria-label="Full Site Navigation"
        aria-hidden={!megaOpen}
      >
        <div className="site-nav__root">
          <div className="nav-header">
            <Link to="/" className="nav-logo" aria-label="Remnant Christian Network Warri">
              <MarinersLogo variant="light" />
            </Link>
            <button
              type="button"
              className="nav-close"
              aria-label="Close navigation menu"
              onClick={closeAllNav}
            >
              <i />
            </button>
          </div>

          {/* Desktop Multi-Column Mega Menu */}
          <ul className="mega-menu">
            {MEGA_MENU_GROUPS.map((group) => (
              <li key={group.title}>
                {group.to ? (
                  <Link
                    to={group.to}
                    className="mega-heading mega-heading--link"
                    onClick={closeAllNav}
                  >
                    {group.title}
                  </Link>
                ) : (
                  <span className="mega-heading">{group.title}</span>
                )}
                {group.links && group.links.length > 0 && (
                  <ul>
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.label}`}>{renderNavLink(link, closeAllNav)}</li>
                    ))}
                  </ul>
                )}
                {group.subgroups?.map((sub) => (
                  <div key={`${group.title}-${sub.title}`} className="mega-subgroup">
                    {sub.to ? (
                      <Link
                        to={sub.to}
                        className="mega-subgroup-heading mega-subgroup-heading--link"
                        onClick={closeAllNav}
                      >
                        {sub.title}
                      </Link>
                    ) : (
                      <span className="mega-subgroup-heading">{sub.title}</span>
                    )}
                    <ul>
                      {sub.links.map((link) => (
                        <li key={`${group.title}-${sub.title}-${link.label}`}>
                          {renderNavLink(link, closeAllNav)}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </li>
            ))}
          </ul>

          {/* Desktop Right Sidebar */}
          <div className="nav-sidebar">
            <ul className="quick-links">
              {dynamicMenuQuickLinks.map((ql) => (
                <li key={`${ql.to}-${ql.label}`}>{renderNavLink(ql, closeAllNav)}</li>
              ))}
            </ul>

            <Link to="/visit/" className="nav-locations-label nav-locations-label--link" onClick={closeAllNav}>
              Locations &amp; Prayer Hubs
            </Link>
            <ul className="nav-locations">
              {SIDEBAR_LOCATION_LINKS.map((loc) => (
                <li key={loc.to}>{renderNavLink(loc, closeAllNav)}</li>
              ))}
            </ul>
          </div>

          {/* Two-Page Sidebar Nav — Page 1: Root Categories (<768px) */}
          <ul className="mobile-menu" aria-label="Sidebar Navigation Categories">
            {MEGA_MENU_GROUPS.map((group) => (
              <li key={group.title}>
                <button
                  type="button"
                  className="mobile-cat-btn"
                  aria-expanded={mobileSubmenu === group.title}
                  onClick={() => setMobileSubmenu(group.title)}
                >
                  <span>{group.title}</span>
                </button>
              </li>
            ))}
            <li>
              <Link to="/testimonies/" className="mobile-cat-btn" onClick={closeAllNav}>
                <span>Our Testimonies</span>
              </Link>
            </li>
            <li>
              <Link to="/posts/" className="mobile-cat-btn" onClick={closeAllNav}>
                <span>Posts &amp; Updates</span>
              </Link>
            </li>
            <li>
              <Link to="/admin/" className="mobile-cat-btn" onClick={closeAllNav}>
                <span>Website Admin</span>
              </Link>
            </li>
          </ul>

          {/* Footer of Sidebar / Mega Menu: Search + Social */}
          <div className="nav-footer">
            <form className="nav-search" onSubmit={handleSearch} role="search">
              <label htmlFor="mega-search-input" className="sr-only">
                Search RCN Warri
              </label>
              <input
                id="mega-search-input"
                type="search"
                placeholder="Search RCN Warri..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" aria-label="Submit search">
                <SearchIcon />
              </button>
            </form>

            <div className="nav-social">
              <a
                href={cms.settings.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                href={cms.settings.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                href={cms.settings.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
              <a
                href={cms.settings.socialLinks.spotify}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Spotify Audio Messages"
              >
                <PodcastIcon />
              </a>
            </div>
          </div>
        </div>

        {/* Two-Page Sidebar Nav — Page 2: Slide-in Category Subpanel (<768px) */}
        <div
          ref={subpanelRef}
          className={`mobile-subpanel${mobileSubmenu ? ' is-open' : ''}`}
          aria-hidden={!mobileSubmenu}
          aria-label={activeMobileGroup ? `${activeMobileGroup.title} navigation` : 'Submenu'}
        >
          <div className="mobile-subpanel__bar">
            <button
              type="button"
              className="mobile-subpanel__back"
              onClick={() => setMobileSubmenu(null)}
            >
              Back to Menu
            </button>
            <button
              type="button"
              className="mobile-subpanel__close"
              aria-label="Close navigation menu"
              onClick={closeAllNav}
            >
              <i />
            </button>
          </div>

          {activeMobileGroup && (
            <div className="mobile-subpanel__body">
              <h2 className="mobile-subpanel__title">
                {activeMobileGroup.to ? (
                  <Link to={activeMobileGroup.to} onClick={closeAllNav}>
                    {activeMobileGroup.title}
                  </Link>
                ) : (
                  activeMobileGroup.title
                )}
              </h2>

              {activeMobileGroup.links && activeMobileGroup.links.length > 0 && (
                <ul className="mobile-subpanel__list">
                  {activeMobileGroup.links.map((link) => (
                    <li key={`${activeMobileGroup.title}-${link.label}`}>
                      {renderNavLink(link, closeAllNav)}
                    </li>
                  ))}
                </ul>
              )}

              {activeMobileGroup.subgroups?.map((sub) => (
                <div key={`${activeMobileGroup.title}-${sub.title}`} className="mobile-subpanel__subgroup">
                  <div className="mobile-subpanel__group-title">
                    {sub.to ? (
                      <Link to={sub.to} onClick={closeAllNav}>
                        {sub.title}
                      </Link>
                    ) : (
                      sub.title
                    )}
                  </div>
                  <ul className="mobile-subpanel__list mobile-subpanel__list--nested">
                    {sub.links.map((link) => (
                      <li key={`${activeMobileGroup.title}-${sub.title}-${link.label}`}>
                        {renderNavLink(link, closeAllNav)}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
};
