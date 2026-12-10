import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { PlayTriangleIcon } from '../components/Icons';
import { VideoModal, VideoModalData } from '../components/VideoModal';

export const StoriesArchivePage: React.FC = () => {
  const { cms } = useCms();
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);

  const testimonies = useMemo(
    () => cms.posts.testimonies.filter((t) => t.status === 'published'),
    [cms.posts.testimonies]
  );

  const pageMeta = cms.pages.find((p) => p.slug === 'testimonies');
  const sectionMeta = cms.sections.find((s) => s.id === 'testimonies');
  const playLabel = sectionMeta?.secondaryLabel || 'Watch Testimony';

  return (
    <>
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />

      <section className="page-banner">
        {pageMeta?.heroImage && (
          <img src={pageMeta.heroImage} alt="" className="page-banner__bg" aria-hidden="true" />
        )}
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Testimonies
        </div>
        <div className="page-banner__container">
          <h1>{pageMeta?.title || sectionMeta?.heading || 'Our Testimonies'}</h1>
          <p className="page-banner__subtitle">
            {pageMeta?.subtitle ||
              'Real testimonies of believers at Remnant Christian Network Warri encountering the hope, grace, and transforming power of Jesus.'}
          </p>
        </div>
      </section>

      <section className="mc-section">
        <div className="mc-container">
          <div className="series-grid">
            {testimonies.map((story) => (
              <div key={story.id} className="series-card">
                <div
                  className="series-card__media"
                  style={{ cursor: 'pointer' }}
                  role="button"
                  tabIndex={0}
                  onClick={() =>
                    setActiveVideo({
                      title: story.kicker,
                      subtitle: `RCN Warri • ${story.congregation}`,
                      description: story.fullText,
                      poster: story.image,
                      duration: story.duration,
                    })
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveVideo({
                        title: story.kicker,
                        subtitle: `RCN Warri • ${story.congregation}`,
                        description: story.fullText,
                        poster: story.image,
                        duration: story.duration,
                      });
                    }
                  }}
                >
                  <img src={story.image} alt={story.kicker} />
                  <span
                    className="mc-play-button"
                    style={{ position: 'absolute', bottom: 18, left: 18 }}
                  >
                    <span className="mc-play-button__icon">
                      <PlayTriangleIcon />
                    </span>
                    <span className="mc-play-button__label">{playLabel}</span>
                  </span>
                </div>
                <div className="series-card__body">
                  <h6>{story.congregation}</h6>
                  <h3 style={{ marginTop: 8, fontSize: '1.5rem' }}>
                    <Link to={`/testimonies/${story.slug}/`} style={{ color: 'inherit' }}>
                      {story.kicker}
                    </Link>
                  </h3>
                  <p>{story.fullText}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export const StoryDetailPage: React.FC<{ slug?: string }> = ({ slug: propSlug }) => {
  const params = useParams();
  const slug = propSlug || params.slug || '';
  const { cms } = useCms();
  const published = cms.posts.testimonies.filter((s) => s.status === 'published');
  const story = published.find((s) => s.slug === slug) || published[0];
  const [activeVideo, setActiveVideo] = useState<VideoModalData | null>(null);

  if (!story) {
    return (
      <section className="mc-section" style={{ paddingTop: 140 }}>
        <div className="mc-container" style={{ maxWidth: 820, textAlign: 'center' }}>
          <h1>Testimony Not Found</h1>
          <Link to="/testimonies/" className="mc-button mc-button--teal" style={{ marginTop: 18 }}>
            Back to All Testimonies
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <VideoModal video={activeVideo} onClose={() => setActiveVideo(null)} />

      <section className="series-hero">
        <div className="mc-container" style={{ maxWidth: 960 }}>
          <div style={{ marginBottom: 18 }}>
            <Link
              to="/testimonies/"
              style={{
                color: '#7bc7cf',
                fontSize: '0.875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              ← Back to All Testimonies
            </Link>
          </div>
          <h6 style={{ color: '#7bc7cf', marginBottom: 10 }}>
            RCN Warri Testimonies • {story.congregation}
          </h6>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.1rem, 4vw, 3.25rem)', marginBottom: 28 }}>
            {story.kicker}
          </h1>

          <div
            className="series-player-preview"
            onClick={() =>
              setActiveVideo({
                title: story.kicker,
                subtitle: `RCN Warri • ${story.congregation}`,
                description: story.fullText,
                poster: story.image,
                duration: story.duration,
              })
            }
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveVideo({
                  title: story.kicker,
                  subtitle: `RCN Warri • ${story.congregation}`,
                  description: story.fullText,
                  poster: story.image,
                  duration: story.duration,
                });
              }
            }}
          >
            <img src={story.image} alt={story.kicker} />
            <span className="mc-play-button">
              <span className="mc-play-button__icon">
                <PlayTriangleIcon />
              </span>
              <span className="mc-play-button__label">Watch Testimony ({story.duration})</span>
            </span>
          </div>

          <p
            style={{
              marginTop: 32,
              fontSize: '1.15rem',
              lineHeight: 1.8,
              color: 'hsla(0,0%,100%,0.9)',
            }}
          >
            {story.fullText}
          </p>
        </div>
      </section>
    </>
  );
};
