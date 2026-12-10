import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  MESSAGES_CTA_BANNER,
  MESSAGES_GALLERY_HEADING,
  MESSAGES_HERO,
  MESSAGES_MORE_BUTTON,
  MessagesSectionId,
  RCN_ARCHIVE_VIDEOS,
  RCN_AUDIO_PLATFORMS,
  RCN_LATEST_VIDEOS,
  RCN_SERMON_PLAYLISTS,
  RCN_YOUTUBE_CHANNEL,
  YouTubeChannelMeta,
  YouTubePlaylistItem,
  YouTubeVideoItem,
  fetchLivePlaylistVideos,
  fetchLiveYouTubeUploads,
  ytEmbedUrl,
  ytMultiVideoEmbedUrl,
  ytPlaylistEmbedUrl,
  ytWatchUrl,
} from '../data/messagesData';

interface MessagesPageProps {
  initialSection?: MessagesSectionId;
}

type GalleryTab = 'uploads' | 'playlists';
type AudioTab = 'spotify' | 'telegram';
type MediaMode = 'audio' | 'video';

const getResponsiveColumns = (): number => {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth <= 520) return 1;
  if (window.innerWidth <= 768) return 2;
  return 3;
};

/* Inline crisp SVG icons matching YourChannel & audio platforms */
const VideoCameraSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17 10.5V7c0-.83-.67-1.5-1.5-1.5h-11C3.67 5.5 3 6.17 3 7v10c0 .83.67 1.5 1.5 1.5h11c.83 0 1.5-.67 1.5-1.5v-3.5l4 4v-11l-4 4z" />
  </svg>
);

const EyeSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 5C6.5 5 2 8.7 1 12c1 3.3 5.5 7 11 7s10-3.7 11-7c-1-3.3-5.5-7-11-7zm0 11.5a4.5 4.5 0 1 1 0-9 4.5 4.5 0 0 1 0 9zm0-7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z" />
  </svg>
);

const PlaySvg: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
  </svg>
);

const ChevronLeftSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRightSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ArrowRightSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="13 6 19 12 13 18" />
  </svg>
);

const SpotifySvg: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.58 14.43a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.15a.75.75 0 1 1-.33-1.46c4.58-1.05 8.5-.6 11.66 1.33.36.22.47.68.25 1.03zm1.22-2.72a.94.94 0 0 1-1.29.31c-3.23-1.99-8.15-2.56-11.97-1.4a.94.94 0 0 1-.55-1.8c4.37-1.33 9.79-.68 13.5 1.6.44.27.58.85.31 1.29zm.11-2.84c-3.87-2.3-10.26-2.51-13.96-1.39a1.12 1.12 0 1 1-.65-2.15c4.25-1.29 11.31-1.04 15.77 1.61a1.12 1.12 0 0 1-1.16 1.93z" />
  </svg>
);

const TelegramSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M21.93 4.32a1.1 1.1 0 0 0-1.16-.17L2.63 11.2a1.05 1.05 0 0 0 .08 1.98l4.46 1.44 1.72 5.38a.95.95 0 0 0 1.56.42l2.49-2.42 4.53 3.31a1.12 1.12 0 0 0 1.76-.66l2.98-15.2a1.07 1.07 0 0 0-.28-1.13zM9.42 14.37l8.2-5.16-6.24 6.53-.34 2.84-1.22-3.83-.4-.38z" />
  </svg>
);

const HeadphonesSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
  </svg>
);

const VideoTabSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
    <path d="M10 9.2L15.2 12L10 14.8V9.2Z" fill="currentColor" stroke="none" />
  </svg>
);

const ChevronMiniRightSvg: React.FC = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

export const MessagesPage: React.FC<MessagesPageProps> = ({
  initialSection = 'latest-messages',
}) => {
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();
  const [channelMeta, setChannelMeta] = useState<YouTubeChannelMeta>(RCN_YOUTUBE_CHANNEL);
  const [videos, setVideos] = useState<YouTubeVideoItem[]>(RCN_LATEST_VIDEOS);
  const [archiveOffset, setArchiveOffset] = useState(0);
  const [liveNextPageToken, setLiveNextPageToken] = useState<string | undefined>(undefined);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const [mediaMode, setMediaMode] = useState<MediaMode>(() =>
    initialSection === 'video-messages' ||
    initialSection === 'sermon-series' ||
    initialSection === 'youtube-channel'
      ? 'video'
      : 'audio'
  );
  const [activeTab, setActiveTab] = useState<GalleryTab>(
    initialSection === 'sermon-series' ? 'playlists' : 'uploads'
  );
  const [audioTab, setAudioTab] = useState<AudioTab>('spotify');
  const [copiedTelegram, setCopiedTelegram] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activePlaylist, setActivePlaylist] = useState<YouTubePlaylistItem | null>(null);
  const [playlistVideos, setPlaylistVideos] = useState<YouTubeVideoItem[]>([]);
  const [activePlaylistVideoId, setActivePlaylistVideoId] = useState<string | null>(null);
  const [columns, setColumns] = useState<number>(getResponsiveColumns);

  const playerRef = useRef<HTMLDivElement | null>(null);
  const audioSectionRef = useRef<HTMLElement | null>(null);
  const hubSectionRef = useRef<HTMLDivElement | null>(null);

  // Track responsive grid columns so inline player always inserts below active row
  useEffect(() => {
    const onResize = () => setColumns(getResponsiveColumns());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Optional live YouTube Data API v3 sync when VITE_YOUTUBE_API_KEY is configured
  useEffect(() => {
    let cancelled = false;
    fetchLiveYouTubeUploads().then((res) => {
      if (cancelled || !res) return;
      if (res.channel) {
        setChannelMeta((prev) => ({ ...prev, ...res.channel }));
      }
      if (res.videos.length > 0) {
        setVideos(res.videos);
        setLiveNextPageToken(res.nextPageToken);
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  // Synchronize document title & active section / tab whenever route or hash changes
  useEffect(() => {
    const hashId = location.hash.replace(/^#/, '') as MessagesSectionId | '';
    const targetSection: MessagesSectionId = (hashId || initialSection) as MessagesSectionId;

    const titleMap: Record<MessagesSectionId, string> = {
      'latest-messages': 'Messages — Remnant Christian Network Warri',
      'sermon-series': 'Sermon Series — Remnant Christian Network Warri',
      'audio-messages': 'Audio Messages (Spotify & Telegram) — RCN Warri',
      'video-messages': 'Video Messages — Remnant Christian Network Warri',
      'youtube-channel': 'YouTube Channel — Remnant Christian Network Warri',
    };
    document.title = titleMap[targetSection] || 'Messages — RCN Warri';

    if (targetSection === 'sermon-series') {
      setMediaMode('video');
      setActiveTab('playlists');
      setActivePlaylist(null);
      setActiveVideoId(null);
    } else if (targetSection === 'video-messages' || targetSection === 'youtube-channel') {
      setMediaMode('video');
      setActiveTab('uploads');
      setActivePlaylist(null);
    } else if (targetSection === 'audio-messages') {
      setMediaMode('audio');
      setActiveVideoId(null);
    } else {
      setMediaMode('audio');
      setActiveTab('uploads');
      setActivePlaylist(null);
    }

    const timer = window.setTimeout(() => {
      if (targetSection === 'audio-messages') {
        audioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (targetSection === 'sermon-series' || targetSection === 'video-messages') {
        hubSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [initialSection, location.pathname, location.hash]);

  const handleSwitchMediaMode = (mode: MediaMode) => {
    setMediaMode(mode);
    if (mode === 'audio') {
      setActiveVideoId(null);
    }
  };

  // Escape key closes active inline video player
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeVideoId) {
        setActiveVideoId(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeVideoId]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredVideos = useMemo(() => {
    if (!normalizedQuery) return videos;
    return videos.filter(
      (v) =>
        v.title.toLowerCase().includes(normalizedQuery) ||
        (v.speaker && v.speaker.toLowerCase().includes(normalizedQuery)) ||
        (v.category && v.category.toLowerCase().includes(normalizedQuery))
    );
  }, [videos, normalizedQuery]);

  const filteredPlaylists = useMemo(() => {
    if (!normalizedQuery) return RCN_SERMON_PLAYLISTS;
    return RCN_SERMON_PLAYLISTS.filter(
      (pl) =>
        pl.title.toLowerCase().includes(normalizedQuery) ||
        pl.description.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const activeVideoIndex = useMemo(() => {
    if (!activeVideoId) return -1;
    return filteredVideos.findIndex((v) => v.id === activeVideoId);
  }, [activeVideoId, filteredVideos]);

  const activeVideo = activeVideoIndex >= 0 ? filteredVideos[activeVideoIndex] : null;

  const activeRowEndIndex = useMemo(() => {
    if (activeVideoIndex < 0) return -1;
    return Math.min(
      filteredVideos.length - 1,
      Math.floor(activeVideoIndex / columns) * columns + (columns - 1)
    );
  }, [activeVideoIndex, columns, filteredVideos.length]);

  const handleOpenVideo = (videoId: string) => {
    setActiveVideoId((prev) => (prev === videoId ? null : videoId));
    window.setTimeout(() => {
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 80);
  };

  const handlePrevVideo = () => {
    if (activeVideoIndex > 0) {
      setActiveVideoId(filteredVideos[activeVideoIndex - 1].id);
    }
  };

  const handleNextVideo = () => {
    if (activeVideoIndex >= 0 && activeVideoIndex < filteredVideos.length - 1) {
      setActiveVideoId(filteredVideos[activeVideoIndex + 1].id);
    }
  };

  const handleOpenPlaylist = async (playlist: YouTubePlaylistItem) => {
    setActivePlaylist(playlist);
    setActivePlaylistVideoId(null);

    // Collect matched videos from our verified catalog immediately
    const allKnown = [...videos, ...RCN_ARCHIVE_VIDEOS];
    const matched = playlist.videoIds
      .map((vid) => allKnown.find((item) => item.id === vid))
      .filter((item): item is YouTubeVideoItem => Boolean(item));
    setPlaylistVideos(matched);

    // Upgrade with live YouTube playlist items if API key is configured
    const liveItems = await fetchLivePlaylistVideos(playlist.id);
    if (liveItems && liveItems.length > 0) {
      setPlaylistVideos(liveItems);
    }
  };

  const handleLoadMore = async () => {
    if (isLoadingMore) return;

    if (liveNextPageToken) {
      setIsLoadingMore(true);
      const res = await fetchLiveYouTubeUploads(liveNextPageToken);
      setIsLoadingMore(false);
      if (res && res.videos.length > 0) {
        setVideos((prev) => {
          const existing = new Set(prev.map((v) => v.id));
          return [...prev, ...res.videos.filter((v) => !existing.has(v.id))];
        });
        setLiveNextPageToken(res.nextPageToken);
        return;
      }
    }

    if (archiveOffset < RCN_ARCHIVE_VIDEOS.length) {
      const nextChunk = RCN_ARCHIVE_VIDEOS.slice(archiveOffset, archiveOffset + 12);
      setVideos((prev) => {
        const existing = new Set(prev.map((v) => v.id));
        return [...prev, ...nextChunk.filter((v) => !existing.has(v.id))];
      });
      setArchiveOffset((prev) => prev + nextChunk.length);
    }
  };

  const handleCopyTelegram = async () => {
    try {
      await navigator.clipboard.writeText(RCN_AUDIO_PLATFORMS.telegram.channelUrl);
      setCopiedTelegram(true);
      window.setTimeout(() => setCopiedTelegram(false), 2600);
    } catch {
      setCopiedTelegram(true);
      window.setTimeout(() => setCopiedTelegram(false), 2600);
    }
  };

  const hasMoreLocalArchive = archiveOffset < RCN_ARCHIVE_VIDEOS.length;
  const remainingCatalogCount = Math.max(0, channelMeta.totalCatalogCount - videos.length);

  const activePlaylistEmbedSrc = useMemo(() => {
    if (!activePlaylist) return '';
    if (activePlaylistVideoId) {
      return ytEmbedUrl(activePlaylistVideoId, true);
    }
    if (activePlaylist.embeddableList) {
      return ytPlaylistEmbedUrl(activePlaylist.id);
    }
    if (activePlaylist.videoIds.length > 0) {
      return ytMultiVideoEmbedUrl(activePlaylist.videoIds, false);
    }
    return ytEmbedUrl(RCN_LATEST_VIDEOS[0].id, false);
  }, [activePlaylist, activePlaylistVideoId]);

  const handleThumbFallback = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (!img.dataset.fallbackApplied) {
      img.dataset.fallbackApplied = '1';
      img.src = MESSAGES_HERO.backgroundImage;
    }
  };

  return (
    <div data-page-namespace="messages" id="latest-messages">
      {/* ROW 0 — HERO BANNER (#youtube-channel) */}
      <section
        id="youtube-channel"
        className="rcn-msg-hero"
        style={{ backgroundImage: `url(${MESSAGES_HERO.backgroundImage})` }}
        aria-label="Our Messages Hero"
      >
        <div className="rcn-msg-hero__inner">
          <p className="rcn-msg-hero__kicker">{MESSAGES_HERO.kicker}</p>
          <h1 className="rcn-msg-hero__title">{MESSAGES_HERO.headline}</h1>
          <a
            href={MESSAGES_HERO.ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rcn-msg-pill-btn"
          >
            <span>{MESSAGES_HERO.ctaLabel}</span>
          </a>
        </div>
      </section>

      {/* ROW 1 — LIVE MIXLR + SWITCHABLE AUDIO & VIDEO MESSAGES HUB */}
      <section
        id="audio-messages"
        ref={audioSectionRef}
        className="rcn-msg-audio-band"
        aria-label="Audio Messages, Video Messages, and Live Mixlr Stream"
      >
        {/* Reference Mixlr Bar */}
        <div className="rcn-msg-mixlr-row">
          <h2 className="rcn-msg-mixlr-row__heading">{RCN_AUDIO_PLATFORMS.mixlrHeadline}</h2>
          <div>
            <a
              href={RCN_AUDIO_PLATFORMS.mixlrUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rcn-msg-pill-btn rcn-msg-pill-btn--mixlr"
            >
              <span>{RCN_AUDIO_PLATFORMS.mixlrButtonLabel}</span>
            </a>
          </div>
        </div>

        {/* Unified Switchable Hub: Audio Messages <-> Video Messages */}
        <div ref={hubSectionRef} className="rcn-msg-audio-hub">
          <span id="video-messages" className="rcn-msg-anchor" aria-hidden="true" />
          <span id="sermon-series" className="rcn-msg-anchor" aria-hidden="true" />

          <div className="rcn-msg-audio-hub__inner">
            <div className="rcn-msg-audio-hub__header">
              <div className="rcn-msg-audio-hub__copy">
                <span className="rcn-msg-audio-hub__kicker">
                  {mediaMode === 'audio' ? RCN_AUDIO_PLATFORMS.sectionKicker : 'Video Messages'}
                </span>
                <h2 className="rcn-msg-audio-hub__title">
                  {mediaMode === 'audio'
                    ? RCN_AUDIO_PLATFORMS.sectionTitle
                    : MESSAGES_GALLERY_HEADING}
                </h2>
                <p className="rcn-msg-audio-hub__desc">
                  {mediaMode === 'audio'
                    ? RCN_AUDIO_PLATFORMS.sectionDescription
                    : 'Watch recent apostolic messages, conferences, and full sermon series directly from the official Remnant Christian Network Warri YouTube channel.'}
                </p>
              </div>

              {/* Audio Messages / Video Messages Switchable Toggle */}
              <div
                className="rcn-msg-mode-switch"
                role="tablist"
                aria-label="Switch between Audio Messages and Video Messages"
              >
                <button
                  type="button"
                  role="tab"
                  id="messages-mode-audio"
                  aria-selected={mediaMode === 'audio'}
                  aria-controls="messages-panel-audio"
                  className={`rcn-msg-mode-tab${mediaMode === 'audio' ? ' is-active' : ''}`}
                  onClick={() => handleSwitchMediaMode('audio')}
                >
                  {mediaMode === 'audio' && (
                    <motion.span
                      layoutId="rcn-msg-mode-pill"
                      className="rcn-msg-mode-tab__pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                  <span className="rcn-msg-mode-tab__content">
                    <HeadphonesSvg />
                    <span>Audio Messages</span>
                  </span>
                </button>
                <button
                  type="button"
                  role="tab"
                  id="messages-mode-video"
                  aria-selected={mediaMode === 'video'}
                  aria-controls="messages-panel-video"
                  className={`rcn-msg-mode-tab${mediaMode === 'video' ? ' is-active' : ''}`}
                  onClick={() => handleSwitchMediaMode('video')}
                >
                  {mediaMode === 'video' && (
                    <motion.span
                      layoutId="rcn-msg-mode-pill"
                      className="rcn-msg-mode-tab__pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 32 }
                      }
                    />
                  )}
                  <span className="rcn-msg-mode-tab__content">
                    <VideoTabSvg />
                    <span>Video Messages</span>
                  </span>
                </button>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              {mediaMode === 'audio' ? (
                <motion.div
                  key="audio-panel"
                  id="messages-panel-audio"
                  role="tabpanel"
                  aria-labelledby="messages-mode-audio"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="rcn-msg-audio-split"
                >
                  {/* LEFT SIDE: Vertical Spotify / Telegram Toggle */}
                  <aside className="rcn-msg-audio-sidebar" aria-label="Audio platform toggle">
                    <span className="rcn-msg-audio-sidebar__label">Select Platform</span>
                    <div
                      className="rcn-msg-audio-rail"
                      role="tablist"
                      aria-label="Audio platforms"
                      aria-orientation="vertical"
                    >
                      <button
                        type="button"
                        role="tab"
                        id="audio-tab-spotify"
                        aria-selected={audioTab === 'spotify'}
                        aria-controls="audio-panel-spotify"
                        className={`rcn-msg-platform-btn rcn-msg-platform-btn--spotify${audioTab === 'spotify' ? ' is-active' : ''}`}
                        onClick={() => setAudioTab('spotify')}
                      >
                        <span className="rcn-msg-platform-btn__icon">
                          <SpotifySvg />
                        </span>
                        <span className="rcn-msg-platform-btn__text">
                          <span className="rcn-msg-platform-btn__name">
                            {RCN_AUDIO_PLATFORMS.spotify.tabLabel}
                          </span>
                          <span className="rcn-msg-platform-btn__sub">Stream Episodes</span>
                        </span>
                        <span className="rcn-msg-platform-btn__arrow" aria-hidden="true">
                          <ChevronMiniRightSvg />
                        </span>
                      </button>

                      <button
                        type="button"
                        role="tab"
                        id="audio-tab-telegram"
                        aria-selected={audioTab === 'telegram'}
                        aria-controls="audio-panel-telegram"
                        className={`rcn-msg-platform-btn rcn-msg-platform-btn--telegram${audioTab === 'telegram' ? ' is-active' : ''}`}
                        onClick={() => setAudioTab('telegram')}
                      >
                        <span className="rcn-msg-platform-btn__icon">
                          <TelegramSvg />
                        </span>
                        <span className="rcn-msg-platform-btn__text">
                          <span className="rcn-msg-platform-btn__name">
                            {RCN_AUDIO_PLATFORMS.telegram.tabLabel}
                          </span>
                          <span className="rcn-msg-platform-btn__sub">Download MP3</span>
                        </span>
                        <span className="rcn-msg-platform-btn__arrow" aria-hidden="true">
                          <ChevronMiniRightSvg />
                        </span>
                      </button>
                    </div>

                    <div className="rcn-msg-audio-sidebar__footer">
                      <p>
                        {audioTab === 'spotify'
                          ? 'Stream sermons and apostolic series live in the preview.'
                          : 'Download full MP3 sermons directly from Telegram.'}
                      </p>
                      <a
                        href={
                          audioTab === 'spotify'
                            ? RCN_AUDIO_PLATFORMS.spotify.showUrl
                            : RCN_AUDIO_PLATFORMS.telegram.channelUrl
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rcn-msg-audio-sidebar__ext"
                      >
                        {audioTab === 'spotify' ? 'Open Spotify ↗' : 'Open Telegram ↗'}
                      </a>
                    </div>
                  </aside>

                  {/* RIGHT SIDE: Spotify / Telegram Preview Panel */}
                  <div className="rcn-msg-audio-preview">
                    {audioTab === 'spotify' ? (
                      <div
                        id="audio-panel-spotify"
                        role="tabpanel"
                        aria-labelledby="audio-tab-spotify"
                        className="rcn-msg-spotify-panel"
                      >
                        <div className="rcn-msg-spotify-frame">
                          <iframe
                            data-testid="embed-iframe"
                            style={{ borderRadius: '12px' }}
                            src={RCN_AUDIO_PLATFORMS.spotify.embedSrc}
                            width="100%"
                            height={RCN_AUDIO_PLATFORMS.spotify.height}
                            frameBorder={0}
                            allowFullScreen
                            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                            loading="lazy"
                            title={RCN_AUDIO_PLATFORMS.spotify.showName}
                          />
                        </div>
                        <div className="rcn-msg-audio-footnote">
                          <span>{RCN_AUDIO_PLATFORMS.spotify.caption}</span>
                          <a
                            href={RCN_AUDIO_PLATFORMS.spotify.showUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Open in Spotify ↗
                          </a>
                        </div>
                      </div>
                    ) : (
                      <div
                        id="audio-panel-telegram"
                        role="tabpanel"
                        aria-labelledby="audio-tab-telegram"
                        className="rcn-msg-telegram-panel"
                      >
                        <div>
                          <span className="rcn-msg-telegram-badge">
                            <TelegramSvg />
                            <span>{RCN_AUDIO_PLATFORMS.telegram.handle}</span>
                          </span>
                          <h3 className="rcn-msg-telegram-title">
                            {RCN_AUDIO_PLATFORMS.telegram.headline}
                          </h3>
                          <p className="rcn-msg-telegram-desc">
                            {RCN_AUDIO_PLATFORMS.telegram.description}
                          </p>
                          <ul className="rcn-msg-telegram-list">
                            {RCN_AUDIO_PLATFORMS.telegram.highlights.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="rcn-msg-telegram-actions">
                          <div className="rcn-msg-telegram-channel-meta">
                            <span className="rcn-msg-telegram-icon-circle">
                              <TelegramSvg />
                            </span>
                            <div>
                              <div className="rcn-msg-telegram-channel-name">
                                {RCN_AUDIO_PLATFORMS.telegram.channelName}
                              </div>
                              <div className="rcn-msg-telegram-channel-url">
                                t.me/RCNWarri_Messages
                              </div>
                            </div>
                          </div>

                          <a
                            href={RCN_AUDIO_PLATFORMS.telegram.channelUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rcn-msg-pill-btn rcn-msg-pill-btn--telegram-primary"
                          >
                            <span>{RCN_AUDIO_PLATFORMS.telegram.primaryButtonLabel}</span>
                          </a>

                          <button
                            type="button"
                            className="rcn-msg-pill-btn"
                            onClick={handleCopyTelegram}
                          >
                            <span>
                              {copiedTelegram
                                ? 'CHANNEL LINK COPIED'
                                : RCN_AUDIO_PLATFORMS.telegram.copyButtonLabel}
                            </span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="video-panel"
                  id="messages-panel-video"
                  role="tabpanel"
                  aria-labelledby="messages-mode-video"
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="rcn-msg-video-panel"
                >
                  <div className="yrc-shell" id="yrc-shell-0">
            {/* Dark #262626 YouTube Channel Banner */}
            <div className="yrc-banner">
              <div className="yrc-name">
                <a
                  href={channelMeta.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yrc-name__avatar-link"
                  aria-label={channelMeta.name}
                >
                  <img
                    src={channelMeta.avatarUrl}
                    alt={channelMeta.name}
                    className="yrc-name__avatar"
                  />
                </a>
                <a
                  href={channelMeta.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yrc-name__title"
                >
                  {channelMeta.name}
                </a>
              </div>

              <div className="yrc-stats" aria-label="YouTube channel statistics">
                <span className="yrc-stat-item" title="Videos uploaded">
                  <VideoCameraSvg />
                  <span>{channelMeta.videoCountLabel}</span>
                </span>
                <span className="yrc-stat-item" title="Total channel views">
                  <EyeSvg />
                  <span>{channelMeta.viewCountLabel}</span>
                </span>
              </div>
            </div>

            {/* Menu Tabs: Videos | Playlists + unobtrusive live filter */}
            <div className="yrc-menu">
              <div className="yrc-menu-items" role="tablist" aria-label="YouTube message sections">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'uploads'}
                  className={`yrc-menu-item${activeTab === 'uploads' ? ' yrc-active' : ''}`}
                  onClick={() => {
                    setActiveTab('uploads');
                    setActivePlaylist(null);
                  }}
                >
                  Videos
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'playlists'}
                  className={`yrc-menu-item${activeTab === 'playlists' ? ' yrc-active' : ''}`}
                  onClick={() => {
                    setActiveTab('playlists');
                    setActiveVideoId(null);
                  }}
                >
                  Playlists
                </button>
              </div>

              <div className="yrc-filter-box">
                <label htmlFor="yrc-message-search" className="sr-only">
                  Filter messages or sermon series
                </label>
                <input
                  id="yrc-message-search"
                  type="search"
                  className="yrc-filter-input"
                  placeholder={
                    activeTab === 'uploads' ? 'Filter videos...' : 'Filter sermon series...'
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="yrc-filter-clear"
                    aria-label="Clear filter"
                    onClick={() => setSearchQuery('')}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>

            {/* VIDEOS TAB — 3-col Grid with Inline Row-Inserted YouTube Player */}
            {activeTab === 'uploads' && (
              <div>
                {filteredVideos.length === 0 ? (
                  <div className="yrc-empty-state">
                    No videos matched &ldquo;{searchQuery}&rdquo;. Try another keyword or clear the
                    filter.
                  </div>
                ) : (
                  <div className="yrc-grid" role="list">
                    {filteredVideos.map((video, idx) => {
                      const isPlaying = video.id === activeVideoId;
                      return (
                        <React.Fragment key={video.id}>
                          <article
                            role="listitem"
                            className={`yrc-item${isPlaying ? ' yrc-playing' : ''}`}
                            data-video={video.id}
                          >
                            <figure className="yrc-thumb">
                              <button
                                type="button"
                                className="yrc-thumb-btn"
                                title={video.title}
                                aria-label={`Play ${video.title}`}
                                aria-pressed={isPlaying}
                                onClick={() => handleOpenVideo(video.id)}
                              >
                                <img
                                  src={video.thumbnailUrl}
                                  alt={video.title}
                                  className="yrc-thumb-img"
                                  loading={idx < 6 ? 'eager' : 'lazy'}
                                  onError={handleThumbFallback}
                                />
                                <span className="yrc-thumb-play" aria-hidden="true">
                                  <PlaySvg />
                                </span>
                              </button>
                            </figure>

                            <div className="yrc-item-meta">
                              <button
                                type="button"
                                className="yrc-item-title-btn"
                                title={video.title}
                                onClick={() => handleOpenVideo(video.id)}
                              >
                                {video.title}
                              </button>
                              <span className="yrc-item-sub">{video.publishedLabel}</span>
                            </div>
                          </article>

                          {/* Exact YourChannel row-inserted full-width inline YouTube player */}
                          {activeVideo && idx === activeRowEndIndex && (
                            <div
                              ref={playerRef}
                              className="yrc-player"
                              role="region"
                              aria-label={`Now playing: ${activeVideo.title}`}
                            >
                              <div className="yrc-player-bar">
                                <span className="yrc-player-bar__title" title={activeVideo.title}>
                                  {activeVideo.title}
                                </span>
                                <div className="yrc-player-bar__actions">
                                  <a
                                    href={activeVideo.watchUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="yrc-player-bar__ext"
                                  >
                                    YouTube ↗
                                  </a>
                                  <button
                                    type="button"
                                    className="yrc-close-btn"
                                    aria-label="Close video player"
                                    onClick={() => setActiveVideoId(null)}
                                  >
                                    ×
                                  </button>
                                </div>
                              </div>

                              <div className="yrc-player-video">
                                <iframe
                                  key={activeVideo.id}
                                  id="yrc-player-frame-0"
                                  src={ytEmbedUrl(activeVideo.id, true)}
                                  title={activeVideo.title}
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                  allowFullScreen
                                />

                                {activeVideoIndex > 0 && (
                                  <button
                                    type="button"
                                    className="fis-arrow fis-prev"
                                    aria-label="Previous video"
                                    onClick={handlePrevVideo}
                                  >
                                    <ChevronLeftSvg />
                                  </button>
                                )}

                                {activeVideoIndex < filteredVideos.length - 1 && (
                                  <button
                                    type="button"
                                    className="fis-arrow fis-next"
                                    aria-label="Next video"
                                    onClick={handleNextVideo}
                                  >
                                    <ChevronRightSvg />
                                  </button>
                                )}
                              </div>
                            </div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}

                {/* Exact YourChannel #333 Load More Bar */}
                {!normalizedQuery && (hasMoreLocalArchive || liveNextPageToken) ? (
                  <button
                    type="button"
                    className="yrc-load-more-button"
                    onClick={handleLoadMore}
                    disabled={isLoadingMore}
                  >
                    <span>
                      {isLoadingMore ? 'Loading more messages...' : `${remainingCatalogCount} more`}
                    </span>
                    <span className="yrc-load-more-button__hint">Load more videos</span>
                  </button>
                ) : !normalizedQuery ? (
                  <a
                    href={`${channelMeta.handleUrl}/videos`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yrc-load-more-button"
                  >
                    <span>{remainingCatalogCount} more on YouTube</span>
                    <span className="yrc-load-more-button__hint">Open Channel Archive ↗</span>
                  </a>
                ) : null}
              </div>
            )}

            {/* PLAYLISTS / SERMON SERIES TAB */}
            {activeTab === 'playlists' && (
              <div>
                {activePlaylist ? (
                  <div className="yrc-playlist-drilldown">
                    <div className="yrc-playlist-bar">
                      <div className="yrc-playlist-bar__info">
                        <span className="yrc-playlist-bar__title">{activePlaylist.title}</span>
                        <span className="yrc-playlist-bar__meta">
                          {activePlaylist.videoCount}{' '}
                          {activePlaylist.videoCount === 1 ? 'video' : 'videos'} ·{' '}
                          {activePlaylist.publishedLabel}
                        </span>
                      </div>
                      <div className="yrc-player-bar__actions">
                        <a
                          href={activePlaylist.playlistUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="yrc-player-bar__ext"
                        >
                          Open Playlist ↗
                        </a>
                        <button
                          type="button"
                          className="yrc-close-btn"
                          aria-label="Back to all playlists"
                          onClick={() => {
                            setActivePlaylist(null);
                            setActivePlaylistVideoId(null);
                          }}
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <p className="yrc-playlist-desc">{activePlaylist.description}</p>

                    <div className="yrc-player" style={{ marginTop: 0 }}>
                      <div className="yrc-player-video">
                        <iframe
                          key={`${activePlaylist.id}-${activePlaylistVideoId || 'series'}`}
                          src={activePlaylistEmbedSrc}
                          title={activePlaylist.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                        />
                      </div>
                    </div>

                    {playlistVideos.length > 0 && (
                      <>
                        <div className="yrc-playlist-videos-heading">
                          Messages in this series ({playlistVideos.length} ready to play)
                        </div>
                        <div className="yrc-grid" role="list">
                          {playlistVideos.map((vid) => {
                            const isSelected = vid.id === activePlaylistVideoId;
                            return (
                              <article
                                key={vid.id}
                                role="listitem"
                                className={`yrc-item${isSelected ? ' yrc-playing' : ''}`}
                              >
                                <figure className="yrc-thumb">
                                  <button
                                    type="button"
                                    className="yrc-thumb-btn"
                                    title={vid.title}
                                    onClick={() => setActivePlaylistVideoId(vid.id)}
                                  >
                                    <img
                                      src={vid.thumbnailUrl}
                                      alt={vid.title}
                                      className="yrc-thumb-img"
                                      loading="lazy"
                                      onError={handleThumbFallback}
                                    />
                                    <span className="yrc-thumb-play" aria-hidden="true">
                                      <PlaySvg />
                                    </span>
                                  </button>
                                </figure>
                                <div className="yrc-item-meta">
                                  <button
                                    type="button"
                                    className="yrc-item-title-btn"
                                    title={vid.title}
                                    onClick={() => setActivePlaylistVideoId(vid.id)}
                                  >
                                    {vid.title}
                                  </button>
                                  <span className="yrc-item-sub">
                                    {vid.publishedLabel} ·{' '}
                                    <a
                                      href={ytWatchUrl(vid.id)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      YouTube
                                    </a>
                                  </span>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      </>
                    )}
                  </div>
                ) : filteredPlaylists.length === 0 ? (
                  <div className="yrc-empty-state">
                    No sermon series matched &ldquo;{searchQuery}&rdquo;.
                  </div>
                ) : (
                  <div className="yrc-grid" role="list">
                    {filteredPlaylists.map((playlist, idx) => (
                      <article
                        key={playlist.id}
                        role="listitem"
                        className="yrc-item"
                        data-playlist={playlist.id}
                      >
                        <figure className="yrc-thumb">
                          <button
                            type="button"
                            className="yrc-thumb-btn"
                            title={playlist.title}
                            aria-label={`Open sermon series ${playlist.title}`}
                            onClick={() => handleOpenPlaylist(playlist)}
                          >
                            <img
                              src={playlist.thumbnailUrl}
                              alt={playlist.title}
                              className="yrc-thumb-img"
                              loading={idx < 6 ? 'eager' : 'lazy'}
                              onError={handleThumbFallback}
                            />
                            <span className="yrc-thumb-play" aria-hidden="true">
                              <PlaySvg />
                            </span>
                          </button>
                        </figure>
                        <div className="yrc-item-meta">
                          <button
                            type="button"
                            className="yrc-item-title-btn"
                            title={playlist.title}
                            onClick={() => handleOpenPlaylist(playlist)}
                          >
                            {playlist.title}
                          </button>
                          <span className="yrc-item-sub">
                            {playlist.videoCount} {playlist.videoCount === 1 ? 'video' : 'videos'}
                          </span>
                          <span className="yrc-item-sub">{playlist.publishedLabel}</span>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

                  {/* Bottom Centered MORE MESSAGES Pill CTA */}
                  <div className="rcn-msg-more-wrap">
                    <a
                      href={MESSAGES_MORE_BUTTON.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rcn-msg-more-btn"
                    >
                      <span>{MESSAGES_MORE_BUTTON.label}</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ROW 3 — LET'S STAY IN TOUCH CORAL CTA BAR (#d14f42) */}
      <section className="rcn-msg-contact-bar" aria-label="Contact RCN Warri">
        <div className="rcn-msg-contact-bar__inner">
          <h2 className="rcn-msg-contact-bar__title">{MESSAGES_CTA_BANNER.headline}</h2>
          <Link to={MESSAGES_CTA_BANNER.buttonTo} className="rcn-msg-pill-btn rcn-msg-pill-btn--contact">
            <ArrowRightSvg />
            <span>{MESSAGES_CTA_BANNER.buttonLabel}</span>
          </Link>
        </div>
      </section>
    </div>
  );
};
