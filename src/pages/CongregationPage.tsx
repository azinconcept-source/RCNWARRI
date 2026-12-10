import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { CONGREGATIONS, EVENTS_LIST } from '../data/siteData';
import { ClockIcon, MapPinIcon } from '../components/Icons';

interface CongregationPageProps {
  slug: string;
}

export const CongregationPage: React.FC<CongregationPageProps> = ({ slug }) => {
  const locIdx = CONGREGATIONS.findIndex((c) => c.slug === slug);
  const loc = CONGREGATIONS[locIdx >= 0 ? locIdx : 2]; // default Irvine
  const prevLoc = CONGREGATIONS[(locIdx - 1 + CONGREGATIONS.length) % CONGREGATIONS.length];
  const nextLoc = CONGREGATIONS[(locIdx + 1) % CONGREGATIONS.length];

  const heroSlides = [
    {
      title: loc.slug === 'irvine' ? 'Tree Lighting' : `Welcome to Mariners ${loc.name}`,
      desc:
        loc.slug === 'irvine'
          ? 'On Sat, Dec 6, come to the 5:30p service then head out to the patio afterward to kick off the holiday season with festive fun for your whole family!'
          : `Join our ${loc.name} church family this weekend for inspiring worship, practical biblical teaching, and safe, engaging kids and youth environments.`,
      cta: 'Learn More',
      to: '/events/',
      image: loc.heroImage,
    },
    {
      title: 'Christmas at Mariners',
      desc: 'Celebrate Dec 19–20 and Dec 22–24 with candlelight services, worship, and joyful kids programming across Southern California.',
      cta: 'Plan Your Visit',
      to: '/visit/',
      image: ASSETS.home.shockingChristmasBanner,
    },
    {
      title: 'Rooted Begins Jan 10',
      desc: 'Connect with God, the church, and your purpose in a 10-week small group right here in your congregation.',
      cta: 'Join a Group',
      to: '/join-a-group/',
      image: ASSETS.home.weekendRooted,
    },
  ];

  const [slideIdx, setSlideIdx] = useState(0);
  const activeSlide = heroSlides[slideIdx];
  const campusEvents = EVENTS_LIST.filter(
    (e) => e.location.toLowerCase() === loc.name.toLowerCase()
  );
  const displayEvents = campusEvents.length >= 3 ? campusEvents.slice(0, 6) : EVENTS_LIST.slice(0, 6);

  return (
    <>
      {/* Top Dark Header Spacer + Secondary Sticky Campus Sub-Navigation */}
      <div style={{ background: '#111', height: 86 }} aria-hidden="true" />
      <nav className="campus-subnav" aria-label={`${loc.name} sub-navigation`}>
        <ul className="campus-subnav__list">
          <li>
            <a href="#service-times" className="is-active">
              {loc.shortName || loc.name}
            </a>
          </li>
          <li>
            <Link to="/visit/">Plan a Visit</Link>
          </li>
          <li>
            <Link to="/join-a-group/">Ministries</Link>
          </li>
          <li>
            <a href="#campus-events">Events</a>
          </li>
          <li>
            <a href="https://shop.marinerschurch.org/" target="_blank" rel="noopener noreferrer">
              Bookstore
            </a>
          </li>
          <li>
            <Link to="/thursday-nights/">Thursday Nights</Link>
          </li>
          <li>
            <a href="#christmas-services">Christmas Services</a>
          </li>
        </ul>
      </nav>

      {/* Hero Carousel */}
      <section className="campus-hero" style={{ paddingTop: 84 }}>
        <img src={activeSlide.image} alt={activeSlide.title} className="campus-hero__img" />
        <div className="campus-hero__content">
          <div className="campus-hero__blurb">
            <h6 style={{ color: '#7bc7cf', marginBottom: 12 }}>Mariners Church • {loc.name}</h6>
            <h1>{activeSlide.title}</h1>
            <p>{activeSlide.desc}</p>
            <Link to={activeSlide.to} className="mc-button mc-button--teal">
              {activeSlide.cta}
            </Link>
            <div style={{ display: 'flex', gap: 10, marginTop: 32 }}>
              {heroSlides.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  aria-label={`Slide ${i + 1}`}
                  onClick={() => setSlideIdx(i)}
                  style={{
                    width: i === slideIdx ? 28 : 12,
                    height: 4,
                    border: 'none',
                    borderRadius: 2,
                    background: i === slideIdx ? '#e46c63' : 'rgba(255,255,255,0.45)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Times */}
      <section id="service-times" className="mc-section">
        <div className="split-grid">
          <div>
            <h6>Service Times &amp; Location</h6>
            <h2 style={{ marginTop: 12 }}>Join Us This Weekend</h2>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 16 }}>
              <span style={{ color: '#39a1b1', marginTop: 4 }}>
                <MapPinIcon />
              </span>
              <div>
                <strong>{loc.addressLine1}</strong>
                <div>{loc.addressLine2}</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 24 }}>
              <span style={{ color: '#39a1b1', marginTop: 4 }}>
                <ClockIcon />
              </span>
              <div>
                {loc.serviceTimes.map((t, i) => (
                  <div key={i}>{t}</div>
                ))}
              </div>
            </div>
            {loc.translations && (
              <p style={{ fontSize: '0.9375rem', color: '#555', marginBottom: 12 }}>
                <strong>Live Service Translations:</strong> {loc.translations}{' '}
                <Link to="/live-translations/">Click here</Link> for details.
              </p>
            )}
            {loc.asl && (
              <p style={{ fontSize: '0.9375rem', color: '#555', marginBottom: 12 }}>
                <strong>ASL Interpretation:</strong> {loc.asl}
              </p>
            )}
            {loc.chapel && (
              <p style={{ fontSize: '0.9375rem', color: '#555', marginBottom: 24 }}>
                <strong>Chapel Service:</strong> {loc.chapel}
              </p>
            )}
            <Link to="/contact-us/" className="mc-button">
              Plan a Visit
            </Link>
          </div>

          <div
            id="christmas-services"
            style={{
              background: '#1a374f',
              color: '#fff',
              padding: '44px 36px',
              borderRadius: 10,
            }}
          >
            <h6 style={{ color: '#7bc7cf', marginBottom: 12 }}>Christmas at Mariners</h6>
            <h3 style={{ color: '#fff', marginBottom: 16 }}>Dec 19–20 &amp; Dec 22–24</h3>
            <p style={{ color: 'hsla(0,0%,100%,0.85)', marginBottom: 18 }}>
              Experience candlelight worship, an inspiring Christmas message, and festive fun for
              the whole family! Kids programming is available for infants through 5th grade at
              select services.
            </p>
            <p style={{ color: 'hsla(0,0%,100%,0.85)', marginBottom: 26 }}>
              <strong>Winter Wonderland Patio:</strong> Join us Dec 19–20 after the 5:30p service
              for snow, hot cocoa, and family photo booths.
            </p>
            <Link to="/series/shocking-christmas/" className="mc-button mc-button--teal">
              Shocking Christmas Series
            </Link>
          </div>
        </div>
      </section>

      {/* Meet Our Pastors */}
      <section className="mc-section mc-section--ice">
        <div className="mc-container" style={{ display: 'flex', flexDirection: 'column', gap: 56 }}>
          <div className="pastor-bio-block">
            <div className="pastor-bio-block__media">
              <img src={ASSETS.home.ig1} alt="Senior Pastor Eric Geiger" />
            </div>
            <div className="pastor-bio-block__content">
              <h6>Meet Our Senior Pastor</h6>
              <h3 style={{ marginTop: 10 }}>Eric Geiger</h3>
              <p style={{ marginBottom: 0 }}>
                Eric serves as Senior Pastor of Mariners Church across all Southern California
                congregations. He is passionate about teaching God’s Word clearly and inspiring
                people to follow Jesus and fearlessly change the world.
              </p>
            </div>
          </div>

          {loc.leadPastor && (
            <div className="pastor-bio-block">
              <div className="pastor-bio-block__media">
                <img src={ASSETS.home.storyMark} alt={loc.leadPastor.name} />
              </div>
              <div className="pastor-bio-block__content">
                <h6>Meet Our Lead Pastor</h6>
                <h3 style={{ marginTop: 10 }}>{loc.leadPastor.name}</h3>
                <p style={{ marginBottom: 0 }}>{loc.leadPastor.bio}</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Get Involved 3 Action Cards */}
      <section className="mc-section">
        <div className="mc-container">
          <h2 style={{ textAlign: 'center', marginBottom: 42 }}>Get Involved:</h2>
          <div className="series-grid">
            <div className="way-card" style={{ textAlign: 'left', padding: 34 }}>
              <h6>Change the World</h6>
              <h3 style={{ fontSize: '2rem', margin: '12px 0' }}>Serve In Outreach</h3>
              <p style={{ marginBottom: 24 }}>
                Bring hope to our cities through Lighthouse Centers, food pantries, and local serves.
              </p>
              <Link to="/local-outreach/" className="mc-link-arrow">
                Learn More <span className="mc-link-arrow__caret" />
              </Link>
            </div>
            <div className="way-card" style={{ textAlign: 'left', padding: 34 }}>
              <h6>Grow Together</h6>
              <h3 style={{ fontSize: '2rem', margin: '12px 0' }}>Join A Group</h3>
              <p style={{ marginBottom: 24 }}>
                Step into Rooted or a neighborhood Life Group and build lasting friendships.
              </p>
              <Link to="/join-a-group/" className="mc-link-arrow">
                Explore Groups <span className="mc-link-arrow__caret" />
              </Link>
            </div>
            <div className="way-card" style={{ textAlign: 'left', padding: 34 }}>
              <h6>Serve One Another</h6>
              <h3 style={{ fontSize: '2rem', margin: '12px 0' }}>Sign Up To Volunteer</h3>
              <p style={{ marginBottom: 24 }}>
                Use your unique gifts to welcome guests, invest in kids, or serve on production teams.
              </p>
              <Link to="/volunteer-at-mariners/" className="mc-link-arrow">
                Volunteer Now <span className="mc-link-arrow__caret" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="campus-events" className="mc-section mc-section--ice">
        <div className="mc-container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 36,
              gap: 16,
            }}
          >
            <h2 style={{ marginBottom: 0 }}>Upcoming Events</h2>
            <Link to="/events/" className="mc-link-arrow">
              View All Events <span className="mc-link-arrow__caret" />
            </Link>
          </div>

          <div className="events-grid">
            {displayEvents.map((ev) => (
              <Link
                key={ev.id}
                to="/events/"
                className="event-card"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div className="event-card__media">
                  <img src={ev.image} alt={ev.title} loading="lazy" />
                </div>
                <div className="event-card__body">
                  <div className="event-card__cat">{ev.category}</div>
                  <h3>{ev.title}</h3>
                  <p className="event-card__schedule">{ev.schedule}</p>
                </div>
              </Link>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: 52,
              paddingTop: 28,
              borderTop: '1px solid rgba(0,0,0,0.1)',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <Link to={`/${prevLoc.slug}/`} style={{ fontWeight: 600 }}>
              ← Previous: {prevLoc.name}
            </Link>
            <Link to={`/${nextLoc.slug}/`} style={{ fontWeight: 600 }}>
              Next: {nextLoc.name} →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
