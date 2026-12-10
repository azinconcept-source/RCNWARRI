import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CONTACT_INFO_CARDS,
  CONTACT_PAGE_META,
  CONTACT_SECTION_DEFAULTS,
  ContactInfoCard,
  ContactSectionId,
} from '../data/contactData';

interface ContactPageProps {
  initialSection?: ContactSectionId;
}

const renderCardIcon = (icon: ContactInfoCard['icon']) => {
  switch (icon) {
    case 'location':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
          <circle cx="12" cy="10" r="2.6" />
        </svg>
      );
    case 'mail':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.35 1.9.68 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.33 1.84.56 2.8.68A2 2 0 0 1 22 16.92z" />
        </svg>
      );
    case 'group':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
};

export const ContactPage: React.FC<ContactPageProps> = ({ initialSection = 'contact-info' }) => {
  const sectionConfig = CONTACT_SECTION_DEFAULTS[initialSection];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(sectionConfig.subject);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    document.title = CONTACT_PAGE_META.title;
    if (sectionConfig.subject) {
      setSubject(sectionConfig.subject);
    }
    if (sectionConfig.scrollTarget === 'contact-top') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      const timer = window.setTimeout(() => {
        document.getElementById(sectionConfig.scrollTarget)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [initialSection, sectionConfig.scrollTarget, sectionConfig.subject]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim() || !subject.trim()) {
      setStatus({
        type: 'error',
        text: 'Please complete your name, phone number, email, and subject before submitting.',
      });
      return;
    }
    setStatus({
      type: 'success',
      text: `Thank you, ${name.trim()}. Your message ("${subject.trim()}") has been received by the Remnant Christian Network Warri team. We will respond via ${email.trim()} or ${phone.trim()}.`,
    });
    setName('');
    setPhone('');
    setEmail('');
    setSubject(sectionConfig.subject);
    setMessage('');
  };

  return (
    <div data-page-namespace="contact" id="contact-top">
      {/* 1. Full-Width 600px Google Map Embed */}
      <section className="rcn-contact-map" aria-label="Remnant Christian Network Warri Location Map">
        <iframe
          title={CONTACT_PAGE_META.mapTitle}
          src={CONTACT_PAGE_META.mapEmbedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </section>

      {/* 2. Four Equal-Width Colored Contact Cards */}
      <section className="rcn-contact-cards" aria-label="RCN Warri Contact Information">
        {CONTACT_INFO_CARDS.map((card) => {
          const content = (
            <>
              <div className="rcn-contact-card__icon">{renderCardIcon(card.icon)}</div>
              <div className="rcn-contact-card__title">
                {card.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </div>
              <p className="rcn-contact-card__subtitle">{card.subtitle}</p>
            </>
          );

          if (card.href?.startsWith('/')) {
            return (
              <Link
                key={card.id}
                to={card.href}
                className="rcn-contact-card"
                style={{ backgroundColor: card.bgColor }}
              >
                {content}
              </Link>
            );
          }

          return (
            <a
              key={card.id}
              href={card.href || '#contact-form-section'}
              className="rcn-contact-card"
              style={{ backgroundColor: card.bgColor }}
            >
              {content}
            </a>
          );
        })}
      </section>

      {/* 3. Contact Form 7 Section */}
      <section
        id="contact-form-section"
        className="rcn-contact-form-section"
        aria-labelledby="contact-form-heading"
      >
        <div className="rcn-contact-form-container">
          <div className="rcn-contact-form-header">
            <h1 id="contact-form-heading">{CONTACT_PAGE_META.formHeading}</h1>
            <h3>{CONTACT_PAGE_META.formSubtitle}</h3>
          </div>

          <form className="rcn-contact-form" onSubmit={handleSubmit} noValidate>
            <div className="rcn-contact-field">
              <label htmlFor="rcn-contact-name">Your name</label>
              <input
                id="rcn-contact-name"
                name="your-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="rcn-contact-field">
              <label htmlFor="rcn-contact-phone">Your phone number</label>
              <input
                id="rcn-contact-phone"
                name="your-phone"
                type="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="rcn-contact-field">
              <label htmlFor="rcn-contact-email">Your email</label>
              <input
                id="rcn-contact-email"
                name="your-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="rcn-contact-field">
              <label htmlFor="rcn-contact-subject">Subject</label>
              <input
                id="rcn-contact-subject"
                name="your-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />
            </div>

            <div className="rcn-contact-field">
              <label htmlFor="rcn-contact-message">Your message (optional)</label>
              <textarea
                id="rcn-contact-message"
                name="your-message"
                rows={10}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>

            {status && (
              <div
                className={`rcn-contact-status ${
                  status.type === 'error' ? 'rcn-contact-status--error' : ''
                }`}
                role="status"
              >
                {status.text}
              </div>
            )}

            <div className="rcn-contact-submit-row">
              <button type="submit" className="rcn-contact-submit">
                Submit
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
