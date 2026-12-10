import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../data/assets';
import {
  PARTNERSHIP_COMM_CHANNELS,
  PARTNERSHIP_CURRENCIES,
  PARTNERSHIP_FREQUENCIES,
  PARTNERSHIP_OFFLINE_DETAILS,
  PARTNERSHIP_PAGE_META,
  PARTNERSHIP_PHONE_CODES,
  PARTNERSHIP_SCROLL_TARGETS,
  PartnershipSectionId,
  RKS_COMMITMENT_PARAGRAPHS,
  RKS_COMMITTEE_INTRO,
  RKS_COMMITTEE_RESPONSIBILITIES,
  RKS_COMMITTEE_RESPONSIBILITIES_LEAD,
  RKS_INTRO_PARAGRAPHS,
  RKS_MISSION_VISION,
  RKS_OBJECTIVES_PARAGRAPHS,
} from '../data/partnershipData';

interface PartnershipPageProps {
  initialSection?: PartnershipSectionId;
}

export const PartnershipPage: React.FC<PartnershipPageProps> = ({
  initialSection = 'partner-with-us',
}) => {
  // Partner Commitment Form (WPForms 4978)
  const [pFirst, setPFirst] = useState('');
  const [pLast, setPLast] = useState('');
  const [pAddress, setPAddress] = useState('');
  const [pPhoneCode, setPPhoneCode] = useState('+234');
  const [pPhone, setPPhone] = useState('');
  const [pEmail, setPEmail] = useState('');
  const [pCurrency, setPCurrency] = useState<string>('Naira');
  const [pFrequency, setPFrequency] = useState<string>('Monthly');
  const [pStartDate, setPStartDate] = useState('');
  const [pAmount, setPAmount] = useState('');
  const [pComms, setPComms] = useState<string[]>(['Email']);
  const [commitmentStatus, setCommitmentStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  // Paystack Make Payment Form (pf-form5371)
  const [payName, setPayName] = useState('');
  const [payEmail, setPayEmail] = useState('');
  const [payAmount, setPayAmount] = useState('0');
  const [payPhone, setPayPhone] = useState('');
  const [payStatus, setPayStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );

  // Submit Payment Receipt Form (WPForms 5355)
  const [rFirst, setRFirst] = useState('');
  const [rLast, setRLast] = useState('');
  const [rAmount, setRAmount] = useState('');
  const [rComment, setRComment] = useState('');
  const [rFileName, setRFileName] = useState('');
  const [receiptStatus, setReceiptStatus] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  useEffect(() => {
    document.title = PARTNERSHIP_PAGE_META.title;
    const targetId = PARTNERSHIP_SCROLL_TARGETS[initialSection];
    if (targetId === 'partnership-hero') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [initialSection]);

  const toggleCommChannel = (channel: string) => {
    setPComms((prev) =>
      prev.includes(channel) ? prev.filter((c) => c !== channel) : [...prev, channel]
    );
  };

  const handleCopy = async (num: string) => {
    try {
      await navigator.clipboard.writeText(num);
      setCopiedNumber(num);
      window.setTimeout(() => setCopiedNumber((prev) => (prev === num ? null : prev)), 2000);
    } catch {
      setCopiedNumber(num);
      window.setTimeout(() => setCopiedNumber((prev) => (prev === num ? null : prev)), 2000);
    }
  };

  const handleCommitmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pFirst.trim() || !pLast.trim() || !pPhone.trim() || !pCurrency || !pStartDate || !pAmount) {
      setCommitmentStatus({
        type: 'error',
        text: 'Please complete all required fields marked with * (Name, Phone Number, Currency, Frequency, Commencement Date, and Amount).',
      });
      return;
    }
    const memberRef = `RKS-${Date.now().toString().slice(-5)}`;
    setCommitmentStatus({
      type: 'success',
      text: `Thank you, ${pFirst.trim()} ${pLast.trim()}! Your RKS Partner Commitment (${pCurrency} ${pAmount}, ${pFrequency}, starting ${pStartDate}) has been submitted. Provisional Reference: ${memberRef}.`,
    });
    setPFirst('');
    setPLast('');
    setPAddress('');
    setPPhone('');
    setPEmail('');
    setPStartDate('');
    setPAmount('');
  };

  const handlePaystackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(payAmount);
    if (!payName.trim() || !payEmail.trim() || !numeric || numeric <= 0) {
      setPayStatus({
        type: 'error',
        text: 'Please enter your full name, valid email address, and an amount greater than 0 NGN.',
      });
      return;
    }

    const publicKey = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY as string | undefined;
    if (publicKey && window.PaystackPop) {
      const handler = window.PaystackPop.setup({
        key: publicKey,
        email: payEmail.trim(),
        amount: Math.round(numeric * 100),
        currency: 'NGN',
        metadata: {
          custom_fields: [
            { display_name: 'Full Name', variable_name: 'full_name', value: payName.trim() },
            { display_name: 'Phone Number', variable_name: 'phone', value: payPhone.trim() },
            { display_name: 'Purpose', variable_name: 'purpose', value: 'RKS Partnership' },
          ],
        },
        callback: (res) => {
          setPayStatus({
            type: 'success',
            text: `Thank you, ${payName.trim()}! Partnership payment of ₦${numeric.toLocaleString()} succeeded. Ref: ${res.reference}.`,
          });
        },
        onClose: () => {
          setPayStatus({
            type: 'error',
            text: 'Paystack checkout window was closed before completion.',
          });
        },
      });
      handler.openIframe();
      return;
    }

    const ref = `RKS-PAY-${Date.now().toString().slice(-6)}`;
    setPayStatus({
      type: 'success',
      text: `Partnership payment validated for ${payName.trim()} — ₦${numeric.toLocaleString()} (Ref: ${ref}). Configure VITE_PAYSTACK_PUBLIC_KEY for live Paystack checkout or use the Offline Payment accounts.`,
    });
  };

  const handlePaystackReset = () => {
    setPayName('');
    setPayEmail('');
    setPayAmount('0');
    setPayPhone('');
    setPayStatus(null);
  };

  const handleReceiptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rFirst.trim() || !rLast.trim() || !rAmount.trim() || Number(rAmount) <= 0) {
      setReceiptStatus({
        type: 'error',
        text: 'Please enter your first name, last name, and amount paid.',
      });
      return;
    }
    setReceiptStatus({
      type: 'success',
      text: `Thank you, ${rFirst.trim()} ${rLast.trim()}. Your partnership payment receipt for ${rAmount.trim()}${
        rFileName ? ` (${rFileName})` : ''
      } has been received.`,
    });
    setRFirst('');
    setRLast('');
    setRAmount('');
    setRComment('');
    setRFileName('');
  };

  return (
    <div data-page-namespace="partnership">
      {/* 1. Hero Banner (.headline_outer) */}
      <section
        id="partnership-hero"
        className="rks-hero"
        style={{ backgroundImage: `url(${ASSETS.partnership.heroBanner})` }}
      >
        <div className="rks-hero__inner">
          <h1>{PARTNERSHIP_PAGE_META.heroHeading}</h1>
          <nav className="rks-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">{PARTNERSHIP_PAGE_META.breadcrumbHome}</Link>
            <span aria-hidden="true">»</span>
            <span>{PARTNERSHIP_PAGE_META.breadcrumbCurrent}</span>
          </nav>
        </div>
      </section>

      {/* 2. Boxed 980px 2-Column Layout (.two_third / .one_third) */}
      <section className="rks-main">
        <div className="rks-columns">
          {/* LEFT COLUMN (2/3): RKS Content + Mission/Vision Table + Offline Payment & Receipt Table */}
          <div>
            {/* About RKS */}
            <div id="about-rks" className="rks-section">
              <h2 className="rks-h2">{PARTNERSHIP_PAGE_META.aboutHeading}</h2>
              {RKS_INTRO_PARAGRAPHS.map((p, idx) => (
                <p key={idx} className="rks-body-p">
                  {p}
                </p>
              ))}
            </div>

            {/* Mission & Vision Table */}
            <div id="rks-mission-vision" className="rks-section">
              <table className="rks-table" aria-label="RKS Mission and Vision">
                <thead>
                  <tr>
                    <th scope="col">Mission</th>
                    <th scope="col">Vision</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{RKS_MISSION_VISION.missionLead}</td>
                    <td>{RKS_MISSION_VISION.visionText}</td>
                  </tr>
                  {RKS_MISSION_VISION.missionItems.map((item) => (
                    <tr key={item}>
                      <td>{item}</td>
                      <td />
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* RKS Objectives */}
            <div id="rks-objectives" className="rks-section">
              {RKS_OBJECTIVES_PARAGRAPHS.map((item, idx) => (
                <p key={idx} className="rks-body-p">
                  {item.beforeBold}
                  {item.bold && <strong>{item.bold}</strong>}
                  {item.afterBold}
                </p>
              ))}
            </div>

            {/* RKS Committee */}
            <div id="rks-committee" className="rks-section">
              <p className="rks-body-p">{RKS_COMMITTEE_INTRO}</p>
              <p className="rks-body-p">{RKS_COMMITTEE_RESPONSIBILITIES_LEAD}</p>
              <ul className="rks-list">
                {RKS_COMMITTEE_RESPONSIBILITIES.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Partnership Commitment */}
            <div id="partnership-commitment" className="rks-section">
              {RKS_COMMITMENT_PARAGRAPHS.map((item, idx) => (
                <p key={idx} className="rks-body-p">
                  {item.beforeBold}
                  {item.bold && <strong>{item.bold}</strong>}
                  {item.afterBold}
                </p>
              ))}
            </div>

            {/* Offline Payment & Submit Payment Receipt Table */}
            <div id="submit-payment-receipt" className="rks-section">
              <div className="rks-offline-table">
                <div className="rks-offline-table__header">
                  {PARTNERSHIP_PAGE_META.offlineHeader}
                </div>
                <div className="rks-offline-grid">
                  {/* Col 1: Bank & International Giving Details */}
                  <div className="rks-offline-col">
                    <p className="rks-offline-block">
                      {PARTNERSHIP_OFFLINE_DETAILS.intro}
                      <br />
                      <strong>Bank details:</strong>
                      <br />
                      Bank Name: <strong>{PARTNERSHIP_OFFLINE_DETAILS.bankName}</strong>
                      <br />
                      Account Name: <strong>{PARTNERSHIP_OFFLINE_DETAILS.accountName}</strong>
                    </p>

                    <ul className="rks-offline-accounts">
                      {PARTNERSHIP_OFFLINE_DETAILS.gtbAccounts.map((acct) => (
                        <li key={acct.number} className="rks-offline-account-item">
                          <span>
                            {acct.label}: <strong>{acct.number}</strong>
                          </span>
                          <button
                            type="button"
                            className="rks-copy-btn"
                            onClick={() => handleCopy(acct.number)}
                          >
                            {copiedNumber === acct.number ? '✓ Copied' : 'Copy'}
                          </button>
                        </li>
                      ))}
                    </ul>

                    <p className="rks-offline-block">
                      <strong>Other Options for Giving:</strong>
                      <br />
                      {PARTNERSHIP_OFFLINE_DETAILS.otherOptions.map((opt) => (
                        <React.Fragment key={opt}>
                          {opt}
                          <br />
                        </React.Fragment>
                      ))}
                    </p>

                    <p className="rks-offline-block">
                      <strong>{PARTNERSHIP_OFFLINE_DETAILS.usaCanada.heading}</strong>
                      <br />
                      Zelle: {PARTNERSHIP_OFFLINE_DETAILS.usaCanada.zelle}
                      <br />
                      CashApp: {PARTNERSHIP_OFFLINE_DETAILS.usaCanada.cashApp}
                    </p>

                    <p className="rks-offline-block">
                      {PARTNERSHIP_OFFLINE_DETAILS.usaCanada.bankLabel}
                      <br />
                      {PARTNERSHIP_OFFLINE_DETAILS.usaCanada.bankName}
                      <br />
                      <strong>{PARTNERSHIP_OFFLINE_DETAILS.usaCanada.accountNumber}</strong>
                    </p>

                    <p className="rks-offline-block" style={{ marginBottom: 0 }}>
                      <strong>{PARTNERSHIP_OFFLINE_DETAILS.ghana.heading}</strong>
                      <br />
                      {PARTNERSHIP_OFFLINE_DETAILS.ghana.lines.map((line) => (
                        <React.Fragment key={line}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </p>
                  </div>

                  {/* Col 2: WPForms 5355 Submit Payment Receipt */}
                  <div className="rks-offline-col rks-offline-col--receipt">
                    <form className="rks-wpform" onSubmit={handleReceiptSubmit} noValidate>
                      <div className="rks-wpfield">
                        <label>
                          Name <span className="rks-req">*</span>
                        </label>
                        <div className="rks-name-grid">
                          <div>
                            <input
                              type="text"
                              required
                              value={rFirst}
                              onChange={(e) => setRFirst(e.target.value)}
                            />
                            <span className="rks-sublabel">First</span>
                          </div>
                          <div>
                            <input
                              type="text"
                              required
                              value={rLast}
                              onChange={(e) => setRLast(e.target.value)}
                            />
                            <span className="rks-sublabel">Last</span>
                          </div>
                        </div>
                      </div>

                      <div className="rks-wpfield">
                        <label htmlFor="rks-receipt-amount">
                          Amount Paid <span className="rks-req">*</span>
                        </label>
                        <input
                          id="rks-receipt-amount"
                          type="number"
                          min={0}
                          step="any"
                          required
                          value={rAmount}
                          onChange={(e) => setRAmount(e.target.value)}
                        />
                      </div>

                      <div className="rks-wpfield">
                        <label htmlFor="rks-receipt-comment">Comment or Message</label>
                        <textarea
                          id="rks-receipt-comment"
                          rows={3}
                          value={rComment}
                          onChange={(e) => setRComment(e.target.value)}
                        />
                      </div>

                      <div className="rks-wpfield">
                        <label htmlFor="rks-receipt-file">Upload Receipt/Teller</label>
                        <input
                          id="rks-receipt-file"
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                          onChange={(e) => setRFileName(e.target.files?.[0]?.name || '')}
                        />
                      </div>

                      {receiptStatus && (
                        <div
                          className={`rks-feedback ${
                            receiptStatus.type === 'error' ? 'rks-feedback--error' : ''
                          }`}
                          role="status"
                        >
                          {receiptStatus.text}
                        </div>
                      )}

                      <button type="submit" className="rks-wp-submit">
                        Submit
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (1/3): Partner Commitment Form + Paystack Make Payment */}
          <aside>
            <div id="partnership-registration" className="rks-sidebar-section">
              <h3 className="rks-h3">{PARTNERSHIP_PAGE_META.commitmentFormTitle}</h3>
              <p className="rks-form-desc">{PARTNERSHIP_PAGE_META.commitmentFormSubtitle}</p>

              <form className="rks-wpform" onSubmit={handleCommitmentSubmit} noValidate>
                <div className="rks-wpfield">
                  <label>
                    Name <span className="rks-req">*</span>
                  </label>
                  <div className="rks-name-grid">
                    <div>
                      <input
                        type="text"
                        required
                        value={pFirst}
                        onChange={(e) => setPFirst(e.target.value)}
                      />
                      <span className="rks-sublabel">First</span>
                    </div>
                    <div>
                      <input
                        type="text"
                        required
                        value={pLast}
                        onChange={(e) => setPLast(e.target.value)}
                      />
                      <span className="rks-sublabel">Last</span>
                    </div>
                  </div>
                </div>

                <div className="rks-wpfield">
                  <label htmlFor="rks-address">Address</label>
                  <textarea
                    id="rks-address"
                    rows={4}
                    value={pAddress}
                    onChange={(e) => setPAddress(e.target.value)}
                  />
                </div>

                <div className="rks-wpfield">
                  <label htmlFor="rks-phone">
                    Phone Number <span className="rks-req">*</span>
                  </label>
                  <div className="rks-phone-row">
                    <select
                      aria-label="Country code"
                      value={pPhoneCode}
                      onChange={(e) => setPPhoneCode(e.target.value)}
                    >
                      {PARTNERSHIP_PHONE_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code}
                        </option>
                      ))}
                    </select>
                    <input
                      id="rks-phone"
                      type="tel"
                      placeholder="0803 123 4567"
                      required
                      value={pPhone}
                      onChange={(e) => setPPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="rks-wpfield">
                  <label htmlFor="rks-email">Email</label>
                  <input
                    id="rks-email"
                    type="email"
                    value={pEmail}
                    onChange={(e) => setPEmail(e.target.value)}
                  />
                </div>

                <div className="rks-wpfield">
                  <label>
                    Currency (Please select where appropriate) <span className="rks-req">*</span>
                  </label>
                  <div className="rks-check-inline">
                    {PARTNERSHIP_CURRENCIES.map((cur) => (
                      <label key={cur} className="rks-check-label">
                        <input
                          type="checkbox"
                          checked={pCurrency === cur}
                          onChange={() => setPCurrency(cur)}
                        />
                        <span>{cur}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="rks-wpfield">
                  <label htmlFor="rks-frequency">
                    Frequency <span className="rks-req">*</span>
                  </label>
                  <select
                    id="rks-frequency"
                    required
                    value={pFrequency}
                    onChange={(e) => setPFrequency(e.target.value)}
                  >
                    {PARTNERSHIP_FREQUENCIES.map((freq) => (
                      <option key={freq} value={freq}>
                        {freq}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="rks-wpfield">
                  <label htmlFor="rks-start-date">
                    Select date of commencement <span className="rks-req">*</span>
                  </label>
                  <input
                    id="rks-start-date"
                    type="date"
                    required
                    value={pStartDate}
                    onChange={(e) => setPStartDate(e.target.value)}
                  />
                </div>

                <div className="rks-wpfield">
                  <label htmlFor="rks-amount">
                    Please Specify Amount <span className="rks-req">*</span>
                  </label>
                  <input
                    id="rks-amount"
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={pAmount}
                    onChange={(e) => setPAmount(e.target.value)}
                  />
                </div>

                <div className="rks-wpfield">
                  <label>Please select your preferred means of communication</label>
                  <div className="rks-check-stack">
                    {PARTNERSHIP_COMM_CHANNELS.map((channel) => (
                      <label key={channel} className="rks-check-label">
                        <input
                          type="checkbox"
                          checked={pComms.includes(channel)}
                          onChange={() => toggleCommChannel(channel)}
                        />
                        <span>{channel}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {commitmentStatus && (
                  <div
                    className={`rks-feedback ${
                      commitmentStatus.type === 'error' ? 'rks-feedback--error' : ''
                    }`}
                    role="status"
                  >
                    {commitmentStatus.text}
                  </div>
                )}

                <button type="submit" className="rks-wp-submit">
                  Submit
                </button>
              </form>
            </div>

            <hr className="rks-divider" />

            {/* Paystack Make Payment Form */}
            <div id="make-partnership-payment" className="rks-sidebar-section">
              <h1 className="rks-paystack-h1">{PARTNERSHIP_PAGE_META.paystackHeading}</h1>

              <form className="rks-paystack-form" onSubmit={handlePaystackSubmit} noValidate>
                <div className="rks-paystack-field">
                  <label htmlFor="rks-pay-name">
                    Full Name <span className="rks-req">*</span>
                  </label>
                  <input
                    id="rks-pay-name"
                    type="text"
                    placeholder="First & Last Name"
                    required
                    value={payName}
                    onChange={(e) => setPayName(e.target.value)}
                  />
                </div>

                <div className="rks-paystack-field">
                  <label htmlFor="rks-pay-email">
                    Email <span className="rks-req">*</span>
                  </label>
                  <input
                    id="rks-pay-email"
                    type="email"
                    placeholder="Enter Email Address"
                    required
                    value={payEmail}
                    onChange={(e) => setPayEmail(e.target.value)}
                  />
                </div>

                <div className="rks-paystack-field">
                  <label htmlFor="rks-pay-amount">
                    Amount (NGN) <span className="rks-req">*</span>
                  </label>
                  <input
                    id="rks-pay-amount"
                    type="number"
                    min={0}
                    step="any"
                    required
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                  />
                </div>

                <div className="rks-paystack-field">
                  <label htmlFor="rks-pay-phone">Enter Phone Number</label>
                  <input
                    id="rks-pay-phone"
                    type="tel"
                    placeholder="Enter Phone Number"
                    value={payPhone}
                    onChange={(e) => setPayPhone(e.target.value)}
                  />
                </div>

                <p className="rks-compulsory-note">
                  <span className="rks-req">*</span> are compulsory
                </p>

                <img
                  src={ASSETS.give.paystackLogos}
                  alt="Secured by Paystack — Mastercard, VISA, Verve"
                  className="rks-paystack-logos"
                />

                {payStatus && (
                  <div
                    className={`rks-feedback ${
                      payStatus.type === 'error' ? 'rks-feedback--error' : ''
                    }`}
                    role="status"
                  >
                    {payStatus.text}
                  </div>
                )}

                <div className="rks-paystack-actions">
                  <button type="submit" className="rks-paystack-btn rcn-paystack-btn--primary rks-paystack-btn--primary">
                    Pay
                  </button>
                  <button
                    type="button"
                    onClick={handlePaystackReset}
                    className="rks-paystack-btn rks-paystack-btn--secondary"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
