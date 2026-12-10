import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ViewOnMapProps {
  locationName?: string;
  address?: string;
  mapImageUrl?: string;
  className?: string;
}

const MapFoldIcon: React.FC = () => (
  <svg
    viewBox="0 0 576 512"
    fill="currentColor"
    className="view-on-map__icon"
    aria-hidden="true"
  >
    <path d="M384 476.1L192 421.2V35.9L384 90.8V476.1zm32-1.2V88.4L543.1 37.5c15.8-6.3 32.9 5.3 32.9 22.3V394.6c0 9.8-6 18.6-15.1 22.3L416 474.8zM15.1 95.1L160 37.2V423.6L32.9 474.5C17.1 480.8 0 469.2 0 452.2V117.4c0-9.8 6-18.6 15.1-22.3z" />
  </svg>
);

const CloseXIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={3}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="view-on-map__close-icon"
    aria-hidden="true"
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const SpinnerIcon: React.FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.2}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="view-on-map__spinner"
    aria-hidden="true"
  >
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export const ViewOnMap: React.FC<ViewOnMapProps> = ({
  locationName = 'The Refinery',
  address = 'The Refinery Remnant Christian Network Warri, Okpaka Junction, off DSC Expressway, Okpaka, Warri, Delta State, Nigeria',
  mapImageUrl = '/assets/events/event-1.jpg',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [isDark, setIsDark] = useState(
    () => typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark'
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
    };
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const toggleOpen = () => {
    setIsOpen((prev) => {
      if (prev) setIsMapLoaded(false);
      return !prev;
    });
  };

  const springConfig = {
    type: 'spring' as const,
    stiffness: 400,
    damping: 30,
    mass: 0.8,
  };

  const publicMapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    address
  )}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <div className={`view-on-map ${className}`.trim()}>
      <div className="view-on-map__stage">
        <AnimatePresence mode="popLayout">
          {!isOpen ? (
            /* --- PILL BUTTON --- */
            <motion.button
              key="button"
              type="button"
              layoutId="map-container"
              onClick={toggleOpen}
              className="view-on-map__pill"
              style={{ width: 180, height: 52, borderRadius: 26 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={springConfig}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`View ${locationName} on Map`}
            >
              <motion.div
                layoutId="map-bg"
                className="view-on-map__pill-bg"
                style={{
                  backgroundImage: `url(${mapImageUrl})`,
                }}
              />
              <motion.div className="view-on-map__pill-content">
                <MapFoldIcon />
                <span className="view-on-map__pill-label">View on Map</span>
              </motion.div>
            </motion.button>
          ) : (
            /* --- EXPANDED MAP --- */
            <motion.div
              key="map"
              layoutId="map-container"
              className="view-on-map__card"
              style={{ borderRadius: 32 }}
              transition={springConfig}
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.15 }}
                className="view-on-map__iframe-wrap"
              >
                <iframe
                  title={`Google Map for ${locationName}`}
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: isDark
                      ? 'invert(90%) hue-rotate(180deg)'
                      : 'invert(15%) hue-rotate(180deg)',
                  }}
                  src={publicMapUrl}
                  allowFullScreen
                  onLoad={() => setIsMapLoaded(true)}
                  className={`view-on-map__iframe${isMapLoaded ? ' is-loaded' : ''}`}
                />
              </motion.div>

              {!isMapLoaded && (
                <div className="view-on-map__loader" aria-label="Loading map">
                  <SpinnerIcon />
                </div>
              )}

              {/* CLOSE BUTTON */}
              <motion.button
                type="button"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={toggleOpen}
                className="view-on-map__close"
                aria-label="Close map"
              >
                <CloseXIcon />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
