import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';

type AuthMode = 'register' | 'login';
type GenderCode = 'F' | 'M' | '';

const COUNTRY_CODES = [
  { code: '+234', label: 'NG +234' },
  { code: '+1', label: 'US +1' },
  { code: '+44', label: 'UK +44' },
  { code: '+233', label: 'GH +233' },
  { code: '+27', label: 'ZA +27' },
];

const MARITAL_STATUSES = ['Single', 'Married', 'Engaged', 'Widowed', 'Separated / Divorced'];

const WhatsAppIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m5.81 13.99c-.25.7-1.44 1.34-2 1.42-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.68-.62-2.96-1.28-4.89-4.26-5.04-4.46-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37.2 0 .39.01.57.01.18.01.43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.05 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.57.34.07.13.07.72-.18 1.42z" />
  </svg>
);

const PhoneLineIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    width="18"
    height="18"
    aria-hidden="true"
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

export const ChurchPortalPage: React.FC = () => {
  const [mode, setMode] = useState<AuthMode>('register');
  const [step, setStep] = useState<1 | 2>(1);

  // Step 1 fields
  const [countryCode, setCountryCode] = useState('+234');
  const [phone, setPhone] = useState('');
  const [step1Error, setStep1Error] = useState('');

  // Step 2 fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [gender, setGender] = useState<GenderCode>('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [address, setAddress] = useState('');
  const [prayerPoint, setPrayerPoint] = useState('');
  const [step2Error, setStep2Error] = useState('');

  const [completed, setCompleted] = useState(false);

  const formattedPhone = `${countryCode} ${phone.trim()}`.trim();

  const handleContinuePhone = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setStep1Error('Please enter a valid phone number (at least 7 digits).');
      return;
    }
    setStep1Error('');
    if (mode === 'login') {
      setCompleted(true);
    } else {
      setStep(2);
    }
  };

  const handleGenderToggle = (choice: 'F' | 'M') => {
    setGender((prev) => (prev === choice ? '' : choice));
    if (step2Error) setStep2Error('');
  };

  const handleSubmitProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim()) {
      setStep2Error('Please enter both your First Name and Last Name.');
      return;
    }
    if (!gender) {
      setStep2Error('Please select Gender (F or M).');
      return;
    }
    if (!maritalStatus) {
      setStep2Error('Please select your Marital Status.');
      return;
    }
    if (!address.trim()) {
      setStep2Error('Please enter your residential Address.');
      return;
    }
    setStep2Error('');
    setCompleted(true);
  };

  const handleReset = () => {
    setCompleted(false);
    setStep(1);
    setMode('register');
    setPhone('');
    setFirstName('');
    setLastName('');
    setGender('');
    setMaritalStatus('');
    setAddress('');
    setPrayerPoint('');
    setStep1Error('');
    setStep2Error('');
  };

  return (
    <section className="portal-glass-page" aria-label="Church Registration & Login Portal">
      {/* Atmospheric full-bleed backdrop behind glass */}
      <img
        src={ASSETS.home.heroSlide1}
        alt=""
        className="portal-glass-page__bg"
        aria-hidden="true"
      />
      <div className="portal-glass-page__scrim" aria-hidden="true" />
      <div className="portal-orb portal-orb--1" aria-hidden="true" />
      <div className="portal-orb portal-orb--2" aria-hidden="true" />
      <div className="portal-orb portal-orb--3" aria-hidden="true" />

      <div className="portal-glass-shell">
        <div className="portal-glass-card">
          {/* Header inside Glass Card */}
          <div className="portal-glass-header">
            <span className="portal-kicker">Remnant Christian Network Warri</span>
            <h1 className="portal-title">
              {completed
                ? mode === 'login'
                  ? 'Welcome Back'
                  : 'Profile Created'
                : mode === 'login'
                  ? 'Sign In to Church'
                  : 'Create a Profile'}
            </h1>
            {!completed && mode === 'register' && (
              <div className="portal-stepper" role="list" aria-label="Registration steps">
                <button
                  type="button"
                  role="listitem"
                  className={`portal-stepper__step${step === 1 ? ' is-active' : ' is-done'}`}
                  onClick={() => setStep(1)}
                >
                  <span className="portal-stepper__num">{step > 1 ? '✓' : '1'}</span>
                  <span>Phone Number</span>
                </button>
                <span className="portal-stepper__line" aria-hidden="true" />
                <div
                  role="listitem"
                  className={`portal-stepper__step${step === 2 ? ' is-active' : ''}`}
                >
                  <span className="portal-stepper__num">2</span>
                  <span>Your Details</span>
                </div>
              </div>
            )}
          </div>

          {completed ? (
            <div className="portal-success" role="status">
              <div className="portal-success__badge" aria-hidden="true">
                ✓
              </div>
              {mode === 'login' ? (
                <>
                  <p className="portal-success__lead">
                    You are signed in via <strong>{formattedPhone}</strong>.
                  </p>
                  <p className="portal-success__sub">
                    Welcome back to Remnant Christian Network Warri. Explore upcoming services,
                    prayer hubs, and messages.
                  </p>
                </>
              ) : (
                <>
                  <p className="portal-success__lead">
                    Welcome to the RCN Warri family,{' '}
                    <strong>
                      {firstName.trim()} {lastName.trim()}
                    </strong>
                    !
                  </p>
                  <dl className="portal-summary">
                    <div>
                      <dt>Phone Number</dt>
                      <dd>{formattedPhone}</dd>
                    </div>
                    <div>
                      <dt>Gender</dt>
                      <dd>{gender === 'F' ? 'Female (F)' : 'Male (M)'}</dd>
                    </div>
                    <div>
                      <dt>Marital Status</dt>
                      <dd>{maritalStatus}</dd>
                    </div>
                    <div>
                      <dt>Address</dt>
                      <dd>{address.trim()}</dd>
                    </div>
                    {prayerPoint.trim() && (
                      <div className="portal-summary--full">
                        <dt>Prayer Point</dt>
                        <dd>{prayerPoint.trim()}</dd>
                      </div>
                    )}
                  </dl>
                </>
              )}

              <div className="portal-success__actions">
                <Link to="/" className="portal-btn portal-btn--primary">
                  Go to Homepage
                </Link>
                <button
                  type="button"
                  className="portal-btn portal-btn--ghost"
                  onClick={handleReset}
                >
                  Start New Registration
                </button>
              </div>
            </div>
          ) : step === 1 ? (
            /* PAGE 1: Phone Number */
            <div className="portal-flow-panel">
              <div className="portal-mode-tabs" role="tablist" aria-label="Portal mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  className={mode === 'register' ? 'is-active' : undefined}
                  onClick={() => {
                    setMode('register');
                    setStep1Error('');
                  }}
                >
                  Register
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  className={mode === 'login' ? 'is-active' : undefined}
                  onClick={() => {
                    setMode('login');
                    setStep1Error('');
                  }}
                >
                  Login
                </button>
              </div>

              <p className="portal-step-intro">
                {mode === 'register'
                  ? 'Step 1 of 2 — Enter your phone number to begin your church profile.'
                  : 'Sign in with your registered phone number.'}
              </p>

              <form onSubmit={handleContinuePhone} noValidate>
                <div className="portal-field">
                  <label htmlFor="portal-phone" className="portal-label">
                    <span className="portal-req-dot" aria-hidden="true" />
                    Phone Number
                  </label>
                  <div className="portal-phone-row">
                    <select
                      aria-label="Country code"
                      className="portal-control portal-country-select"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <div className="portal-input-icon-wrap">
                      <span className="portal-input-icon">
                        <PhoneLineIcon />
                      </span>
                      <input
                        id="portal-phone"
                        type="tel"
                        inputMode="tel"
                        className="portal-control portal-control--with-icon"
                        placeholder="803 000 0000"
                        value={phone}
                        aria-describedby="portal-whatsapp-note"
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (step1Error) setStep1Error('');
                        }}
                        required
                      />
                    </div>
                  </div>
                  <p id="portal-whatsapp-note" className="portal-whatsapp-note">
                    <WhatsAppIcon />
                    <span>Code will be sent to your WhatsApp</span>
                  </p>
                </div>

                {step1Error && (
                  <div className="portal-error" role="alert">
                    {step1Error}
                  </div>
                )}

                <button type="submit" className="portal-btn portal-btn--primary portal-btn--full">
                  {mode === 'register' ? 'Continue to Profile Form →' : 'Sign In with Phone'}
                </button>
              </form>
            </div>
          ) : (
            /* PAGE 2: Profile Form (First name | Last name, Gender checkbox F/M, Marital Status, Address, Prayer Point) */
            <form className="portal-flow-panel" onSubmit={handleSubmitProfile} noValidate>
              <div className="portal-step2-bar">
                <button
                  type="button"
                  className="portal-back-link"
                  onClick={() => {
                    setStep(1);
                    setStep2Error('');
                  }}
                >
                  ← Back
                </button>
                <span className="portal-auth-pill">
                  <PhoneLineIcon />
                  <span>{formattedPhone}</span>
                </span>
              </div>

              <h2 className="portal-section-heading">Your Information</h2>

              {/* First name | Last name side by side */}
              <div className="portal-row-2col">
                <div className="portal-field">
                  <label htmlFor="portal-first-name" className="portal-label">
                    <span className="portal-req-dot" aria-hidden="true" />
                    First Name
                  </label>
                  <input
                    id="portal-first-name"
                    type="text"
                    className="portal-control"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (step2Error) setStep2Error('');
                    }}
                    required
                  />
                </div>

                <div className="portal-field">
                  <label htmlFor="portal-last-name" className="portal-label">
                    <span className="portal-req-dot" aria-hidden="true" />
                    Last Name
                  </label>
                  <input
                    id="portal-last-name"
                    type="text"
                    className="portal-control"
                    placeholder="Last name"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (step2Error) setStep2Error('');
                    }}
                    required
                  />
                </div>
              </div>

              {/* Gender: Checkbox F / M + Marital Status */}
              <div className="portal-row-2col portal-row-2col--meta">
                <fieldset className="portal-field portal-fieldset">
                  <legend className="portal-label">
                    <span className="portal-req-dot" aria-hidden="true" />
                    Gender
                  </legend>
                  <div className="portal-gender-checks">
                    <label
                      className={`portal-check-box${gender === 'F' ? ' is-checked' : ''}`}
                      htmlFor="portal-gender-f"
                    >
                      <input
                        id="portal-gender-f"
                        type="checkbox"
                        checked={gender === 'F'}
                        onChange={() => handleGenderToggle('F')}
                      />
                      <span className="portal-check-box__mark" aria-hidden="true" />
                      <span className="portal-check-box__code">F</span>
                      <span className="portal-check-box__sub">Female</span>
                    </label>

                    <label
                      className={`portal-check-box${gender === 'M' ? ' is-checked' : ''}`}
                      htmlFor="portal-gender-m"
                    >
                      <input
                        id="portal-gender-m"
                        type="checkbox"
                        checked={gender === 'M'}
                        onChange={() => handleGenderToggle('M')}
                      />
                      <span className="portal-check-box__mark" aria-hidden="true" />
                      <span className="portal-check-box__code">M</span>
                      <span className="portal-check-box__sub">Male</span>
                    </label>
                  </div>
                </fieldset>

                <div className="portal-field">
                  <label htmlFor="portal-marital-status" className="portal-label">
                    <span className="portal-req-dot" aria-hidden="true" />
                    Marital Status
                  </label>
                  <select
                    id="portal-marital-status"
                    className="portal-control portal-select"
                    value={maritalStatus}
                    onChange={(e) => {
                      setMaritalStatus(e.target.value);
                      if (step2Error) setStep2Error('');
                    }}
                    required
                  >
                    <option value="">Select status</option>
                    {MARITAL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Address */}
              <div className="portal-field">
                <label htmlFor="portal-address" className="portal-label">
                  <span className="portal-req-dot" aria-hidden="true" />
                  Address
                </label>
                <input
                  id="portal-address"
                  type="text"
                  className="portal-control"
                  placeholder="Street address, area, city (e.g. Effurun, Warri)"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    if (step2Error) setStep2Error('');
                  }}
                  required
                />
              </div>

              {/* Prayer Point */}
              <div className="portal-field">
                <label htmlFor="portal-prayer-point" className="portal-label">
                  Prayer Point
                </label>
                <textarea
                  id="portal-prayer-point"
                  className="portal-control portal-textarea"
                  rows={3}
                  placeholder="Share a prayer point or request you would like us to stand with you in prayer on..."
                  value={prayerPoint}
                  onChange={(e) => setPrayerPoint(e.target.value)}
                />
              </div>

              {step2Error && (
                <div className="portal-error" role="alert">
                  {step2Error}
                </div>
              )}

              <div className="portal-submit-row">
                <button type="submit" className="portal-btn portal-btn--primary portal-btn--full">
                  Complete Registration
                </button>
              </div>
            </form>
          )}

          <div
            style={{
              marginTop: 22,
              paddingTop: 16,
              borderTop: '1px solid rgba(255, 255, 255, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              flexWrap: 'wrap',
              fontSize: '0.82rem',
            }}
          >
            <span style={{ opacity: 0.8 }}>Publishing staff or media team?</span>
            <Link
              to="/admin/"
              style={{
                color: '#7bc7cf',
                fontWeight: 700,
                textDecoration: 'none',
                letterSpacing: '0.03em',
              }}
            >
              Open Website Admin →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
