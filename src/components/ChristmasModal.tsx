import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

const STORAGE_KEY = 'rcn_announcement_popup_dismissed_v2';

export const ChristmasModal: React.FC = () => {
  const { cms } = useCms();
  const { popup } = cms.announcements;
  const [open, setOpen] = useState(false);

  const popupSignature = `${popup.title}|${popup.dates}|${popup.ctaTo}`;

  useEffect(() => {
    if (!popup.enabled) {
      setOpen(false);
      return;
    }

    if (popup.showOncePerSession) {
      try {
        if (sessionStorage.getItem(STORAGE_KEY) === popupSignature) return;
      } catch {
        // continue
      }
    }

    const timer = window.setTimeout(() => setOpen(true), 600);
    return () => window.clearTimeout(timer);
  }, [popup.enabled, popup.showOncePerSession, popupSignature]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    if (popup.showOncePerSession) {
      try {
        sessionStorage.setItem(STORAGE_KEY, popupSignature);
      } catch {
        // ignore
      }
    }
  };

  if (!open || !popup.enabled) return null;

  const isExternal = /^https?:\/\//i.test(popup.ctaTo || '');
  const heroInner = (
    <>
      {popup.image && (
        <img
          src={popup.image}
          alt=""
          aria-hidden="true"
          className="mc-christmas-modal__bg"
        />
      )}
      {popup.eyebrow && <div className="mc-christmas-modal__eyebrow">{popup.eyebrow}</div>}
      <h2 className="mc-christmas-modal__title">{popup.title}</h2>
      {popup.subtitle && <div className="mc-christmas-modal__sub">{popup.subtitle}</div>}
      {popup.dates && <div className="mc-christmas-modal__dates">{popup.dates}</div>}
      {popup.ctaLabel && <span className="mc-christmas-modal__pill">{popup.ctaLabel}</span>}
      {popup.caption && <p className="mc-christmas-modal__caption">{popup.caption}</p>}
    </>
  );

  const modalNode = (
    <div
      className="mc-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={popup.title || 'Church Announcement'}
      onClick={handleClose}
    >
      <div className="mc-christmas-modal" onClick={(e) => e.stopPropagation()}>
        {isExternal ? (
          <a
            href={popup.ctaTo || '/'}
            target="_blank"
            rel="noopener noreferrer"
            className="mc-christmas-modal__hero"
            onClick={handleClose}
          >
            {heroInner}
          </a>
        ) : (
          <Link to={popup.ctaTo || '/'} className="mc-christmas-modal__hero" onClick={handleClose}>
            {heroInner}
          </Link>
        )}
        <div className="mc-christmas-modal__bar">
          <button
            type="button"
            className="mc-christmas-modal__close"
            aria-label="Close announcement popup"
            onClick={handleClose}
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(modalNode, document.body) : modalNode;
};
