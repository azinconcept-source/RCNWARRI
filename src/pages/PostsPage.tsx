import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

export const PostsArchivePage: React.FC = () => {
  const { cms } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const publishedPosts = useMemo(
    () => cms.posts.articles.filter((p) => p.status === 'published'),
    [cms.posts.articles]
  );

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    publishedPosts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [publishedPosts]);

  const filteredPosts = useMemo(
    () =>
      selectedCategory === 'All'
        ? publishedPosts
        : publishedPosts.filter((p) => p.category === selectedCategory),
    [publishedPosts, selectedCategory]
  );

  const pageMeta = cms.pages.find((p) => p.slug === 'posts');

  return (
    <>
      <section className="page-banner">
        {pageMeta?.heroImage && (
          <img src={pageMeta.heroImage} alt="" className="page-banner__bg" aria-hidden="true" />
        )}
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; Posts
        </div>
        <div className="page-banner__container">
          <h1>{pageMeta?.title || 'Posts & Ministry Updates'}</h1>
          <p className="page-banner__subtitle">
            {pageMeta?.subtitle ||
              'Latest news, apostolic reflections, outreach reports, and prayer bulletins from RCN Warri.'}
          </p>
        </div>
      </section>

      <section className="mc-section">
        <div className="mc-container">
          {categories.length > 1 && (
            <div className="cms-posts-filter" role="tablist" aria-label="Filter posts by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat}
                  className={`cms-posts-filter__chip${selectedCategory === cat ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredPosts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '48px 0' }}>
              <h3>No published posts yet.</h3>
              <p>Publish new articles and updates anytime from Website Admin.</p>
            </div>
          ) : (
            <div className="series-grid">
              {filteredPosts.map((post) => (
                <article key={post.id} className="series-card">
                  <Link to={`/posts/${post.slug}/`} className="series-card__media" style={{ display: 'block' }}>
                    <img src={post.coverImage} alt={post.title} loading="lazy" />
                  </Link>
                  <div className="series-card__body">
                    <h6>
                      {post.category} • {post.publishedAt}
                    </h6>
                    <h3 style={{ marginTop: 8, fontSize: '1.45rem' }}>
                      <Link to={`/posts/${post.slug}/`} style={{ color: 'inherit' }}>
                        {post.title}
                      </Link>
                    </h3>
                    <p>{post.excerpt}</p>
                    <div style={{ marginTop: 14 }}>
                      <Link to={`/posts/${post.slug}/`} className="mc-button mc-button--teal">
                        Read Post
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export const PostDetailPage: React.FC = () => {
  const { slug } = useParams();
  const { cms } = useCms();

  const post =
    cms.posts.articles.find((p) => p.slug === slug && p.status === 'published') ||
    cms.posts.articles.find((p) => p.status === 'published');

  if (!post) {
    return (
      <section className="mc-section" style={{ paddingTop: 140 }}>
        <div className="mc-container" style={{ maxWidth: 820, textAlign: 'center' }}>
          <h1>Post Not Found</h1>
          <p>This post may have been moved or unpublished.</p>
          <Link to="/posts/" className="mc-button mc-button--teal" style={{ marginTop: 18 }}>
            Back to All Posts
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="page-banner">
        {post.coverImage && (
          <img src={post.coverImage} alt="" className="page-banner__bg" aria-hidden="true" />
        )}
        <div className="page-banner__breadcrumb">
          <Link to="/">Home</Link> &nbsp;›&nbsp; <Link to="/posts/">Posts</Link> &nbsp;›&nbsp;{' '}
          {post.title}
        </div>
        <div className="page-banner__container">
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.8rem', marginBottom: 10 }}>
            {post.category} • {post.publishedAt}
          </p>
          <h1>{post.title}</h1>
          <p className="page-banner__subtitle">By {post.author}</p>
        </div>
      </section>

      <section className="mc-section">
        <div className="mc-container" style={{ maxWidth: 820 }}>
          <div style={{ marginBottom: 24 }}>
            <Link to="/posts/" style={{ color: '#39a1b1', fontWeight: 700, fontSize: '0.88rem' }}>
              ← Back to All Posts
            </Link>
          </div>
          {post.content.map((para, idx) => (
            <p key={idx} style={{ fontSize: '1.1rem', lineHeight: 1.85, marginBottom: 20 }}>
              {para}
            </p>
          ))}
        </div>
      </section>
    </>
  );
};
