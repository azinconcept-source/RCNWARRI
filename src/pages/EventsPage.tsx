import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import { CONGREGATIONS, EVENT_CATEGORIES, EventItem, EVENTS_LIST } from '../data/siteData';

export const EventsPage: React.FC = () => {
  const [category, setCategory] = useState('All Categories');
  const [location, setLocation] = useState('All Locations');
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [rsvpDone, setRsvpDone] = useState(false);

  const locationOptions = ['All Locations', ...CONGREGATIONS.map((c) => c.shortName || c.name)];

  const filteredEvents = useMemo(() => {
    return EVENTS_LIST.filter((ev) => {
      const catOk = category === 'All Categories' || ev.category === category;
      const locOk =
        location === 'All Locations' ||
        ev.location.toLowerCase() === location.toLowerCase() ||
        ev.schedule.toLowerCase().includes(location.toLowerCase());
      return catOk && locOk;
    });
  }, [category, location]);

  const downloadIcs = (ev: EventItem) => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:${ev.title}`,
      `LOCATION:Mariners Church - ${ev.location}`,
      `DESCRIPTION:${ev.description}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ev.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <section className="page-banner">
        <img src={ASSETS.home.weekendTreeLighting} alt="" className="page-banner__bg" aria-hidden="true" />
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Events
        </div>
        <div className="page-banner__container">
          <h1>Events</h1>
        </div>
      </section>

      <section className="mc-section">
        <div className="mc-container">
          <div className="events-filter">
            <div className="events-select-wrap">
              <label htmlFor="events-cat" className="sr-only">
                Filter By Category
              </label>
              <select
                id="events-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {EVENT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All Categories' ? 'Filter By Category' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="events-select-wrap">
              <label htmlFor="events-loc" className="sr-only">
                Filter By Location
              </label>
              <select
                id="events-loc"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              >
                {locationOptions.map((l) => (
                  <option key={l} value={l}>
                    {l === 'All Locations' ? 'Filter By Location' : l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0' }}>
              <h4>No events matched your current filter.</h4>
              <button
                type="button"
                className="mc-button mc-button--teal"
                style={{ marginTop: 16 }}
                onClick={() => {
                  setCategory('All Categories');
                  setLocation('All Locations');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="events-grid">
              {filteredEvents.map((ev) => (
                <button
                  key={ev.id}
                  type="button"
                  className="event-card"
                  onClick={() => {
                    setSelectedEvent(ev);
                    setRsvpDone(false);
                  }}
                >
                  <div className="event-card__media">
                    <img src={ev.image} alt={ev.title} loading="lazy" />
                  </div>
                  <div className="event-card__body">
                    <div className="event-card__cat">{ev.category}</div>
                    <h3>{ev.title}</h3>
                    <p className="event-card__schedule">{ev.schedule}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          className="mc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="mc-christmas-modal"
            style={{ maxWidth: 660 }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedEvent.image}
              alt={selectedEvent.title}
              style={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', display: 'block' }}
            />
            <div style={{ padding: 32 }}>
              <h6>{selectedEvent.category}</h6>
              <h3 style={{ marginTop: 8, marginBottom: 8 }}>{selectedEvent.title}</h3>
              <p style={{ color: '#666', fontWeight: 600, marginBottom: 18 }}>
                {selectedEvent.schedule}
              </p>
              <p>{selectedEvent.description}</p>

              {rsvpDone ? (
                <div
                  role="status"
                  style={{
                    padding: '14px 16px',
                    background: '#eff4f4',
                    borderLeft: '3px solid #39a1b1',
                    marginBottom: 20,
                  }}
                >
                  Interest recorded for <strong>{selectedEvent.title}</strong>. You can also add
                  this event directly to your calendar below.
                </div>
              ) : null}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="mc-button mc-button--teal"
                  onClick={() => setRsvpDone(true)}
                >
                  Register Interest
                </button>
                <button
                  type="button"
                  className="mc-button mc-button--gray"
                  onClick={() => downloadIcs(selectedEvent)}
                >
                  Add to Calendar (.ics)
                </button>
                <button
                  type="button"
                  className="mc-button mc-button--outline-dark"
                  onClick={() => setSelectedEvent(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
