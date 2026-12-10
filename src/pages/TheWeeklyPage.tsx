import React, { useState } from 'react';
import { CONGREGATIONS } from '../data/siteData';
import { INTEGRATIONS } from '../config/integrations';

export const TheWeeklyPage: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [campus, setCampus] = useState('Irvine');
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || !name.trim()) {
      setStatus('Please enter your name and a valid email address.');
      return;
    }
    setStatus(
      `Thank you, ${name}! Your subscription preferences for The Weekly (${campus}) have been saved.`
    );
  };

  return (
    <>
      <section
        className="page-banner page-banner--plain"
        style={{ paddingTop: 150, paddingBottom: 110 }}
      >
        <div className="page-banner__container" style={{ padding: '40px 0' }}>
          <h1>The Weekly</h1>
          <p className="page-banner__subtitle" style={{ marginBottom: 42 }}>
            Signup to stay in the loop with everything happening at Mariners Church.
          </p>
          <button
            type="button"
            className="mc-button mc-button--outline-dark"
            style={{ minWidth: 210 }}
            onClick={() => {
              setModalOpen(true);
              setStatus(null);
            }}
          >
            Sign Up Here
          </button>
        </div>
      </section>

      {modalOpen && (
        <div
          className="mc-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Receive The Weekly"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="mc-christmas-modal"
            style={{ maxWidth: 520, padding: 36 }}
            onClick={(e) => e.stopPropagation()}
          >
            <h6>Mariners Church Newsletter</h6>
            <h3 style={{ marginTop: 8, marginBottom: 18 }}>Receive The Weekly</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 14 }}>
                <label htmlFor="weekly-name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
                  Full Name
                </label>
                <input
                  id="weekly-name"
                  type="text"
                  className="mc-input"
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginBottom: 14 }}>
                <label htmlFor="weekly-email" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
                  Email Address
                </label>
                <input
                  id="weekly-email"
                  type="email"
                  className="mc-input"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div style={{ marginBottom: 22 }}>
                <label htmlFor="weekly-campus" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, marginBottom: 4 }}>
                  Congregation
                </label>
                <select
                  id="weekly-campus"
                  className="mc-select"
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                >
                  {CONGREGATIONS.filter((c) => c.inFooter).map((c) => (
                    <option key={c.slug} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              {status && (
                <div
                  role="status"
                  style={{
                    padding: '12px 14px',
                    background: '#eff4f4',
                    borderLeft: '3px solid #39a1b1',
                    fontSize: '0.875rem',
                    marginBottom: 18,
                  }}
                >
                  {status}
                </div>
              )}
              <div style={{ display: 'flex', gap: 12 }}>
                <button type="submit" className="mc-button mc-button--teal" style={{ flex: 1 }}>
                  Subscribe
                </button>
                <button
                  type="button"
                  className="mc-button mc-button--outline-dark"
                  onClick={() => setModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
