import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { getGoogleMapsSearchUrl, RCN_VISIT_LOCATIONS } from '../data/siteData';
import { useCms } from '../context/CmsContext';
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  MarinersLogo,
  PodcastIcon,
  YouTubeIcon,
} from './Icons';

const FooterPhoneIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="14"
    height="14"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const Footer: React.FC = () => {
  const { cms } = useCms();
  const mainLocation = RCN_VISIT_LOCATIONS.find((loc) => loc.kind === 'main');
  const prayerHubs = RCN_VISIT_LOCATIONS.filter((loc) => loc.kind === 'prayer-hub');

  const renderLocationCard = (
    loc: (typeof RCN_VISIT_LOCATIONS)[number],
    variant: 'main' | 'hub'
  ) => (
    <div key={loc.id} className={`footer-loc-card footer-loc-card--${variant}`}>
      <h3>
        <Link to={`/visit/#${loc.id}`}>{loc.name}</Link>
      </h3>

      <div className="footer-loc-card__row">
        <span className="footer-loc-card__icon">
          <MapPinIcon />
        </span>
        <address>
          <a
            href={getGoogleMapsSearchUrl(loc.mapQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-loc-card__map-link"
            title={`Open ${loc.name} in Google Maps`}
          >
            {loc.location}
          </a>
        </address>
      </div>

      <div className="footer-loc-card__row footer-loc-card__row--times">
        <span className="footer-loc-card__icon">
          <ClockIcon />
        </span>
        <div>
          {loc.schedule.split('  •  ').map((line, idx) => (
            <div key={idx}>{line}</div>
          ))}
        </div>
      </div>

      {loc.contacts.length > 0 && (
        <div className="footer-loc-card__row footer-loc-card__row--contact">
          <span className="footer-loc-card__icon">
            <FooterPhoneIcon />
          </span>
          <div>
            {loc.contacts.map((phone, idx) => (
              <React.Fragment key={phone}>
                <a href={`tel:${phone}`} className="footer-loc-card__phone">
                  {phone}
                </a>
                {idx < loc.contacts.length - 1 && ', '}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <footer id="colophon" className="site-footer" role="contentinfo">
      <div className="site-footer__container">
        {/* Left Teal Sidebar — The Weekly */}
        <div className="footer-newsletter">
          <div className="footer-newsletter__wrapper">
            <img
              src={ASSETS.shared.theWeeklyLogo}
              alt="The Weekly"
              className="footer-newsletter__logo"
            />
            <p className="footer-newsletter__text">
              {cms.settings.footerNewsletterText}
            </p>
            <Link to={cms.settings.footerNewsletterCtaTo || '/the-weekly/'} className="mc-button mc-button--white">
              {cms.settings.footerNewsletterCtaLabel || 'Receive The Weekly'}
            </Link>
          </div>
        </div>

        {/* Right Dark Charcoal Column */}
        <div className="footer-content">
          <div className="footer-content__wrapper">
            <Link to="/" className="footer-content__logo" aria-label="Remnant Christian Network Warri">
              <MarinersLogo variant="light" />
            </Link>

            <div className="footer-content__locations">
              {mainLocation && (
                <div className="footer-locations__main">
                  {renderLocationCard(mainLocation, 'main')}
                </div>
              )}

              <div className="footer-locations__hubs" aria-label="Prayer Hubs">
                {prayerHubs.map((loc) => renderLocationCard(loc, 'hub'))}
              </div>
            </div>

            <div className="footer-content__bottom-row">
              <div className="footer-social">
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

              <div className="footer-app">
                <h3>Listen &amp; Watch RCN Warri</h3>
                <div className="footer-app__badges">
                  <Link
                    to="/audio-messages/"
                    className="mc-button mc-button--white"
                    style={{ padding: '10px 18px', fontSize: '0.78rem' }}
                  >
                    Audio Messages
                  </Link>
                  <Link
                    to="/video-messages/"
                    className="mc-button mc-button--white"
                    style={{ padding: '10px 18px', fontSize: '0.78rem' }}
                  >
                    Video Messages
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="footer-legal">
            <div>{cms.settings.footerCopyright}</div>
            <ul>
              <li>
                <Link to="/contact-us/">Contact Us</Link>
              </li>
              <li>
                <Link to="/about-rcn-warri/">About Us</Link>
              </li>
              <li>
                <Link to="/testimonies/">Testimonies</Link>
              </li>
              <li>
                <Link to="/posts/">Posts</Link>
              </li>
              <li>
                <Link to="/privacy-policy/">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/admin/">Website Admin</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};
