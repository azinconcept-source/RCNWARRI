import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const BELIEFS = [
  {
    title: 'The Bible',
    body: 'We believe the Bible is the inspired, authoritative, and trustworthy Word of God—our final authority for faith and life.',
  },
  {
    title: 'God & The Trinity',
    body: 'We believe in one eternal God who exists in three distinct persons—Father, Son, and Holy Spirit—equal in essence, power, and glory.',
  },
  {
    title: 'Jesus Christ',
    body: 'We believe Jesus Christ is fully God and fully man, born of a virgin, lived a sinless life, died as our substitute on the cross, rose bodily from the dead, and will return in glory.',
  },
  {
    title: 'Salvation by Grace',
    body: 'We believe salvation is a free gift of God’s grace, received through repentance and faith in Jesus Christ alone—not by human effort or good works.',
  },
  {
    title: 'The Church & Mission',
    body: 'We believe the local church is Christ’s body called to worship God, grow in biblical community, serve one another with spiritual gifts, and fearlessly share the gospel locally and globally.',
  },
];

export const StatementOfFaithPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <>
      <section className="page-banner page-banner--plain">
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Statement of Faith
        </div>
        <div className="page-banner__container">
          <h1>Statement of Faith</h1>
          <p className="page-banner__subtitle">
            The core biblical convictions that anchor our teaching, community, and mission at
            Mariners Church.
          </p>
        </div>
      </section>

      <section className="mc-section" style={{ paddingTop: 12 }}>
        <div className="mc-accordion">
          {BELIEFS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.title} className="mc-accordion__item">
                <button
                  type="button"
                  className="mc-accordion__btn"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                >
                  <span className="mc-accordion__icon">{isOpen ? '−' : '+'}</span>
                  {item.title}
                </button>
                {isOpen && <div className="mc-accordion__panel">{item.body}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
