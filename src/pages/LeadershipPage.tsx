import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LEADERSHIP_TEAM, StaffMember } from '../data/siteData';

export const LeadershipPage: React.FC = () => {
  const [selected, setSelected] = useState<StaffMember | null>(null);

  return (
    <>
      <section className="page-banner page-banner--plain">
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Leadership Team
        </div>
        <div className="page-banner__container">
          <h1>Leadership Team</h1>
          <p className="page-banner__subtitle">
            Select any pastor or ministry leader below to read their bio and congregation focus.
          </p>
        </div>
      </section>

      <section className="mc-section" style={{ paddingTop: 10 }}>
        <div className="mc-container">
          {selected && (
            <div className="staff-drawer" role="region" aria-label={selected.name}>
              <button
                type="button"
                aria-label="Close bio"
                onClick={() => setSelected(null)}
                style={{
                  position: 'absolute',
                  top: 20,
                  right: 20,
                  background: '#fff',
                  border: '1px solid #ddd',
                  width: 38,
                  height: 38,
                  borderRadius: 4,
                  cursor: 'pointer',
                  fontSize: '1.1rem',
                }}
              >
                ×
              </button>
              <h6>{selected.congregation}</h6>
              <h3 style={{ marginTop: 8 }}>{selected.name}</h3>
              <p style={{ color: '#39a1b1', fontWeight: 600, marginBottom: 16 }}>
                {selected.position}
              </p>
              <p style={{ marginBottom: 0, maxWidth: 820 }}>{selected.bio}</p>
            </div>
          )}

          <div className="staff-grid">
            {LEADERSHIP_TEAM.map((member) => {
              const isSelected = selected?.id === member.id;
              return (
                <button
                  key={member.id}
                  type="button"
                  className={`staff-card${selected && !isSelected ? ' is-dimmed' : ''}`}
                  onClick={() => setSelected(isSelected ? null : member)}
                >
                  <img src={member.image} alt={member.name} loading="lazy" />
                  <div className="staff-card__body">
                    <h4>{member.name}</h4>
                    <span>{member.position}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
