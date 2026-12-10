import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CONGREGATIONS,
  EVENTS_LIST,
  RCN_VISIT_LOCATIONS,
  SERIES_ARCHIVE,
  STORIES,
} from '../data/siteData';

export const SearchPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const initialQ = params.get('q') || '';
  const [query, setQuery] = useState(initialQ);

  const q = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return { visitLocations: [], campuses: [], series: [], events: [], stories: [] };
    return {
      visitLocations: RCN_VISIT_LOCATIONS.filter(
        (loc) =>
          loc.name.toLowerCase().includes(q) ||
          loc.location.toLowerCase().includes(q) ||
          loc.schedule.toLowerCase().includes(q) ||
          loc.categoryLabel.toLowerCase().includes(q)
      ),
      campuses: CONGREGATIONS.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.addressLine1.toLowerCase().includes(q) ||
          c.addressLine2.toLowerCase().includes(q)
      ),
      series: SERIES_ARCHIVE.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.subtitle.toLowerCase().includes(q) ||
          s.book.toLowerCase().includes(q)
      ),
      events: EVENTS_LIST.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.category.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q)
      ),
      stories: STORIES.filter(
        (st) =>
          st.kicker.toLowerCase().includes(q) || st.fullText.toLowerCase().includes(q)
      ),
    };
  }, [q]);

  const total =
    results.visitLocations.length +
    results.campuses.length +
    results.series.length +
    results.events.length +
    results.stories.length;

  return (
    <>
      <section className="page-banner">
        <div className="page-banner__container">
          <h1>Search Mariners</h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setParams(query.trim() ? { q: query.trim() } : {});
            }}
            style={{ maxWidth: 520, margin: '28px auto 0 auto', display: 'flex', gap: 10 }}
          >
            <input
              type="search"
              className="mc-input"
              placeholder="Search campuses, series, events, or stories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit" className="mc-button mc-button--teal">
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="mc-section">
        <div className="mc-container" style={{ maxWidth: 960 }}>
          {!q ? (
            <p style={{ textAlign: 'center', color: '#666' }}>
              Enter a keyword above (for example: <strong>Irvine</strong>,{' '}
              <strong>Christmas</strong>, <strong>Rooted</strong>, or <strong>Revelation</strong>).
            </p>
          ) : total === 0 ? (
            <p style={{ textAlign: 'center', color: '#666' }}>
              No results found for “{query}”. Try another term.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
              <p style={{ color: '#666', marginBottom: 0 }}>
                Showing <strong>{total}</strong> results for “{query}”
              </p>

              {results.visitLocations.length > 0 && (
                <div>
                  <h3>The Refinery &amp; Prayer Hubs</h3>
                  {results.visitLocations.map((loc) => (
                    <div key={loc.id} style={{ padding: '14px 0', borderBottom: '1px solid #eee' }}>
                      <Link to={`/visit/#${loc.id}`} style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {loc.name}
                      </Link>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>
                        {loc.location} — {loc.schedule}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {results.campuses.length > 0 && (
                <div>
                  <h3>Locations</h3>
                  {results.campuses.map((c) => (
                    <div key={c.slug} style={{ padding: '14px 0', borderBottom: '1px solid #eee' }}>
                      <Link to={`/${c.slug}/`} style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {c.name}
                      </Link>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>
                        {c.addressLine1}, {c.addressLine2} — {c.serviceTimes.join(' | ')}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {results.series.length > 0 && (
                <div>
                  <h3>Message Series</h3>
                  {results.series.map((s) => (
                    <div key={s.slug} style={{ padding: '14px 0', borderBottom: '1px solid #eee' }}>
                      <Link to={`/series/${s.slug}/`} style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {s.title}
                      </Link>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>
                        {s.subtitle} ({s.book})
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {results.events.length > 0 && (
                <div>
                  <h3>Events</h3>
                  {results.events.map((e) => (
                    <div key={e.id} style={{ padding: '14px 0', borderBottom: '1px solid #eee' }}>
                      <Link to="/events/" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {e.title}
                      </Link>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>{e.schedule}</div>
                    </div>
                  ))}
                </div>
              )}

              {results.stories.length > 0 && (
                <div>
                  <h3>Stories</h3>
                  {results.stories.map((st) => (
                    <div key={st.slug} style={{ padding: '14px 0', borderBottom: '1px solid #eee' }}>
                      <Link to={`/${st.slug}/`} style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {st.kicker}
                      </Link>
                      <div style={{ color: '#666', fontSize: '0.9rem' }}>{st.quote}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};
