import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const STORAGE_KEY = 'mc_cookie_dismissed';

export const CookieBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div className="cookie-bar" role="region" aria-label="Cookie Notification">
      <div className="cookie-bar__container">
        <h5 className="cookie-bar__title">Cookie Notification</h5>
        <p className="cookie-bar__text">
          Like most websites, Mariners Church uses cookies to help manage website and user data.
          Click to learn more in our privacy policy.
          <Link to="/privacy-policy/" className="cookie-bar__link">
            Learn More
          </Link>
        </p>
        <button
          type="button"
          className="cookie-bar__close"
          aria-label="Close cookie notification"
          onClick={dismiss}
        >
          ×
        </button>
      </div>
    </div>
  );
};
