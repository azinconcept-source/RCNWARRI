import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { useCms } from '../context/CmsContext';

export interface MinistryConfig {
  kicker: string;
  title: string;
  subtitle: string;
  body: string[];
  heroImage: string;
  plain?: boolean;
  ctaLabel?: string;
  ctaTo?: string;
  showConnectForm?: boolean;
}

export const MINISTRY_PAGES: Record<string, MinistryConfig> = {
  rooted: {
    kicker: 'Grow Together • 10-Week Experience',
    title: 'Rooted',
    subtitle: 'Begins the week of Jan 10 across all Mariners Church congregations.',
    body: [
      'Rooted is a 10-week small group experience designed to connect you to God, the church, and your purpose. Alongside 10–12 others, you will explore the Bible, engage in prayer and serving experiences, share stories, and celebrate what God does in your life.',
      'Whether you are brand new to faith or have followed Jesus for years, Rooted is the best way to find lasting community at Mariners.',
    ],
    heroImage: ASSETS.home.weekendRooted,
    ctaLabel: 'Explore All Groups',
    ctaTo: '/join-a-group/',
    showConnectForm: true,
  },
  'im-new': {
    kicker: 'Welcome Home',
    title: 'I’m New / Welcome to Mariners',
    subtitle: 'We are so glad you are here—let us help you feel right at home.',
    body: [
      'Visiting a church for the first time can feel intimidating, so we want to make your first weekend effortless. Expect friendly faces on the patio, engaging worship, practical teaching from Scripture, and safe, fun Kids & Youth programming.',
    ],
    heroImage: ASSETS.home.heroSlide1,
    ctaLabel: 'Find a Congregation',
    ctaTo: '/visit/',
    showConnectForm: true,
  },
  'volunteer-at-mariners': {
    kicker: 'Serve One Another',
    title: 'Volunteer at Mariners',
    subtitle: 'Use your God-given gifts to welcome guests, invest in the next generation, and serve the church.',
    body: [
      'Every weekend, thousands of volunteers make Mariners feel like home—from Kids and Youth leaders to Guest Services, Worship & Production, Prayer Teams, and Cafe hosts.',
    ],
    heroImage: ASSETS.home.loopServePhoto,
    ctaLabel: 'Explore Events',
    ctaTo: '/events/',
    showConnectForm: true,
  },
  baptism: {
    kicker: 'Follow Jesus',
    title: 'Baptism',
    subtitle: 'Going public with your faith in Jesus Christ.',
    body: [
      'Baptism is an outward celebration of an inward decision to follow Jesus. At Mariners, we celebrate outdoor baptisms throughout the year across all congregations as our church family cheers you on.',
    ],
    heroImage: ASSETS.home.heroSlide2,
    ctaLabel: 'Plan a Visit',
    ctaTo: '/visit/',
    showConnectForm: true,
  },
  careers: {
    kicker: 'Join Our Team',
    title: 'Careers at Mariners Church',
    subtitle: 'Use your vocational calling to inspire people to follow Jesus and fearlessly change the world.',
    body: [
      'We are a collaborative, mission-driven staff team serving across Southern California. Open roles span NextGen Ministry, Worship & Creative Arts, Operations, Technology, Outreach, and Pastoral Leadership.',
    ],
    heroImage: ASSETS.home.communityGathering,
    ctaLabel: 'Meet Our Leadership',
    ctaTo: '/leadership/',
    showConnectForm: true,
  },
  'about-outreach': {
    kicker: 'Change The World',
    title: 'About Outreach',
    subtitle: 'Seeking the good of our cities and the nations through the love of Christ.',
    body: [
      'Mariners Outreach partners with local schools, Lighthouse Community Centers, food pantries, foster families, and global church-planting partners so every person can experience tangible hope.',
    ],
    heroImage: ASSETS.home.loopChangePhoto,
    ctaLabel: 'Upcoming Serve Events',
    ctaTo: '/events/',
    showConnectForm: true,
  },
  'local-outreach': {
    kicker: 'Outreach',
    title: 'Local Outreach',
    subtitle: 'Serving Orange County and San Diego neighbors every week.',
    body: [
      'From serving hot meals to unhoused neighbors and tutoring students to supporting foster families and refugee households, Local Outreach gives every believer practical ways to love our community.',
    ],
    heroImage: ASSETS.home.loopChangePhoto,
    ctaLabel: 'View Local Events',
    ctaTo: '/events/',
    showConnectForm: true,
  },
  'global-outreach': {
    kicker: 'Outreach',
    title: 'Global Outreach',
    subtitle: 'Partnering with local churches and leaders around the world.',
    body: [
      'Through Faith Adventures, clean water initiatives, leadership training, and long-term partnerships, Mariners supports indigenous churches bringing hope to vulnerable communities worldwide.',
    ],
    heroImage: ASSETS.home.loopServePhoto,
    ctaLabel: 'About Outreach',
    ctaTo: '/about-outreach/',
    showConnectForm: true,
  },
  'city-outreach': {
    kicker: 'Outreach',
    title: 'City Outreach',
    subtitle: 'Lighthouse Community Centers & neighborhood partnerships.',
    body: [
      'Our Lighthouse Community Centers provide after-school tutoring, English classes, food assistance, and family care directly inside under-resourced neighborhoods.',
    ],
    heroImage: ASSETS.home.loopChangePhoto,
    ctaLabel: 'See Events',
    ctaTo: '/events/',
  },
  'disaster-relief': {
    kicker: 'Outreach',
    title: 'Disaster Relief',
    subtitle: 'Rapid compassion and practical aid when crisis strikes.',
    body: [
      'Mariners Disaster Relief mobilizes trained volunteers, supplies, and partner churches to respond swiftly to wildfires, storms, and humanitarian emergencies.',
    ],
    heroImage: ASSETS.home.loopServePhoto,
    ctaLabel: 'Give to Relief',
    ctaTo: '/give/',
  },
  prayer: {
    kicker: 'Resources',
    title: 'Prayer & Pastor of the Day',
    subtitle: 'We would be honored to pray with you today. Call 949.769.8450 anytime.',
    body: [
      'You do not have to carry life’s burdens alone. Submit a confidential prayer request below or speak directly with our Pastor of the Day seven days a week.',
    ],
    heroImage: ASSETS.home.loopFollowPhoto,
    showConnectForm: true,
  },
  ibelieve: {
    kicker: 'Take Your Next Step',
    title: 'I Believe',
    subtitle: 'Did you recently decide to trust and follow Jesus? We are celebrating with you!',
    body: [
      'Saying yes to Jesus is the greatest decision of your life. Share your decision below so a pastor can send you a free Bible, welcome resources, and help you take your next step in faith.',
    ],
    heroImage: ASSETS.home.heroSlide2,
    showConnectForm: true,
  },
  'privacy-policy': {
    kicker: 'Legal',
    title: 'Privacy Policy',
    subtitle: 'How Mariners Church respects and protects your personal information.',
    body: [
      'Mariners Church values your trust and is committed to protecting the privacy of visitors, members, donors, and website users. Like most websites, Mariners Church uses cookies and standard analytics to improve site performance, remember your congregation preferences, and support event registrations.',
      'We never sell your personal information to third parties. For privacy inquiries or data removal requests, please contact our team at info@marinerschurch.org or 949.769.8100.',
    ],
    heroImage: ASSETS.home.communityGathering,
    plain: true,
  },
};

export const MinistryPage: React.FC<{
  pageKey: string;
  fallbackTitle?: string;
  fallbackKicker?: string;
}> = ({ pageKey, fallbackTitle, fallbackKicker }) => {
  const { cms } = useCms();
  const cmsPage = cms.pages.find((p) => p.slug === pageKey);

  const fallbackConfig: MinistryConfig = MINISTRY_PAGES[pageKey] || {
    kicker: fallbackKicker || 'Remnant Christian Network Warri',
    title:
      fallbackTitle ||
      pageKey
        .split('-')
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' '),
    subtitle:
      'Raising believers into spiritual maturity, restoring lives through the Gospel, and reviving passion for Christ at RCN Warri.',
    body: [
      'Welcome to Remnant Christian Network Warri. Explore our gatherings, discipleship schools, prayer hubs, and kingdom partnerships as we walk together in truth, prayer, and spiritual renewal.',
    ],
    heroImage: ASSETS.home.communityGathering,
    ctaLabel: 'Contact RCN Warri',
    ctaTo: '/contact-us/',
    showConnectForm: true,
  };

  const config: MinistryConfig = cmsPage
    ? {
        kicker: cmsPage.kicker || fallbackConfig.kicker,
        title: cmsPage.title || fallbackConfig.title,
        subtitle: cmsPage.subtitle || fallbackConfig.subtitle,
        body: cmsPage.body.length > 0 ? cmsPage.body : fallbackConfig.body,
        heroImage: cmsPage.heroImage || fallbackConfig.heroImage,
        plain: cmsPage.plainBanner ?? fallbackConfig.plain,
        ctaLabel: cmsPage.ctaLabel ?? fallbackConfig.ctaLabel,
        ctaTo: cmsPage.ctaTo ?? fallbackConfig.ctaTo,
        showConnectForm: cmsPage.showConnectForm ?? fallbackConfig.showConnectForm,
      }
    : fallbackConfig;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (cmsPage && cmsPage.status !== 'published') {
    return (
      <section className="mc-section" style={{ paddingTop: 150, minHeight: '60vh' }}>
        <div className="mc-container" style={{ maxWidth: 720, textAlign: 'center' }}>
          <h6>Page Unavailable</h6>
          <h1 style={{ marginTop: 10 }}>{cmsPage.title}</h1>
          <p style={{ marginTop: 14 }}>
            This page is currently set to <strong>{cmsPage.status}</strong> in Website Admin.
          </p>
          <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', gap: 12 }}>
            <Link to="/" className="mc-button mc-button--teal">
              Return Home
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className={`page-banner${config.plain ? ' page-banner--plain' : ''}`}>
        {!config.plain && (
          <img src={config.heroImage} alt="" className="page-banner__bg" aria-hidden="true" />
        )}
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; {config.title}
        </div>
        <div className="page-banner__container">
          <h1>{config.title}</h1>
          <p className="page-banner__subtitle">{config.subtitle}</p>
        </div>
      </section>

      <section className="mc-section">
        <div className="mc-container" style={{ maxWidth: 880 }}>
          <h6>{config.kicker}</h6>
          <div style={{ marginTop: 18 }}>
            {config.body.map((p, idx) => (
              <p key={idx} style={{ fontSize: '1.0625rem', lineHeight: 1.8 }}>
                {p}
              </p>
            ))}
          </div>

          {config.ctaLabel && config.ctaTo && (
            <div style={{ marginTop: 12, marginBottom: config.showConnectForm ? 48 : 0 }}>
              <Link to={config.ctaTo} className="mc-button mc-button--teal">
                {config.ctaLabel}
              </Link>
            </div>
          )}

          {config.showConnectForm && (
            <div
              style={{
                background: '#eff4f4',
                padding: '36px 32px',
                borderRadius: 8,
                marginTop: 24,
              }}
            >
              <h3>Connect With Our Team</h3>
              <p style={{ marginBottom: 22 }}>
                Have a question, prayer request, or want to get involved in {config.title}? Send us
                a note and a team member will follow up.
              </p>
              {submitted ? (
                <div
                  role="status"
                  style={{
                    background: '#fff',
                    padding: 20,
                    borderLeft: '4px solid #39a1b1',
                  }}
                >
                  Thank you, <strong>{name || 'friend'}</strong>! Your message for{' '}
                  <strong>{config.title}</strong> has been received locally.
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: 14,
                      marginBottom: 14,
                    }}
                  >
                    <input
                      type="text"
                      className="mc-input"
                      placeholder="Your Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <input
                      type="email"
                      className="mc-input"
                      placeholder="Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div style={{ marginBottom: 18 }}>
                    <textarea
                      className="mc-textarea"
                      placeholder="How can we help or pray for you?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="mc-button mc-button--teal">
                    Submit
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
