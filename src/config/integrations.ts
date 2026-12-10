/**
 * Third-Party Integrations Configuration
 *
 * The live Mariners Church website integrates with several external SaaS services.
 * Rather than fabricating backend calls or shipping hardcoded credentials, each
 * integration point is structured here with its exact provider, endpoint/portal URL,
 * and required environment variable(s) for production activation.
 */

export interface IntegrationSpec {
  id: string;
  provider: string;
  usedOn: string[];
  configured: boolean;
  requiredEnvVars: string[];
  externalUrl: string;
  notes: string;
}

export const INTEGRATIONS: Record<string, IntegrationSpec> = {
  pushpay: {
    id: 'pushpay',
    provider: 'Pushpay Giving Widget',
    usedOn: ['/give/'],
    configured: Boolean(import.meta.env.VITE_PUSHPAY_MERCHANT_KEY),
    requiredEnvVars: ['VITE_PUSHPAY_MERCHANT_KEY'],
    externalUrl: 'https://pushpay.com/g/marinerschurch',
    notes:
      'Set VITE_PUSHPAY_MERCHANT_KEY to embed the live Pushpay checkout iframe. Until configured, the local interactive giving calculator lets visitors choose amount, frequency, fund, and congregation and previews the handoff to Pushpay.',
  },
  engiven: {
    id: 'engiven',
    provider: 'Engiven Crypto & Stock Donations',
    usedOn: ['/give/'],
    configured: Boolean(import.meta.env.VITE_ENGIVEN_ORG_ID),
    requiredEnvVars: ['VITE_ENGIVEN_ORG_ID'],
    externalUrl: 'https://platform.engiven.com/',
    notes:
      'Set VITE_ENGIVEN_ORG_ID to connect the Donate Crypto and Donate Stock modal workflows directly to Engiven.',
  },
  rockRms: {
    id: 'rockRms',
    provider: 'Rock RMS (The Weekly Signup, My Mariners & Events)',
    usedOn: ['/the-weekly/', '/events/', 'Header Mega Menu'],
    configured: Boolean(import.meta.env.VITE_ROCK_RMS_API_URL),
    requiredEnvVars: ['VITE_ROCK_RMS_API_URL', 'VITE_ROCK_RMS_API_KEY'],
    externalUrl: 'https://members.marinerschurch.org/',
    notes:
      'Set VITE_ROCK_RMS_API_URL and VITE_ROCK_RMS_API_KEY to sync live Rock RMS events and newsletter subscriptions. Local interactive forms validate input and show clear configuration status.',
  },
  instagram: {
    id: 'instagram',
    provider: 'Smash Balloon / Instagram Graph API',
    usedOn: ['/'],
    configured: Boolean(import.meta.env.VITE_IG_ACCESS_TOKEN),
    requiredEnvVars: ['VITE_IG_ACCESS_TOKEN'],
    externalUrl: 'https://www.instagram.com/marinerschurch',
    notes:
      'Displays locally cached @marinerschurch feed assets by default. Set VITE_IG_ACCESS_TOKEN for real-time Instagram Graph API syncing.',
  },
  formilla: {
    id: 'formilla',
    provider: 'Formilla Live Chat',
    usedOn: ['Global'],
    configured: Boolean(import.meta.env.VITE_FORMILLA_GUID),
    requiredEnvVars: ['VITE_FORMILLA_GUID'],
    externalUrl: 'https://www.formilla.com/',
    notes: 'Set VITE_FORMILLA_GUID to load the live Formilla chat script.',
  },
  youtube: {
    id: 'youtube',
    provider: 'YouTube Data API v3 (Remnant Christian Network Warri)',
    usedOn: ['/messages/', '/sermon-series/', '/video-messages/', '/youtube-channel/'],
    configured: Boolean(import.meta.env.VITE_YOUTUBE_API_KEY),
    requiredEnvVars: ['VITE_YOUTUBE_API_KEY'],
    externalUrl: 'https://www.youtube.com/@RCNWarri',
    notes:
      'Plays live YouTube embeds via youtube-nocookie.com out of the box with the verified RCN Warri catalog. Set VITE_YOUTUBE_API_KEY to dynamically refresh live channel stats, uploads pagination, and playlist contents from channel UCUwCctBgA9V-nbnBbCOVejQ.',
  },
  spotify: {
    id: 'spotify',
    provider: 'Spotify Show Embed (RCN Warri Audio Messages)',
    usedOn: ['/messages/', '/audio-messages/'],
    configured: true,
    requiredEnvVars: [],
    externalUrl: 'https://open.spotify.com/show/26DFzV4935wfMjTPkWmkOt',
    notes: 'Live embedded Spotify show player for RCN Warri audio teachings.',
  },
  telegram: {
    id: 'telegram',
    provider: 'Telegram Audio Messages Channel (@RCNWarri_Messages)',
    usedOn: ['/messages/', '/audio-messages/'],
    configured: true,
    requiredEnvVars: [],
    externalUrl: 'https://t.me/RCNWarri_Messages',
    notes: 'Official RCN Warri Telegram channel for downloadable audio sermons.',
  },
  mixlr: {
    id: 'mixlr',
    provider: 'Mixlr Live Audio Stream',
    usedOn: ['/messages/', '/audio-messages/', '/mixlr/'],
    configured: true,
    requiredEnvVars: [],
    externalUrl: 'https://mixlr.com/rcnwarri',
    notes: 'Live audio broadcast stream for RCN Warri services and prayer vigils.',
  },
  paystack: {
    id: 'paystack',
    provider: 'Paystack Online Payments (RCN Warri Giving & Partnership)',
    usedOn: ['/give/', '/paystack-give/', '/partner-with-us/', '/make-partnership-payment/'],
    configured: Boolean(import.meta.env.VITE_PAYSTACK_PUBLIC_KEY),
    requiredEnvVars: ['VITE_PAYSTACK_PUBLIC_KEY'],
    externalUrl: 'https://rcnwarri.org/paystack-give/',
    notes:
      'Set VITE_PAYSTACK_PUBLIC_KEY in your environment to launch live Paystack inline checkout. Until configured, the forms validate all required fields and provide a clean payment confirmation and direct bank transfer fallback.',
  },
};
