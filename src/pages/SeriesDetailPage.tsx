import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  RCN_ARCHIVE_VIDEOS,
  RCN_LATEST_VIDEOS,
  RCN_SERMON_PLAYLISTS,
  ytEmbedUrl,
  ytMultiVideoEmbedUrl,
  ytPlaylistEmbedUrl,
} from '../data/messagesData';
import { PlayTriangleIcon } from '../components/Icons';

export const SeriesDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const playlist = useMemo(() => {
    return (
      RCN_SERMON_PLAYLISTS.find((p) => p.slug === slug || p.id === slug) ||
      RCN_SERMON_PLAYLISTS[0]
    );
  }, [slug]);

  const seriesVideos = useMemo(() => {
    const pool = [...RCN_LATEST_VIDEOS, ...RCN_ARCHIVE_VIDEOS];
    const matched = playlist.videoIds
      .map((id) => pool.find((v) => v.id === id))
      .filter((v): v is (typeof pool)[number] => Boolean(v));
    return matched.length > 0 ? matched : RCN_LATEST_VIDEOS.slice(0, 4);
  }, [playlist]);

  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);

  const embedSrc = selectedVideoId
    ? ytEmbedUrl(selectedVideoId, true)
    : playlist.embeddableList
      ? ytPlaylistEmbedUrl(playlist.id)
      : ytMultiVideoEmbedUrl(
          seriesVideos.map((v) => v.id),
          false
        );

  return (
    <div data-page-namespace="messages">
      <section className="rcn-msg-audio-band" style={{ paddingTop: 112 }}>
        <div className="rcn-msg-container" style={{ paddingBottom: 56 }}>
          <div style={{ marginBottom: 18 }}>
            <Link
              to="/sermon-series/"
              style={{
                color: '#ffffff',
                fontFamily: 'var(--rcn-msg-font-heading)',
                fontSize: 12,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                opacity: 0.85,
              }}
            >
              ← Back to All Sermon Series
            </Link>
          </div>

          <h1
            style={{
              fontFamily: 'var(--rcn-msg-font-heading)',
              fontSize: 'clamp(26px, 3.6vw, 40px)',
              lineHeight: 1.2,
              color: '#ffffff',
              margin: '0 0 10px',
            }}
          >
            {playlist.title}
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.82)', margin: '0 0 24px', maxWidth: 680 }}>
            {playlist.description} ({playlist.videoCount} videos · {playlist.publishedLabel})
          </p>

          <div className="yrc-player" style={{ marginTop: 0 }}>
            <div className="yrc-player-video">
              <iframe
                key={embedSrc}
                src={embedSrc}
                title={playlist.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rcn-msg-gallery-section" style={{ paddingTop: 64, paddingBottom: 72 }}>
        <div className="rcn-msg-container">
          <h2 className="rcn-msg-section-title" style={{ fontSize: 28, marginBottom: 28 }}>
            Messages in This Series
          </h2>
          <div className="yrc-grid">
            {seriesVideos.map((vid) => (
              <article
                key={vid.id}
                className={`yrc-item${selectedVideoId === vid.id ? ' yrc-playing' : ''}`}
              >
                <figure className="yrc-thumb">
                  <button
                    type="button"
                    className="yrc-thumb-btn"
                    onClick={() => setSelectedVideoId(vid.id)}
                    aria-label={`Play ${vid.title}`}
                  >
                    <img src={vid.thumbnailUrl} alt={vid.title} className="yrc-thumb-img" />
                    <span className="yrc-thumb-play" aria-hidden="true">
                      <PlayTriangleIcon />
                    </span>
                  </button>
                </figure>
                <div className="yrc-item-meta">
                  <button
                    type="button"
                    className="yrc-item-title-btn"
                    title={vid.title}
                    onClick={() => setSelectedVideoId(vid.id)}
                  >
                    {vid.title}
                  </button>
                  <span className="yrc-item-sub">{vid.publishedLabel}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="rcn-msg-more-wrap">
            <Link to="/messages/" className="rcn-msg-more-btn">
              <span>VIEW ALL MESSAGES</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
