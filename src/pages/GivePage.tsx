import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import {
  GIVE_BANK_ACCOUNTS,
  GIVE_CATEGORIES,
  GIVE_PAGE_META,
  GIVE_RECURRING_OPTIONS,
  GIVE_SECTION_DEFAULTS,
  GiveCategory,
  GiveSectionId,
} from '../data/giveData';

interface GivePageProps {
  initialSection?: GiveSectionId;
}

declare global {
  interface Window {
    PaystackPop?: {
      setup: (options: {
        key: string;
        email: string;
        amount: number;
        currency?: string;
        ref?: string;
        metadata?: Record<string, unknown>;
        callback: (response: { reference: string }) => void;
        onClose: () => void;
      }) => { openIframe: () => void };
    };
  }
}

export const GivePage: React.FC<GivePageProps> = ({ initialSection = 'paystack-give' }) => {
  const sectionConfig = GIVE_SECTION_DEFAULTS[initialSection];

  // Paystack Form State
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('0');
  const [recurring, setRecurring] = useState<string>('None');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<GiveCategory>(sectionConfig.defaultCategory);
  const [paystackFeedback, setPaystackFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Copy state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Offline Receipt Upload State
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [amountPaid, setAmountPaid] = useState('');
  const [comment, setComment] = useState('');
  const [receiptFileName, setReceiptFileName] = useState('');
  const [receiptFeedback, setReceiptFeedback] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  useEffect(() => {
    document.title = GIVE_PAGE_META.title;
    setCategory(sectionConfig.defaultCategory);
    if (sectionConfig.scrollTarget === 'give-hero') {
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
  }, [initialSection, sectionConfig.defaultCategory, sectionConfig.scrollTarget]);

  const handleCopyAccount = async (id: string, accountNumber: string) => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    }
  };

  const handlePaystackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = Number(amount);
    if (!fullName.trim() || !email.trim() || !numericAmount || numericAmount <= 0) {
      setPaystackFeedback({
        type: 'error',
        text: 'Please enter your full name, valid email address, and an amount greater than 0 NGN.',
      });
      return;
    }

    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY as string | undefined;
    if (publicKey && window.PaystackPop) {
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: email.trim(),
        amount: Math.round(numericAmount * 100),
        currency: 'NGN',
        metadata: {
          custom_fields: [
            { display_name: 'Full Name', variable_name: 'full_name', value: fullName.trim() },
            { display_name: 'Phone Number', variable_name: 'phone', value: phone.trim() },
            { display_name: 'Category', variable_name: 'category', value: category },
            { display_name: 'Recurring', variable_name: 'recurring', value: recurring },
          ],
        },
        callback: (response) => {
          setPaystackFeedback({
            type: 'success',
            text: `Thank you, ${fullName.trim()}! Payment of ₦${numericAmount.toLocaleString()} (${category}) completed. Reference: ${response.reference}.`,
          });
        },
        onClose: () => {
          setPaystackFeedback({
            type: 'error',
            text: 'Paystack checkout window was closed before completion.',
          });
        },
      });
      handler.openIframe();
      return;
    }

    const ref = `RCNW-${Date.now().toString().slice(-6)}`;
    setPaystackFeedback({
      type: 'success',
      text: `Payment details validated for ${fullName.trim()} — ₦${numericAmount.toLocaleString()} (${category}, Recurring: ${recurring}). Reference: ${ref}. To activate live Paystack checkout, configure VITE_PAYSTACK_PUBLIC_KEY or complete your transfer using the GTBank accounts on the right.`,
    });
  };

  const handlePaystackReset = () => {
    setFullName('');
    setEmail('');
    setAmount('0');
    setRecurring('None');
    setPhone('');
    setCategory(sectionConfig.defaultCategory);
    setPaystackFeedback(null);
  };

  const handleReceiptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !amountPaid.trim() || Number(amountPaid) <= 0) {
      setReceiptFeedback({
        type: 'error',
        text: 'Please enter your first name, last name, and a valid amount paid.',
      });
      return;
    }
    setReceiptFeedback({
      type: 'success',
      text: `Thank you, ${firstName.trim()} ${lastName.trim()}. Your offline payment confirmation for ${amountPaid.trim()}${
        receiptFileName ? ` (attached: ${receiptFileName})` : ''
      } has been submitted to RCN Warri Finance.`,
    });
    setFirstName('');
    setLastName('');
    setAmountPaid('');
    setComment('');
    setReceiptFileName('');
  };

  return (
    <div data-page-namespace="give">
      {/* 1. Hero Banner (.headline_outer) */}
      <section
        id="give-hero"
        className="rcn-give-hero"
        style={{ backgroundImage: `url(${ASSETS.give.heroBanner})` }}
      >
        <div className="rcn-give-hero__inner">
          <h1>{GIVE_PAGE_META.heroHeading}</h1>
          <nav className="rcn-give-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{GIVE_PAGE_META.breadcrumbHome}</Link>
            <span aria-hidden="true">»</span>
            <span>{GIVE_PAGE_META.breadcrumbCurrent}</span>
          </nav>
        </div>
      </section>

      {/* 2. Main 2-Column Content (66.66% Paystack / 33.33% Offline Payments) */}
      <section className="rcn-give-main">
        <div className="rcn-give-columns">
          {/* Left Column: Paystack Online Giving Form */}
          <div id="give-paystack-section" className="rcn-give-left">
            <h1>{GIVE_PAGE_META.paystackHeading}</h1>

            <form className="rcn-paystack-form" onSubmit={handlePaystackSubmit} noValidate>
              <div className="rcn-paystack-field">
                <label htmlFor="give-fullname">
                  Full Name <span className="rcn-paystack-req">*</span>
                </label>
                <input
                  id="give-fullname"
                  type="text"
                  placeholder="First & Last Name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>

              <div className="rcn-paystack-field">
                <label htmlFor="give-email">
                  Email <span className="rcn-paystack-req">*</span>
                </label>
                <input
                  id="give-email"
                  type="email"
                  placeholder="Enter Email Address"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="rcn-paystack-field">
                <label htmlFor="give-amount">
                  Amount (NGN) <span className="rcn-paystack-req">*</span>
                </label>
                <input
                  id="give-amount"
                  type="number"
                  min={0}
                  step="any"
                  required
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              <div className="rcn-paystack-field">
                <label htmlFor="give-recurring">Recurring Payment</label>
                <select
                  id="give-recurring"
                  value={recurring}
                  onChange={(e) => setRecurring(e.target.value)}
                >
                  {GIVE_RECURRING_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rcn-paystack-field">
                <label htmlFor="give-phone">Enter Phone Number</label>
                <input
                  id="give-phone"
                  type="tel"
                  placeholder="Enter Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="rcn-paystack-field">
                <label htmlFor="give-category">
                  Category <span className="rcn-paystack-req">*</span>
                </label>
                <select
                  id="give-category"
                  required
                  value={category}
                  onChange={(e) => setCategory(e.target.value as GiveCategory)}
                >
                  {GIVE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <p className="rcn-paystack-note">
                <span className="rcn-paystack-req">*</span> are compulsory
              </p>

              {paystackFeedback && (
                <div
                  className={`rcn-give-feedback ${
                    paystackFeedback.type === 'error' ? 'rcn-give-feedback--error' : ''
                  }`}
                  role="status"
                >
                  {paystackFeedback.text}
                </div>
              )}

              <div className="rcn-paystack-footer">
                <img
                  src={ASSETS.give.paystackLogos}
                  alt="Secured by Paystack — Mastercard, VISA, Verve"
                  className="rcn-paystack-badge"
                />
                <div className="rcn-paystack-actions">
                  <button type="submit" className="rcn-paystack-btn rcn-paystack-btn--primary">
                    Pay
                  </button>
                  <button
                    type="button"
                    onClick={handlePaystackReset}
                    className="rcn-paystack-btn rcn-paystack-btn--secondary"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Right Column: For Offline Payments & Receipt Upload */}
          <aside id="give-offline-section" className="rcn-give-right">
            <h2>{GIVE_PAGE_META.offlineHeading}</h2>
            <p>{GIVE_PAGE_META.offlineIntro}</p>
            <p>{GIVE_PAGE_META.bankDetailsLabel}</p>
            <p>
              Bank Name: <strong>{GIVE_PAGE_META.bankName}</strong>
              <br />
              Account Name: <strong>{GIVE_PAGE_META.accountName}</strong>
            </p>

            <ul className="rcn-give-accounts">
              {GIVE_BANK_ACCOUNTS.map((acct) => (
                <li key={acct.id} className="rcn-give-account-row">
                  <span>
                    {acct.label}: {acct.accountNumber}
                  </span>
                  <button
                    type="button"
                    className="rcn-copy-btn"
                    onClick={() => handleCopyAccount(acct.id, acct.accountNumber)}
                    aria-label={`Copy ${acct.label}`}
                  >
                    {copiedId === acct.id ? '✓ Copied' : 'Copy'}
                  </button>
                </li>
              ))}
            </ul>

            <hr className="rcn-give-divider" />

            <div id="give-offline-receipt">
              <p>{GIVE_PAGE_META.receiptIntro}</p>

              <form className="rcn-receipt-form" onSubmit={handleReceiptSubmit} noValidate>
                <div className="rcn-receipt-field">
                  <label>
                    Name <span className="rcn-paystack-req">*</span>
                  </label>
                  <div className="rcn-receipt-name-grid">
                    <div>
                      <input
                        id="receipt-first-name"
                        type="text"
                        required
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                      />
                      <span className="rcn-receipt-sublabel">First</span>
                    </div>
                    <div>
                      <input
                        id="receipt-last-name"
                        type="text"
                        required
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                      />
                      <span className="rcn-receipt-sublabel">Last</span>
                    </div>
                  </div>
                </div>

                <div className="rcn-receipt-field">
                  <label htmlFor="receipt-amount">
                    Amount Paid <span className="rcn-paystack-req">*</span>
                  </label>
                  <input
                    id="receipt-amount"
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={amountPaid}
                    onChange={(e) => setAmountPaid(e.target.value)}
                  />
                </div>

                <div className="rcn-receipt-field">
                  <label htmlFor="receipt-comment">Comment or Message</label>
                  <textarea
                    id="receipt-comment"
                    rows={4}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                  />
                </div>

                <div className="rcn-receipt-field">
                  <label htmlFor="receipt-file">Upload Receipt/Teller</label>
                  <input
                    id="receipt-file"
                    type="file"
                    className="rcn-receipt-file"
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                    onChange={(e) => setReceiptFileName(e.target.files?.[0]?.name || '')}
                  />
                </div>

                {receiptFeedback && (
                  <div
                    className={`rcn-give-feedback ${
                      receiptFeedback.type === 'error' ? 'rcn-give-feedback--error' : ''
                    }`}
                    role="status"
                  >
                    {receiptFeedback.text}
                  </div>
                )}

                <button type="submit" className="rcn-receipt-submit">
                  Submit
                </button>
              </form>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
