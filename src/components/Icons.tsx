import React from 'react';
import { ASSETS } from '../data/assets';
import { useCms } from '../context/CmsContext';

/**
 * Remnant Christian Network Warri Logo (transparent background)
 * Automatically supports light (dark-background) and dark (light-background) variants
 * and live swaps from Website Admin -> Images.
 */
export const MarinersLogo: React.FC<{ className?: string; variant?: 'light' | 'dark' }> = ({
  className,
  variant = 'light',
}) => {
  let logoLight: string = ASSETS.shared.logoLight;
  let logoDark: string = ASSETS.shared.logoDark;
  try {
    const { cms } = useCms();
    if (cms.imageSlots.logoLight) logoLight = cms.imageSlots.logoLight;
    if (cms.imageSlots.logoDark) logoDark = cms.imageSlots.logoDark;
  } catch {
    // Allow rendering outside CmsProvider if ever needed
  }

  return (
    <img
      src={variant === 'dark' ? logoDark : logoLight}
      alt="Remnant Christian Network Warri"
      className={className ? `brand-logo-img ${className}` : 'brand-logo-img'}
      draggable={false}
    />
  );
};

export const ChevronDownIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 12 8" fill="none" className={className} width="10" height="7" aria-hidden="true">
    <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const PlayTriangleIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 14 16" fill="currentColor" className={className} width="14" height="16" aria-hidden="true">
    <path d="M1.2 0.7L13.2 8L1.2 15.3V0.7Z" />
  </svg>
);

export const MapPinIcon: React.FC = () => (
  <svg viewBox="0 0 16 20" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="17" aria-hidden="true">
    <path d="M8 18.5S14 12.8 14 7.5A6 6 0 1 0 2 7.5C2 12.8 8 18.5 8 18.5Z" />
    <circle cx="8" cy="7.5" r="2.2" />
  </svg>
);

export const ClockIcon: React.FC = () => (
  <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" width="15" height="15" aria-hidden="true">
    <circle cx="9" cy="9" r="7.5" />
    <path d="M9 4.8V9.2L12 10.8" strokeLinecap="round" />
  </svg>
);

export const InstagramIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
    <circle cx="12" cy="12" r="4.3" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const FacebookIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
  </svg>
);

export const YouTubeIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
    <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.5 2.5 0 0 0-1.76 1.77C2 8.77 2 12 2 12s0 3.23.42 4.81a2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77C22 15.23 22 12 22 12s0-3.23-.42-4.81zM10 15V9l5.2 3-5.2 3z" />
  </svg>
);

export const PodcastIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-4.4 18.98l.65-1.9A8 8 0 1 1 15.75 19.08l.65 1.9A10 10 0 0 0 12 2zm0 4a6 6 0 0 0-3.2 11.08l.66-1.88a4 4 0 1 1 5.08 0l.66 1.88A6 6 0 0 0 12 6zm0 4a2 2 0 0 0-1.15 3.63l-.85 7.37h4l-.85-7.37A2 2 0 0 0 12 10z" />
  </svg>
);

export const SearchIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20" aria-hidden="true">
    <circle cx="11" cy="11" r="7.5" />
    <path d="M20 20L16.5 16.5" strokeLinecap="round" />
  </svg>
);

export const CarouselBadgeIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
    <rect x="3" y="7" width="13" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
  </svg>
);

export const HeaderSearchIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.75" />
    <path d="M15.6 15.6L20.5 20.5" />
  </svg>
);

export const HeaderGiveIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.95" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 20.4l-7.2-6.9A4.85 4.85 0 0 1 11.7 6.7L12 7l.3-.3a4.85 4.85 0 0 1 6.9 6.8L12 20.4z" />
    <path d="M12 7l-2.6 2.6a1.5 1.5 0 0 0 2.1 2.1l1.2-1.2 3.1 3.1" />
    <path d="M14.3 15.1l-1.5-1.5" />
    <path d="M12.6 16.8l-1.3-1.3" />
  </svg>
);

export const HeaderLocationIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21s-6.5-5.6-6.5-10.7a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21z" />
    <circle cx="12" cy="10.2" r="2.4" />
  </svg>
);

export const HeaderProfileIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" />
    <circle cx="12" cy="9.4" r="3" />
    <path d="M6.3 18.6a6.4 6.4 0 0 1 11.4 0" />
  </svg>
);

export const HeaderProgramsIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3.5" y="4.8" width="17" height="15.7" rx="2.6" />
    <path d="M8 2.8v3.6" />
    <path d="M16 2.8v3.6" />
    <path d="M3.5 9.8h17" />
    <path d="M8.5 14h2.2" />
    <path d="M13.3 14h2.2" />
    <path d="M8.5 17.3h2.2" />
  </svg>
);

export const HeaderMessagesIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.05" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" />
    <path d="M10.1 8.55L15.85 12L10.1 15.45V8.55Z" fill="currentColor" stroke="none" />
  </svg>
);

export const HeaderMenuIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" aria-hidden="true">
    <line x1="4" y1="6.5" x2="20" y2="6.5" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17.5" x2="20" y2="17.5" />
  </svg>
);
