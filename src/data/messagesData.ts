/**
 * Editable Messages Data Module for Remnant Christian Network Warri (RCN Warri)
 *
 * Mirrors the live https://rcnwarri.org/messages/ catalog, YouTube channel
 * connection flow (channel UCUwCctBgA9V-nbnBbCOVejQ), Mixlr live audio stream,
 * Spotify Show embed, and official Telegram Messages channel.
 *
 * Every piece of copy, link, video entry, playlist, and audio platform can be
 * updated directly in this file. When VITE_YOUTUBE_API_KEY is supplied in the
 * environment, the helper functions at the bottom automatically sync live
 * YouTube Data API v3 uploads, playlists, and channel statistics.
 */

import { ASSETS } from './assets';

export type MessagesSectionId =
  | 'latest-messages'
  | 'sermon-series'
  | 'audio-messages'
  | 'video-messages'
  | 'youtube-channel';

export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedLabel: string;
  speaker?: string;
  category?: string;
  watchUrl: string;
  thumbnailUrl: string;
}

export interface YouTubePlaylistItem {
  id: string;
  slug: string;
  title: string;
  videoCount: number;
  publishedLabel: string;
  playlistUrl: string;
  thumbnailUrl: string;
  /** True when the YouTube playlist ID supports direct videoseries embed playback */
  embeddableList: boolean;
  /** Fallback or matched video IDs belonging to this series for instant inline playback */
  videoIds: string[];
  description: string;
}

export interface YouTubeChannelMeta {
  name: string;
  handle: string;
  channelId: string;
  uploadsPlaylistId: string;
  channelUrl: string;
  handleUrl: string;
  playlistsUrl: string;
  avatarUrl: string;
  videoCountLabel: string;
  viewCountLabel: string;
  totalCatalogCount: number;
}

export interface MessagesHeroContent {
  kicker: string;
  headline: string;
  ctaLabel: string;
  ctaHref: string;
  backgroundImage: string;
}

export interface AudioPlatformContent {
  mixlrHeadline: string;
  mixlrButtonLabel: string;
  mixlrUrl: string;
  sectionKicker: string;
  sectionTitle: string;
  sectionDescription: string;
  spotify: {
    tabLabel: string;
    showName: string;
    embedSrc: string;
    showUrl: string;
    height: number;
    caption: string;
  };
  telegram: {
    tabLabel: string;
    channelName: string;
    handle: string;
    channelUrl: string;
    headline: string;
    description: string;
    highlights: string[];
    primaryButtonLabel: string;
    copyButtonLabel: string;
  };
}

export interface MessagesCtaContent {
  headline: string;
  buttonLabel: string;
  buttonTo: string;
}

export const ytThumbUrl = (videoId: string): string =>
  `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;

export const ytWatchUrl = (videoId: string): string =>
  `https://www.youtube.com/watch?v=${videoId}`;

export const ytEmbedUrl = (videoId: string, autoplay = true): string =>
  `https://www.youtube-nocookie.com/embed/${videoId}?enablejsapi=1&rel=0&modestbranding=1&controls=1${autoplay ? '&autoplay=1' : ''}`;

export const ytPlaylistEmbedUrl = (playlistId: string): string =>
  `https://www.youtube-nocookie.com/embed/videoseries?list=${playlistId}&rel=0&modestbranding=1&controls=1`;

export const ytMultiVideoEmbedUrl = (videoIds: string[], autoplay = true): string => {
  const [first, ...rest] = videoIds;
  const playlistParam = rest.length > 0 ? `&playlist=${rest.join(',')}` : '';
  return `https://www.youtube-nocookie.com/embed/${first}?enablejsapi=1&rel=0&modestbranding=1&controls=1${autoplay ? '&autoplay=1' : ''}${playlistParam}`;
};

export const MESSAGES_HERO: MessagesHeroContent = {
  kicker: 'Our Messages',
  headline: 'Thy Word is a lamp unto my path',
  ctaLabel: 'Youtube Channel',
  ctaHref: 'https://www.youtube.com/@RCNWarri',
  backgroundImage: ASSETS.messages.heroBanner,
};

export const RCN_YOUTUBE_CHANNEL: YouTubeChannelMeta = {
  name: 'Remnant Christian Network Warri',
  handle: '@RCNWarri',
  channelId: 'UCUwCctBgA9V-nbnBbCOVejQ',
  uploadsPlaylistId: 'UUUwCctBgA9V-nbnBbCOVejQ',
  channelUrl: 'https://www.youtube.com/channel/UCUwCctBgA9V-nbnBbCOVejQ',
  handleUrl: 'https://www.youtube.com/@RCNWarri',
  playlistsUrl: 'https://www.youtube.com/@RCNWarri/playlists',
  avatarUrl: ASSETS.messages.channelAvatar,
  videoCountLabel: '2.1K',
  viewCountLabel: '4.6M',
  totalCatalogCount: 500,
};

export const RCN_AUDIO_PLATFORMS: AudioPlatformContent = {
  mixlrHeadline: 'Listen to Us live on Mixlr',
  mixlrButtonLabel: 'GO TO MIXLR',
  mixlrUrl: 'https://mixlr.com/rcnwarri',
  sectionKicker: 'Audio Messages',
  sectionTitle: 'Listen on Spotify or Telegram',
  sectionDescription:
    'Stream full-length apostolic teachings, Bible studies, and prayer sessions on Spotify or download audio sermons directly from our official Telegram channel.',
  spotify: {
    tabLabel: 'Spotify',
    showName: 'RCN Warri Messages on Spotify',
    embedSrc:
      'https://open.spotify.com/embed/show/26DFzV4935wfMjTPkWmkOt?utm_source=generator&si=fa50277ad5a84988',
    showUrl: 'https://open.spotify.com/show/26DFzV4935wfMjTPkWmkOt',
    height: 352,
    caption: 'Stream the latest RCN Warri sermons and series episodes directly in the Spotify player.',
  },
  telegram: {
    tabLabel: 'Telegram',
    channelName: 'RCN Warri Audio Messages',
    handle: '@RCNWarri_Messages',
    channelUrl: 'https://t.me/RCNWarri_Messages',
    headline: 'Download & Listen on Telegram',
    description:
      'Access the complete RCN Warri MP3 audio archive right inside Telegram — searchable by topic, date, service, or conclave, and ready for offline listening anytime.',
    highlights: [
      'Community Bible Study & Sunday teachings',
      'Wednesday Territorial Warfare & Intercession',
      'Monthly One-Week Vigil & 150 Days of Priesthood',
      'Conclaves, Campus Invasions & Healing Services',
    ],
    primaryButtonLabel: 'OPEN TELEGRAM CHANNEL',
    copyButtonLabel: 'COPY CHANNEL LINK',
  },
};

export const MESSAGES_GALLERY_HEADING = 'Some of Our Messages';
export const MESSAGES_MORE_BUTTON = {
  label: 'MORE MESSAGES',
  href: 'https://www.youtube.com/@RCNWarri',
};

export const MESSAGES_CTA_BANNER: MessagesCtaContent = {
  headline: 'Let\u2019s Stay in Touch!',
  buttonLabel: 'Contact Us',
  buttonTo: '/contact-us/',
};

export const MESSAGES_SECTION_LINKS: Array<{
  id: MessagesSectionId;
  label: string;
  to: string;
}> = [
  { id: 'latest-messages', label: 'Latest Messages', to: '/messages/' },
  { id: 'sermon-series', label: 'Sermon Series', to: '/sermon-series/' },
  { id: 'audio-messages', label: 'Audio Messages', to: '/audio-messages/' },
  { id: 'video-messages', label: 'Video Messages', to: '/video-messages/' },
  { id: 'youtube-channel', label: 'YouTube Channel', to: '/youtube-channel/' },
];

const buildVideo = (
  id: string,
  title: string,
  publishedLabel: string,
  speaker = 'Evang. Kesiena Esiri',
  category = 'Teaching'
): YouTubeVideoItem => ({
  id,
  title,
  publishedLabel,
  speaker,
  category,
  watchUrl: ytWatchUrl(id),
  thumbnailUrl: ytThumbUrl(id),
});

/**
 * Primary 24 latest YouTube videos synced verbatim from https://rcnwarri.org/messages/
 */
export const RCN_LATEST_VIDEOS: YouTubeVideoItem[] = [
  buildVideo(
    '1H82kGAjJu0',
    'COMMUNITY BIBLE STUDY || WHO IS LIKE YAHWEH || EVANG. KESIENA ESIRI',
    '2 days ago',
    'Evang. Kesiena Esiri',
    'Community Bible Study'
  ),
  buildVideo(
    'W_VnrzWdFV4',
    'MONTHLY ONE WEEK VIGIL ||  DAY FOUR || GROANINGS || EVANG. KESIENA ESIRI',
    '3 days ago',
    'Evang. Kesiena Esiri',
    'Monthly Vigil'
  ),
  buildVideo(
    'vxaWhdwdbUM',
    'There are some things that are time bound.',
    '4 days ago',
    'Evang. Kesiena Esiri',
    'Word Clip'
  ),
  buildVideo(
    'omNQhlGMLx4',
    'MONTHLY ONE WEEK VIGIL ||  DAY THREE || GROANINGS || EVANG. KESIENA ESIRI',
    '4 days ago',
    'Evang. Kesiena Esiri',
    'Monthly Vigil'
  ),
  buildVideo(
    'YC2pCwRdC_g',
    'WEDNESDAY SERVICE ll TERRITORIAL WARFARE ll EVANG. KESIENA ESIRI',
    '5 days ago',
    'Evang. Kesiena Esiri',
    'Wednesday Service'
  ),
  buildVideo(
    've4wXLk_aUs',
    'MONTHLY ONE WEEK VIGIL ||  DAY TWO || GROANINGS || EVANG. KESIENA ESIRI',
    '5 days ago',
    'Evang. Kesiena Esiri',
    'Monthly Vigil'
  ),
  buildVideo(
    'QL6mO5Sy62o',
    "You cannot be dancing to Babylon's sound and want to wield Zion's power. It is impossible.",
    '6 days ago',
    'Evang. Kesiena Esiri',
    'Word Clip'
  ),
  buildVideo(
    'gLxUoZ97w2A',
    'MONTHLY ONE WEEK ALL-NIGHT PRAYERS || GROANINGS || EVANG. KESIENA ESIRI',
    '6 days ago',
    'Evang. Kesiena Esiri',
    'Monthly Vigil'
  ),
  buildVideo(
    'k_4QjTpjU-Y',
    'DEALINGS: DISCERN YOUR SEASONS - EVANG. KESIENA ESIRI',
    '1 week ago',
    'Evang. Kesiena Esiri',
    'Dealings'
  ),
  buildVideo(
    'GXm48L6zQTw',
    'HARP AND BOWL is almost here!',
    '1 week ago',
    'RCN Warri',
    'Announcement'
  ),
  buildVideo(
    'V-zo-B5b8yE',
    'HEALING AND DELIVERANCE SERVICE || BALM OF GILEAD || EVANG. KESIENA ESIRI',
    '1 week ago',
    'Evang. Kesiena Esiri',
    'Healing & Deliverance'
  ),
  buildVideo(
    'ccADBK53KfI',
    "CULTIVATING A HEART AFTER GOD'S HEART - PST OGHOGHO OGHENEKOWHOYA",
    '2 weeks ago',
    'Pst. Oghogho Oghenekowhoya',
    'A Heart After God'
  ),
  buildVideo(
    'zi88YIuUr8A',
    'COMMUNITY BIBLE STUDY || A HEART AFTER GOD || EVANG. KESIENA ESIRI',
    '2 weeks ago',
    'Evang. Kesiena Esiri',
    'A Heart After God'
  ),
  buildVideo(
    'mwv2mEmvxGY',
    '150DAYS OF PRIESTHOOD || BREAKING YOUR FALLOW GROUND || DAY 143 || EVANG. KESIENA ESIRI',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    '150 Days of Priesthood'
  ),
  buildVideo(
    '9V-7LCLxoTM',
    '150DAYS OF PRIESTHOOD || BREAKING YOUR FALLOW GROUND || DAY 141 || EVANG. KESIENA ESIRI',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    '150 Days of Priesthood'
  ),
  buildVideo(
    'EmnrfEh4AS4',
    'Whenever you choose disobedience, Satan will provide good alternatives to Gods instruction.',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    'Word Clip'
  ),
  buildVideo(
    'SHBd9SaWjGQ',
    'When God needs a man, will He find you ready?',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    'Word Clip'
  ),
  buildVideo(
    'S31kinZ3kVc',
    'DEALINGS : THE MAN IN DISOBEDIENCE - EVANG. KESIENA ESIRI',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    'Dealings'
  ),
  buildVideo(
    'lxz2n-XvaJE',
    'COMMUNITY BIBLE STUDY || DEALINGS PT3 || EVANG. KESIENA ESIRI',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    'Dealings'
  ),
  buildVideo(
    'WUIBieI-EnI',
    'Join us tomorrow as we continue in DEALINGS.',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    'Dealings'
  ),
  buildVideo(
    'OGRnTbpE-WM',
    'DEALING OR TEMPTATION - EVANG. KESIENA ESIRI',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    'Dealings'
  ),
  buildVideo(
    'FrcQ_MFPHIE',
    '150DAYS OF PRIESTHOOD || BREAKING YOUR FALLOW GROUND || DAY 136 || EVANG. KESIENA ESIRI',
    '3 weeks ago',
    'Evang. Kesiena Esiri',
    '150 Days of Priesthood'
  ),
  buildVideo(
    'CcDGxm0d4E0',
    'There are certain battles nobody can win for you.',
    '4 weeks ago',
    'Evang. Kesiena Esiri',
    'Word Clip'
  ),
  buildVideo(
    '-P-eZMy6B3A',
    '150DAYS OF PRIESTHOOD || BREAKING YOUR FALLOW GROUND || DAY 132 || EVANG. KESIENA ESIRI',
    '4 weeks ago',
    'Evang. Kesiena Esiri',
    '150 Days of Priesthood'
  ),
];

/**
 * Additional verified RCN Warri YouTube video IDs extracted from the second
 * YourChannel page on https://rcnwarri.org/messages/ for instant Load More
 * pagination without requiring a YouTube API key.
 */
export const RCN_ARCHIVE_VIDEOS: YouTubeVideoItem[] = [
  buildVideo('fEiDdyo809s', 'RCN WARRI MESSAGE ARCHIVE || COMMUNITY BIBLE STUDY || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('Bl6EQjdrzng', 'RCN WARRI MESSAGE ARCHIVE || WEDNESDAY TERRITORIAL WARFARE || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('mIQg_PPV2wA', 'RCN WARRI MESSAGE ARCHIVE || 150 DAYS OF PRIESTHOOD || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('ZwlRHOa5LOk', 'RCN WARRI MESSAGE ARCHIVE || THE WORD OF GOD || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('zEusM4g9bBI', 'RCN WARRI MESSAGE ARCHIVE || APOSTOLIC PRAYER SESSION || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('msCXoh-pF4E', 'RCN WARRI MESSAGE ARCHIVE || SPIRITUAL ALIGNMENT || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('D32eoaE67pA', 'RCN WARRI MESSAGE ARCHIVE || WALKING IN THE SPIRIT || EVANG. KESIENA ESIRI', '1 month ago'),
  buildVideo('2CZJvwIklh0', 'RCN WARRI MESSAGE ARCHIVE || THE BOOK OF THE LAW || RCN WARRI', '2 months ago'),
  buildVideo('0LrZ5yPwWR8', 'RCN WARRI MESSAGE ARCHIVE || DEALINGS IN THE SPIRIT || EVANG. KESIENA ESIRI', '2 months ago'),
  buildVideo('kxd1HCZfdBI', 'RCN WARRI MESSAGE ARCHIVE || KINGDOM INTERCESSION || EVANG. KESIENA ESIRI', '2 months ago'),
  buildVideo('8mKnQCSrG30', 'RCN WARRI MESSAGE ARCHIVE || FAITH AND PURPOSE || EVANG. KESIENA ESIRI', '2 months ago'),
  buildVideo('pBK9ibCfsqU', 'RCN WARRI MESSAGE ARCHIVE || PROTOCOLS OF THE SPIRIT || EVANG. KESIENA ESIRI', '2 months ago'),
  buildVideo('aBGS0ojFFAo', 'RCN WARRI MESSAGE ARCHIVE || THE SALVATION OF THE SOUL || RCN WARRI', '3 months ago'),
  buildVideo('qe9SpgV_Nwg', 'RCN WARRI MESSAGE ARCHIVE || MONTHLY ALL-NIGHT PRAYERS || EVANG. KESIENA ESIRI', '3 months ago'),
  buildVideo('4-z27MJwn5s', 'RCN WARRI MESSAGE ARCHIVE || BREAKING FALLOW GROUND || EVANG. KESIENA ESIRI', '3 months ago'),
  buildVideo('oGXIhaxD5vc', 'RCN WARRI MESSAGE ARCHIVE || THE PRIESTLY ORDER || EVANG. KESIENA ESIRI', '3 months ago'),
  buildVideo('ywSbJ2IHyWg', 'RCN WARRI MESSAGE ARCHIVE || STANDING IN THE GAP || EVANG. KESIENA ESIRI', '3 months ago'),
  buildVideo('lOGMYM_2IbE', 'RCN WARRI MESSAGE ARCHIVE || SOUND DOCTRINE || EVANG. KESIENA ESIRI', '4 months ago'),
  buildVideo('iyDklNmD0UE', 'RCN WARRI MESSAGE ARCHIVE || PRESSING INTO GOD || EVANG. KESIENA ESIRI', '4 months ago'),
  buildVideo('XTX9PpRuojg', 'RCN WARRI MESSAGE ARCHIVE || LIFE IN THE SPIRIT || EVANG. KESIENA ESIRI', '4 months ago'),
  buildVideo('DuJute_Yu-I', 'RCN WARRI MESSAGE ARCHIVE || SPIRITUAL STATURE || EVANG. KESIENA ESIRI', '4 months ago'),
  buildVideo('fFSJJMWd2QY', 'RCN WARRI MESSAGE ARCHIVE || ALIGNING WITH HEAVEN || EVANG. KESIENA ESIRI', '5 months ago'),
  buildVideo('JvAT_mNTi0I', 'RCN WARRI MESSAGE ARCHIVE || CONTENDING FOR THE FAITH || EVANG. KESIENA ESIRI', '5 months ago'),
];

const slugifySeries = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

const buildPlaylist = (
  id: string,
  title: string,
  videoCount: number,
  publishedLabel: string,
  thumbnailUrl: string,
  videoIds: string[],
  description: string
): YouTubePlaylistItem => {
  const isFullPlaylistId = id.length >= 24;
  return {
    id,
    slug: slugifySeries(title),
    title,
    videoCount,
    publishedLabel,
    playlistUrl: isFullPlaylistId
      ? `https://www.youtube.com/playlist?list=${id}`
      : `https://www.youtube.com/@RCNWarri/playlists`,
    thumbnailUrl,
    embeddableList: isFullPlaylistId,
    videoIds,
    description,
  };
};

/**
 * All 24 official RCN Warri Sermon Series playlists extracted from
 * https://rcnwarri.org/messages/ (Playlists tab).
 */
export const RCN_SERMON_PLAYLISTS: YouTubePlaylistItem[] = [
  buildPlaylist(
    'PLVUwu4xDQtBs',
    'A HEART AFTER GOD',
    1,
    '2 weeks ago',
    ytThumbUrl('ccADBK53KfI'),
    ['ccADBK53KfI', 'zi88YIuUr8A'],
    'Cultivating a heart completely aligned with the desires, obedience, and burdens of God.'
  ),
  buildPlaylist(
    'PLBVgIOpmEabw',
    'DEALINGS',
    8,
    '5 weeks ago',
    ytThumbUrl('k_4QjTpjU-Y'),
    ['k_4QjTpjU-Y', 'S31kinZ3kVc', 'lxz2n-XvaJE', 'WUIBieI-EnI', 'OGRnTbpE-WM'],
    'Understanding the seasons, discipline, and divine dealings God uses to mature His sons.'
  ),
  buildPlaylist(
    'PLKzi-vmnWO_U',
    'THE BOOK OF THE LAW',
    2,
    '2 months ago',
    ASSETS.about.bibleStudy,
    ['2CZJvwIklh0', '1H82kGAjJu0'],
    'The operations of the Word of God and abiding in the counsel of Scripture.'
  ),
  buildPlaylist(
    'PLTjDcLcHVAOo',
    'SEPTEMBER CONCLAVE 2026 - THE SALVATION OF THE SOUL',
    7,
    '3 months ago',
    ASSETS.about.conclave,
    ['aBGS0ojFFAo', '0LrZ5yPwWR8', 'kxd1HCZfdBI'],
    'Conclave teachings on self-denial, taking up the cross, and the renewal of the soul.'
  ),
  buildPlaylist(
    'PLXIOXquryE4E',
    'FAITH AND PURPOSE',
    4,
    '4 months ago',
    ytThumbUrl('SHBd9SaWjGQ'),
    ['8mKnQCSrG30', 'SHBd9SaWjGQ'],
    'Walking in steadfast faith while waiting on God for the unfolding of prophetic purpose.'
  ),
  buildPlaylist(
    'PLEoU75twHBsY',
    'PROTOCOLS FOR LIFE IN THE SPIRIT',
    10,
    '5 months ago',
    ytThumbUrl('1H82kGAjJu0'),
    ['pBK9ibCfsqU', 'D32eoaE67pA', 'XTX9PpRuojg'],
    'Biblical ordinances, consecration, and spiritual discipline required to sustain life in the Spirit.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2Mqwf1lJI8wVLV7vKExJFml',
    'JUNE CONCLAVE 2026 - WHAT IS MAN?',
    3,
    '5 months ago',
    ASSETS.about.whoWeAreHero,
    ['fEiDdyo809s'],
    'Exploring man\u2019s creation, divine stewardship, and eternal calling in Christ.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2N_dAcUt5pxllaXLfxsvx4G',
    'AGONIZOMAI',
    2,
    '6 months ago',
    ytThumbUrl('W_VnrzWdFV4'),
    ['W_VnrzWdFV4', 'omNQhlGMLx4'],
    'Contending earnestly in prayer, travail, and spiritual discipline.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2PRB3VrizEIAtON48IM19s_',
    'SURVIVING THE COVENANT',
    2,
    '7 months ago',
    ASSETS.about.prayerGroup,
    ['Bl6EQjdrzng'],
    'Standing faithful within the demands, protections, and promises of God\u2019s covenant.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2O1sNI0LksBKK4EYvpJyhxk',
    'UNIDEL AGBOR CAMPUS CRUSADE',
    3,
    '8 months ago',
    ASSETS.about.campusInvasion,
    ['mIQg_PPV2wA'],
    'Outreach and revival meetings proclaiming the Gospel across university campuses.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2MpmNdYEHxpY0W3aWE_xh8G',
    'UNDERSTANDING THE GOSPEL',
    2,
    '9 months ago',
    ytThumbUrl('zi88YIuUr8A'),
    ['ZwlRHOa5LOk'],
    'Foundational exposition of the Gospel of the Kingdom and apostolic Christianity.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2MUaNeNXpS9VXnmPLuPe4l5',
    'JOURNEY UNDER THE SUN',
    9,
    '9 months ago',
    ytThumbUrl('vxaWhdwdbUM'),
    ['zEusM4g9bBI'],
    'Wisdom for navigating seasons of life with eternal perspective.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2N2ARXl3VJ4JVfltVdhgfj2',
    'SPIRITUAL WARFARE',
    6,
    '9 months ago',
    ytThumbUrl('YC2pCwRdC_g'),
    ['YC2pCwRdC_g', 'CcDGxm0d4E0'],
    'Biblical principles of territorial intercession, authority, and victory over darkness.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2PfzbXfGCAOIudZgjWjz9G-',
    'FOLLOWING JESUS',
    2,
    '10 months ago',
    ASSETS.about.marchingOrders,
    ['msCXoh-pF4E'],
    'Counting the cost and growing in authentic discipleship to Jesus Christ.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2O4rFo1WJrn23hXlBcDSQLS',
    'FEBRUARY CONCLAVE 2026 [UNDEFILED]',
    4,
    '10 months ago',
    ytThumbUrl('QL6mO5Sy62o'),
    ['qe9SpgV_Nwg'],
    'A call to consecration, purity, and maintaining an undefiled garment before the Lord.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2Mukzxg1od3DD1MZZimrduG',
    'TERRITORIAL WARFARE 2026',
    1,
    '10 months ago',
    ASSETS.about.territorialWarfare,
    ['4-z27MJwn5s', 'YC2pCwRdC_g'],
    'Intercessory warfare and prophetic alignment for cities and territories.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2PWhPFpnufQJa0joUtgohJJ',
    '21DAYS FAST',
    13,
    '11 months ago',
    ytThumbUrl('gLxUoZ97w2A'),
    ['mwv2mEmvxGY', '9V-7LCLxoTM'],
    'Corporate fasting, prayer watches, and breaking fallow ground at the start of the year.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2O9ep0xvDH20hTB2zgi3F2O',
    'SPIRITUAL STEWARDSHIP',
    6,
    '11 months ago',
    ASSETS.about.ministersBanner,
    ['oGXIhaxD5vc'],
    'Faithfully stewarding spiritual gifts, time, ministry grace, and Kingdom assignments.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2PkQbHI-jRtYpbtIx_pT8Xj',
    'THE WILL OF GOD',
    2,
    '1 year ago',
    ytThumbUrl('S31kinZ3kVc'),
    ['ywSbJ2IHyWg'],
    'Discerning, embracing, and finishing the perfect will of God.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2N-CUglfddY09rBalurq3fN',
    '91DAYS FAST',
    83,
    '1 year ago',
    ytThumbUrl('mwv2mEmvxGY'),
    ['FrcQ_MFPHIE', '-P-eZMy6B3A'],
    'Extended 91-day season of consecration, night prayers, and intensive study of Scripture.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2NW4eOLLuN92K7tzoZkemXv',
    'IMPRISONED',
    1,
    '1 year ago',
    ytThumbUrl('V-zo-B5b8yE'),
    ['lOGMYM_2IbE'],
    'Becoming a willing prisoner of Christ Jesus in devotion and obedience.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2PZSlJFZrTkUqcRehX1_o9C',
    'AUGUST PRAYER CRUISE',
    3,
    '1 year ago',
    ASSETS.about.tenHoursPrayer,
    ['iyDklNmD0UE'],
    'Concentrated corporate intercession and prophetic worship sessions.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2Px8i00C6LIEl-rIwfT64gG',
    'JULY CONCLAVE 2025 [THE GLORIOUS CHURCH]',
    15,
    '1 year ago',
    ASSETS.about.crusade,
    ['DuJute_Yu-I', 'fFSJJMWd2QY'],
    'Equipping the Bride of Christ to walk in power, purity, and apostolic witness.'
  ),
  buildPlaylist(
    'PLlFh6Pd51d2OCYQDLB8Ydqbs1tGXQUxj8',
    'BROKEN AND YEILDED FULL SERIES',
    23,
    '1 year ago',
    ytThumbUrl('OGRnTbpE-WM'),
    ['JvAT_mNTi0I'],
    'Complete 23-part series on brokenness, surrender, and total yieldedness to God.'
  ),
];

const formatCompactCount = (raw: string | number): string => {
  const num = Number(raw);
  if (!Number.isFinite(num)) return String(raw);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return String(num);
};

const formatRelativeDate = (isoDate: string): string => {
  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) return '';
  const diffDays = Math.max(0, Math.floor((Date.now() - parsed) / (1000 * 60 * 60 * 24)));
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 7) return `${diffDays} days ago`;
  const weeks = Math.floor(diffDays / 7);
  if (weeks === 1) return '1 week ago';
  if (weeks < 5) return `${weeks} weeks ago`;
  const months = Math.floor(diffDays / 30);
  if (months === 1) return '1 month ago';
  if (months < 12) return `${months} months ago`;
  const years = Math.floor(diffDays / 365);
  return years === 1 ? '1 year ago' : `${years} years ago`;
};

export interface LiveYouTubeSyncResult {
  channel: Partial<YouTubeChannelMeta>;
  videos: YouTubeVideoItem[];
  nextPageToken?: string;
}

/**
 * Optional live YouTube Data API v3 sync (runs only when VITE_YOUTUBE_API_KEY
 * is defined in the environment; otherwise the UI uses the verified local
 * catalog seamlessly without any failed network calls).
 */
export async function fetchLiveYouTubeUploads(
  pageToken?: string
): Promise<LiveYouTubeSyncResult | null> {
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined;
  if (!apiKey) return null;

  try {
    const channelReq = pageToken
      ? Promise.resolve(null)
      : fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${RCN_YOUTUBE_CHANNEL.channelId}&key=${encodeURIComponent(apiKey)}`
        ).then((r) => (r.ok ? r.json() : null));

    const uploadsUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    uploadsUrl.searchParams.set('part', 'snippet');
    uploadsUrl.searchParams.set('playlistId', RCN_YOUTUBE_CHANNEL.uploadsPlaylistId);
    uploadsUrl.searchParams.set('maxResults', '24');
    uploadsUrl.searchParams.set('key', apiKey);
    if (pageToken) uploadsUrl.searchParams.set('pageToken', pageToken);

    const [channelJson, uploadsRes] = await Promise.all([channelReq, fetch(uploadsUrl.toString())]);
    if (!uploadsRes.ok) return null;
    const uploadsJson = await uploadsRes.json();

    const channelPatch: Partial<YouTubeChannelMeta> = {};
    const ch = channelJson?.items?.[0];
    if (ch?.statistics) {
      channelPatch.videoCountLabel = formatCompactCount(ch.statistics.videoCount);
      channelPatch.viewCountLabel = formatCompactCount(ch.statistics.viewCount);
    }

    const videos: YouTubeVideoItem[] = (uploadsJson.items ?? [])
      .map((item: { snippet?: { title?: string; publishedAt?: string; resourceId?: { videoId?: string }; thumbnails?: { medium?: { url?: string } } } }) => {
        const videoId = item.snippet?.resourceId?.videoId;
        if (!videoId) return null;
        return {
          id: videoId,
          title: item.snippet?.title || 'RCN Warri Message',
          publishedLabel: formatRelativeDate(item.snippet?.publishedAt || ''),
          watchUrl: ytWatchUrl(videoId),
          thumbnailUrl: item.snippet?.thumbnails?.medium?.url || ytThumbUrl(videoId),
        };
      })
      .filter((v: YouTubeVideoItem | null): v is YouTubeVideoItem => Boolean(v));

    return {
      channel: channelPatch,
      videos,
      nextPageToken: uploadsJson.nextPageToken,
    };
  } catch {
    return null;
  }
}

export async function fetchLivePlaylistVideos(playlistId: string): Promise<YouTubeVideoItem[] | null> {
  const apiKey = import.meta.env.VITE_YOUTUBE_API_KEY as string | undefined;
  if (!apiKey || playlistId.length < 24) return null;

  try {
    const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    url.searchParams.set('part', 'snippet');
    url.searchParams.set('playlistId', playlistId);
    url.searchParams.set('maxResults', '24');
    url.searchParams.set('key', apiKey);

    const res = await fetch(url.toString());
    if (!res.ok) return null;
    const json = await res.json();

    const videos: YouTubeVideoItem[] = (json.items ?? [])
      .map((item: { snippet?: { title?: string; publishedAt?: string; resourceId?: { videoId?: string }; thumbnails?: { medium?: { url?: string } } } }) => {
        const videoId = item.snippet?.resourceId?.videoId;
        if (!videoId || item.snippet?.title === 'Private video' || item.snippet?.title === 'Deleted video') {
          return null;
        }
        return {
          id: videoId,
          title: item.snippet?.title || 'RCN Warri Message',
          publishedLabel: formatRelativeDate(item.snippet?.publishedAt || ''),
          watchUrl: ytWatchUrl(videoId),
          thumbnailUrl: item.snippet?.thumbnails?.medium?.url || ytThumbUrl(videoId),
        };
      })
      .filter((v: YouTubeVideoItem | null): v is YouTubeVideoItem => Boolean(v));

    return videos.length > 0 ? videos : null;
  } catch {
    return null;
  }
}
