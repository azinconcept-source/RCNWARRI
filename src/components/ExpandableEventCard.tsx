import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';

export interface ExpandableCardProps {
  imageSrc?: string;
  title?: string;
  description?: string;
  content?: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
  onBeforeOpen?: () => boolean;
  cardClassName?: string;
  hidePreviewText?: boolean;
}

export default function ExpandableEventCard({
  imageSrc = 'https://assets.watermelon.sh/event.avif',
  title = 'Neon Nights Festival',
  description = 'Experience the ultimate electronic music festival with top DJs and immersive visual arts.',
  content,
  onOpenChange,
  onBeforeOpen,
  cardClassName,
  hidePreviewText = false,
}: ExpandableCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  const setOpen = (next: boolean) => {
    setIsOpen(next);
    onOpenChange?.(next);
  };

  const handleActivate = () => {
    if (onBeforeOpen && onBeforeOpen() === false) return;
    setOpen(true);
  };

  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    document.body.classList.add('exp-modal-open');

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.classList.remove('exp-modal-open');
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="exp-event-modal" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setOpen(false)}
            className="exp-event-modal__backdrop"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="exp-event-modal__panel"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label={`Close ${title}`}
              onClick={() => setOpen(false)}
              className="exp-event-modal__close"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="exp-event-modal__media">
              <img src={imageSrc} alt={title} className="exp-event-modal__img" />
            </div>

            <div className="exp-event-modal__body">
              <h3 className="exp-event-modal__title">{title}</h3>
              <p className="exp-event-modal__desc">{description}</p>
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.22, delay: 0.05 }}
                className="exp-event-modal__content"
              >
                {content || (
                  <div className="exp-event-modal__details">
                    <p>
                      Join us for an unforgettable gathering of worship, Word ministry, and
                      fellowship.
                    </p>
                    <h4>Event Details:</h4>
                    <ul>
                      <li>Dates: August 15-17, 2026</li>
                      <li>Location: Downtown Arena</li>
                      <li>Open to everyone</li>
                    </ul>
                    <button type="button" className="exp-event-modal__cta">
                      Get Tickets
                    </button>
                  </div>
                )}
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <div
        role="button"
        tabIndex={0}
        aria-label={title}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={handleActivate}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleActivate();
          }
        }}
        className={[
          'exp-event-card',
          hidePreviewText ? 'exp-event-card--image-only' : '',
          cardClassName || '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div
          className={
            hidePreviewText
              ? 'exp-event-card__media exp-event-card__media--full'
              : 'exp-event-card__media'
          }
        >
          <img src={imageSrc} alt={title} className="exp-event-card__img" />
        </div>
        {!hidePreviewText && (
          <div className="exp-event-card__body">
            <h3 className="exp-event-card__title">{title}</h3>
            <p className="exp-event-card__desc">{description}</p>
          </div>
        )}
      </div>

      {typeof document !== 'undefined' ? createPortal(modalContent, document.body) : null}
    </>
  );
}
