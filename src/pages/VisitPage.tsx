import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import {
  getGoogleMapsDirectionsUrl,
  RCN_VISIT_LOCATIONS,
  VisitLocation,
} from '../data/siteData';
import { ClockIcon, MapPinIcon } from '../components/Icons';
import { ScrollReveal } from '../components/ScrollReveal';
import { ViewOnMap } from '../components/ViewOnMap';

const PhoneMiniIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="15"
    height="15"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const ExternalArrowIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="15"
    height="15"
    aria-hidden="true"
  >
    <path d="M7 17L17 7" />
    <path d="M8 7h9v9" />
  </svg>
);

const DirectionsIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="16"
    height="16"
    aria-hidden="true"
  >
    <polygon points="3 11 22 2 13 21 11 13 3 11" />
  </svg>
);

interface MapPromptModalProps {
  location: VisitLocation | null;
  onClose: () => void;
}

const MapPromptModal: React.FC<MapPromptModalProps> = ({ location, onClose }) => {
  useEffect(() => {
    if (!location) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [location, onClose]);

  if (!location) return null;

  const directionsUrl = getGoogleMapsDirectionsUrl(location.mapQuery);

  return (
    <div
      className="mc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="map-prompt-title"
      onClick={onClose}
    >
      <div className="map-prompt-modal" onClick={(e) => e.stopPropagation()}>
        <div className="map-prompt-modal__header">
          <div>
            <span className="map-prompt-modal__eyebrow">
              <MapPinIcon />
              <span>Open in Google Maps?</span>
            </span>
            <h3 id="map-prompt-title" className="map-prompt-modal__title">
              {location.name}
            </h3>
            <span className="map-prompt-modal__cat">{location.categoryLabel}</span>
          </div>
          <button
            type="button"
            className="map-prompt-modal__close"
            aria-label="Close Google Maps prompt"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="map-prompt-modal__preview">
          <img src={location.image} alt={location.name} />
        </div>

        <div className="map-prompt-modal__body">
          <div className="map-prompt-modal__map-control">
            <ViewOnMap
              key={location.id}
              locationName={location.name}
              address={location.mapQuery}
              mapImageUrl={location.image}
            />
          </div>

          <div className="map-prompt-modal__info">
            <div className="map-prompt-modal__row">
              <span className="map-prompt-modal__icon">
                <MapPinIcon />
              </span>
              <div>
                <strong>Location</strong>
                <p>{location.location}</p>
              </div>
            </div>

            <div className="map-prompt-modal__row">
              <span className="map-prompt-modal__icon">
                <ClockIcon />
              </span>
              <div>
                <strong>Meeting Time</strong>
                <p>{location.schedule}</p>
              </div>
            </div>

            {location.contacts.length > 0 && (
              <div className="map-prompt-modal__row">
                <span className="map-prompt-modal__icon">
                  <PhoneMiniIcon />
                </span>
                <div>
                  <strong>Contact</strong>
                  <p className="map-prompt-modal__phones">
                    {location.contacts.map((phone, idx) => (
                      <React.Fragment key={phone}>
                        <a href={`tel:${phone}`}>{phone}</a>
                        {idx < location.contacts.length - 1 && ', '}
                      </React.Fragment>
                    ))}
                  </p>
                </div>
              </div>
            )}
          </div>

          <p className="map-prompt-modal__prompt-note">
            Tap <strong>View on Map</strong> above to explore <strong>{location.name}</strong> on
            the interactive map, or get turn-by-turn directions below.
          </p>

          <div className="map-prompt-modal__actions">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mc-button mc-button--teal map-prompt-modal__btn"
            >
              <DirectionsIcon />
              <span>Get Directions</span>
            </a>
            <button
              type="button"
              className="map-prompt-modal__cancel"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const VisitPage: React.FC = () => {
  const { hash } = useLocation();
  const [selectedMapLocation, setSelectedMapLocation] = useState<VisitLocation | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  // Join a Prayer Hub form state
  const [joinName, setJoinName] = useState('');
  const [joinPhone, setJoinPhone] = useState('');
  const [joinHub, setJoinHub] = useState('Sapele Prayer Hub');
  const [joinNote, setJoinNote] = useState('');
  const [joinSubmitted, setJoinSubmitted] = useState(false);

  const refinery = RCN_VISIT_LOCATIONS.find((loc) => loc.kind === 'main')!;
  const prayerHubs = RCN_VISIT_LOCATIONS.filter((loc) => loc.kind === 'prayer-hub');

  // Scroll smoothly to hash target when coming from Header / Sidebar / Deep links
  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace(/^#/, '');
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (RCN_VISIT_LOCATIONS.some((loc) => loc.id === targetId)) {
          setHighlightedId(targetId);
        }
      }
    });

    const timer = window.setTimeout(() => setHighlightedId(null), 2600);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [hash]);

  const handleCardKeyDown = (e: React.KeyboardEvent, loc: VisitLocation) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedMapLocation(loc);
    }
  };

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinName.trim() || !joinPhone.trim()) return;
    setJoinSubmitted(true);
  };

  return (
    <>
      <MapPromptModal
        location={selectedMapLocation}
        onClose={() => setSelectedMapLocation(null)}
      />

      {/* Page Hero Banner */}
      <section className="page-banner visit-banner">
        <img
          src={ASSETS.home.heroBg2}
          alt=""
          className="page-banner__bg"
          aria-hidden="true"
        />
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Locate Us &amp; Visit
        </div>
        <div className="page-banner__container">
          <h1>Locate Us &amp; Plan a Visit</h1>
          <p className="page-banner__subtitle">
            Worship with us at <strong>The Refinery</strong> in Warri or connect with any of our{' '}
            <strong>Prayer Hubs</strong> across Delta State. Click any image card or location
            details below to open Google Maps.
          </p>

          <nav className="visit-jump-pills" aria-label="Jump to location">
            <a href="#the-refinery" className="contact-pill">
              The Refinery
            </a>
            <a href="#about-prayer-hubs" className="contact-pill">
              About Prayer Hubs
            </a>
            {prayerHubs.map((hub) => (
              <a key={hub.id} href={`#${hub.id}`} className="contact-pill">
                {hub.shortLabel}
              </a>
            ))}
            <a href="#join-prayer-hub" className="contact-pill">
              Join a Prayer Hub
            </a>
          </nav>
        </div>
      </section>

      {/* Section 1: The Refinery (Main Center) */}
      <section id="the-refinery" className="mc-section visit-section">
        <div className="mc-container">
          <div className="visit-section-head">
            <span className="visit-section-kicker">Main Center</span>
            <h2>The Refinery</h2>
          </div>

          <ScrollReveal>
            <article
              role="button"
              tabIndex={0}
              aria-label={`Open ${refinery.name} in Google Maps`}
              className={`visit-location-card visit-location-card--featured${
                highlightedId === refinery.id ? ' is-highlighted' : ''
              }`}
              onClick={() => setSelectedMapLocation(refinery)}
              onKeyDown={(e) => handleCardKeyDown(e, refinery)}
            >
              <div className="visit-location-card__media">
                <img src={refinery.image} alt={refinery.name} />
                <span className="visit-location-card__pill visit-location-card__pill--main">
                  Main Center
                </span>
                <span className="visit-location-card__map-badge">
                  <MapPinIcon />
                  <span>Map</span>
                </span>
              </div>

              <div className="visit-location-card__body">
                <h3 className="visit-location-card__name">{refinery.name}</h3>

                <div className="visit-location-card__details">
                  <div className="visit-detail-row">
                    <span className="visit-detail-row__icon">
                      <MapPinIcon />
                    </span>
                    <span>{refinery.shortLocation || refinery.location}</span>
                  </div>
                  <div className="visit-detail-row">
                    <span className="visit-detail-row__icon">
                      <ClockIcon />
                    </span>
                    <span>{refinery.schedule}</span>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Prayer Hubs (4 Compact Hub Cards) */}
      <section id="prayer-hubs" className="mc-section mc-section--ice visit-section">
        <div className="mc-container">
          <div id="about-prayer-hubs" className="visit-section-head visit-anchor-block">
            <span className="visit-section-kicker">Delta State</span>
            <h2>Prayer Hubs</h2>
            <p className="visit-intro">
              Tap any card for directions and Google Maps.
            </p>
          </div>

          <div className="visit-hubs-grid">
            {prayerHubs.map((hub) => (
              <ScrollReveal key={hub.id}>
                <article
                  id={hub.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Open ${hub.name} in Google Maps`}
                  className={`visit-location-card visit-anchor-block${
                    highlightedId === hub.id ? ' is-highlighted' : ''
                  }`}
                  onClick={() => setSelectedMapLocation(hub)}
                  onKeyDown={(e) => handleCardKeyDown(e, hub)}
                >
                  <div className="visit-location-card__media">
                    <img src={hub.image} alt={hub.name} loading="lazy" />
                    <span className="visit-location-card__time-badge">{hub.badge}</span>
                    <span className="visit-location-card__map-badge">
                      <MapPinIcon />
                      <span>Map</span>
                    </span>
                  </div>

                  <div className="visit-location-card__body">
                    <h3 className="visit-location-card__name">{hub.name}</h3>

                    <div className="visit-location-card__details">
                      <div className="visit-detail-row">
                        <span className="visit-detail-row__icon">
                          <MapPinIcon />
                        </span>
                        <span className="visit-detail-row__clamp">
                          {hub.shortLocation || hub.location}
                        </span>
                      </div>

                      {hub.contacts.length > 0 && (
                        <div className="visit-detail-row">
                          <span className="visit-detail-row__icon">
                            <PhoneMiniIcon />
                          </span>
                          <span>
                            {hub.contacts.map((phone, idx) => (
                              <React.Fragment key={phone}>
                                <a
                                  href={`tel:${phone}`}
                                  className="visit-phone-link"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {phone}
                                </a>
                                {idx < hub.contacts.length - 1 && ', '}
                              </React.Fragment>
                            ))}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Join a Prayer Hub */}
      <section id="join-prayer-hub" className="mc-section visit-section">
        <div className="mc-container">
          <div className="visit-join-card">
            <div className="visit-join-card__copy">
              <span className="visit-section-kicker">Connect &amp; Pray With Us</span>
              <h2>Join a Prayer Hub</h2>
              <p>
                Ready to fellowship and intercede at a Prayer Hub near you, or planning your first
                visit to The Refinery? Let us know which location you are visiting and our
                coordinators will welcome you.
              </p>
              <div className="visit-join-card__alt">
                <span>Want to pioneer a new Prayer Hub in your community?</span>
                <Link to="/establish-a-prayer-hub/" className="mc-link-arrow">
                  Establish a Prayer Hub <span className="mc-link-arrow__caret" />
                </Link>
              </div>
            </div>

            <div className="visit-join-card__form-wrap">
              {joinSubmitted ? (
                <div className="visit-join-success" role="status">
                  <h3>We Can’t Wait to Welcome You!</h3>
                  <p>
                    Thank you, <strong>{joinName}</strong>. Your interest in{' '}
                    <strong>{joinHub}</strong> has been noted — feel free to click its card above
                    anytime for Google Maps directions.
                  </p>
                  <button
                    type="button"
                    className="mc-button mc-button--teal"
                    onClick={() => {
                      setJoinSubmitted(false);
                      setJoinName('');
                      setJoinPhone('');
                      setJoinNote('');
                    }}
                  >
                    Register Another Visit
                  </button>
                </div>
              ) : (
                <form className="visit-join-form" onSubmit={handleJoinSubmit}>
                  <div className="visit-join-form__row">
                    <label>
                      <span>Full Name</span>
                      <input
                        type="text"
                        className="mc-input"
                        placeholder="Your full name"
                        value={joinName}
                        onChange={(e) => setJoinName(e.target.value)}
                        required
                      />
                    </label>
                    <label>
                      <span>Phone Number</span>
                      <input
                        type="tel"
                        className="mc-input"
                        placeholder="e.g. 0806 000 0000"
                        value={joinPhone}
                        onChange={(e) => setJoinPhone(e.target.value)}
                        required
                      />
                    </label>
                  </div>

                  <label>
                    <span>Select Location / Prayer Hub</span>
                    <select
                      className="mc-select"
                      value={joinHub}
                      onChange={(e) => setJoinHub(e.target.value)}
                    >
                      {RCN_VISIT_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name} ({loc.badge})
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span>Message or Prayer Point (Optional)</span>
                    <textarea
                      className="mc-textarea"
                      placeholder="Any questions or prayer requests ahead of your visit?"
                      value={joinNote}
                      onChange={(e) => setJoinNote(e.target.value)}
                    />
                  </label>

                  <button type="submit" className="mc-button mc-button--teal">
                    Join Prayer Hub / Plan Visit
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
