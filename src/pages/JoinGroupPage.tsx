import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { PlayTriangleIcon } from '../components/Icons';
import { VideoModal, VideoModalData } from '../components/VideoModal';

export const JoinGroupPage: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);

  const groupCards = [
    { name: 'Rooted', tag: '10-Week Experience', anchor: '#rooted-section' },
    { name: 'Life Groups', tag: 'Ongoing Community', anchor: '#lifegroups-section' },
    { name: 'Deep Dive', tag: 'Theology & Scripture', anchor: '#deepdive-section' },
    { name: 're:generation', tag: 'Biblical Recovery', anchor: '#regen-section' },
    { name: 'Other Courses', tag: 'Equipping Classes', anchor: '#courses-section' },
  ];

  return (
    <>
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />

      <section className="page-banner page-banner--plain">
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Join a Group
        </div>
        <div className="page-banner__container">
          <h1>Join a Group</h1>
        </div>
      </section>

      {/* Grow Together Split */}
      <section className="mc-section" style={{ paddingTop: 20 }}>
        <div className="split-grid">
          <div>
            <div className="grow-badge">
              <img src={ASSETS.home.loopGrowIcon} alt="" style={{ width: 64, height: 64 }} />
              <div className="grow-badge__wordmark">
                GROW
                <br />
                TOGETHER
              </div>
            </div>
            <p style={{ fontWeight: 700, color: '#111', lineHeight: 1.7 }}>
              “Let us consider one another in order to provoke love and good works, not neglecting
              to gather together, as some are in the habit of doing, but encouraging each other,
              and all the more as you see the day approaching.” Hebrews 10:24-25
            </p>
          </div>
          <div>
            <p>
              We were created to be in relationship, not only with God, but with one another. When
              we gather and grow in our faith together, we experience life as God intended—in
              community. If you are looking to join a group, Rooted is your best next step. If you
              have already been through Rooted and are not currently in a group, check the Life
              Groups page to get reconnected. Deep Dive and our other courses are for anyone,
              whether you are currently in a group or not, to connect and grow through specific
              equipping content.
            </p>
          </div>
        </div>
      </section>

      {/* 5 Group Logo Cards */}
      <section className="mc-section mc-section--ice">
        <div className="group-logos-grid">
          {groupCards.map((g) => (
            <a key={g.name} href={g.anchor} className="group-logo-card">
              <div className="group-logo-card__name">{g.name}</div>
              <div className="group-logo-card__tag">{g.tag}</div>
            </a>
          ))}
        </div>
      </section>

      {/* Featured Video + Rooted Split */}
      <section id="rooted-section" className="mc-section">
        <div className="split-grid">
          <div
            className="series-player-preview"
            onClick={() =>
              setActiveVideo({
                title: "Kevin & Lin-Z's Story | Growing in Community",
                subtitle: 'Rooted at Mariners Church',
                description:
                  'Kevin and Lin-Z share how stepping into a 10-week Rooted group transformed their faith and surrounded their family with lifelong friends.',
                poster: ASSETS.home.weekendRooted,
                duration: '02:45',
              })
            }
            role="button"
            tabIndex={0}
          >
            <img src={ASSETS.home.weekendRooted} alt="Kevin and Lin-Z's Story" />
            <span className="mc-play-button">
              <span className="mc-play-button__icon">
                <PlayTriangleIcon />
              </span>
              <span className="mc-play-button__label">Watch Story (02:45)</span>
            </span>
          </div>
          <div>
            <h6>Start Here</h6>
            <h2 style={{ marginTop: 10 }}>Rooted</h2>
            <p>
              Finding lasting community at Mariners begins with Rooted. Over 10 weeks, you will
              practice the 7 rhythms of a Jesus-centered life alongside 10–12 people in your
              congregation—culminating in an unforgettable Celebration night.
            </p>
            <Link to="/rooted/" className="mc-button mc-button--teal">
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Life Groups */}
      <section id="lifegroups-section" className="mc-section mc-section--ice">
        <div className="mc-container" style={{ maxWidth: 900, textAlign: 'center' }}>
          <h2>Life Groups</h2>
          <p>
            Life Groups meet weekly in homes and on campuses across Southern California to discuss
            the weekend message, pray for one another, and serve our cities together.
          </p>
          <Link to="/contact-us/" className="mc-button mc-button--teal">
            Learn More
          </Link>
        </div>
      </section>

      {/* re:generation */}
      <section id="regen-section" className="mc-section">
        <div className="mc-container" style={{ maxWidth: 900, textAlign: 'center' }}>
          <h6>Care &amp; Recovery</h6>
          <h2 style={{ marginTop: 10 }}>re:generation</h2>
          <p>
            A biblical 12-step recovery ministry for anyone seeking healing and freedom from
            addiction, grief, codependency, anxiety, anger, or past wounds in a safe, supportive
            community.
          </p>
          <Link to="/care-recovery/" className="mc-button mc-button--teal">
            Learn More
          </Link>
        </div>
      </section>

      {/* Deep Dive */}
      <section id="deepdive-section" className="mc-section mc-section--ice">
        <div className="mc-container" style={{ maxWidth: 900, textAlign: 'center' }}>
          <h2>Deep Dive</h2>
          <p>
            Grow in your understanding of Scripture and theology through three foundational
            courses: Bible Study Methods, Christian Beliefs, and Living on Mission.
          </p>
          <Link to="/events/" className="mc-button mc-button--teal">
            Learn More
          </Link>
        </div>
      </section>

      {/* Courses at Mariners */}
      <section id="courses-section" className="mc-section">
        <div className="mc-container" style={{ maxWidth: 900, textAlign: 'center' }}>
          <h2>Courses at Mariners</h2>
          <p>
            Explore seasonal classes covering parenting, marriage preparation, financial wisdom,
            apologetics, and spiritual gifts designed to equip you for every season of life.
          </p>
          <Link to="/events/" className="mc-button">
            Learn More
          </Link>
        </div>
      </section>
    </>
  );
};
