import React, { useState } from 'react';
import {
  CmsArticlePost,
  CmsContentState,
  CmsMediaAsset,
  CmsSocialPost,
  CmsTestimony,
} from '../../types/cms';
import { ASSETS } from '../../data/assets';
import { AdminImageField } from './AdminImageField';

interface AdminPostsModuleProps {
  draft: CmsContentState;
  setDraft: React.Dispatch<React.SetStateAction<CmsContentState>>;
  allMedia: CmsMediaAsset[];
  onUploadFile: (file: File, category?: string) => Promise<CmsMediaAsset>;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export const AdminPostsModule: React.FC<AdminPostsModuleProps> = ({
  draft,
  setDraft,
  allMedia,
  onUploadFile,
}) => {
  const [subTab, setSubTab] = useState<'testimonies' | 'articles' | 'social'>('testimonies');
  const [selectedTestimonyId, setSelectedTestimonyId] = useState<string>(
    draft.posts.testimonies[0]?.id || ''
  );
  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    draft.posts.articles[0]?.id || ''
  );

  const selectedTestimony =
    draft.posts.testimonies.find((t) => t.id === selectedTestimonyId) ||
    draft.posts.testimonies[0];
  const selectedArticle =
    draft.posts.articles.find((a) => a.id === selectedArticleId) || draft.posts.articles[0];

  const postsFeedSection = draft.sections.find((s) => s.id === 'postsFeed');

  // --- Testimonies helpers ---
  const updateTestimony = (id: string, patch: Partial<CmsTestimony>) => {
    setDraft((prev) => ({
      ...prev,
      posts: {
        ...prev.posts,
        testimonies: prev.posts.testimonies.map((t) => (t.id === id ? { ...t, ...patch } : t)),
      },
    }));
  };

  const setFeaturedTestimony = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      posts: {
        ...prev.posts,
        testimonies: prev.posts.testimonies.map((t) => ({ ...t, featured: t.id === id })),
      },
    }));
  };

  const moveTestimony = (idx: number, dir: -1 | 1) => {
    setDraft((prev) => {
      const list = [...prev.posts.testimonies];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, posts: { ...prev.posts, testimonies: list } };
    });
  };

  const addTestimony = () => {
    const id = `testimony-${Date.now()}`;
    const item: CmsTestimony = {
      id,
      slug: `testimony-${Date.now()}`,
      kicker: 'New Testimony | Encountering God’s Grace at RCN Warri',
      quote: '“God transformed my life and restored my prayer altar through RCN Warri.”',
      fullText:
        'Write the full testimony here so members and visitors can read and be encouraged by what the Lord has done.',
      duration: '03:30',
      congregation: 'The Refinery, Warri',
      image: ASSETS.home.storyLaurie,
      status: 'published',
      featured: false,
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    setDraft((prev) => ({
      ...prev,
      posts: { ...prev.posts, testimonies: [item, ...prev.posts.testimonies] },
    }));
    setSelectedTestimonyId(id);
  };

  const deleteTestimony = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      posts: {
        ...prev.posts,
        testimonies: prev.posts.testimonies.filter((t) => t.id !== id),
      },
    }));
  };

  // --- Articles helpers ---
  const updateArticle = (id: string, patch: Partial<CmsArticlePost>) => {
    setDraft((prev) => ({
      ...prev,
      posts: {
        ...prev.posts,
        articles: prev.posts.articles.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      },
    }));
  };

  const addArticle = () => {
    const id = `post-${Date.now()}`;
    const item: CmsArticlePost = {
      id,
      slug: `ministry-update-${Date.now()}`,
      title: 'New Ministry Post',
      category: 'Ministry Update',
      author: 'RCN Warri Media Team',
      excerpt: 'Write a short summary that introduces this article on the website.',
      content: [
        'Write the main body of your post here. Add as many paragraphs as you need.',
      ],
      coverImage: ASSETS.about.prayerBanner,
      status: 'published',
      featured: false,
      publishedAt: new Date().toISOString().slice(0, 10),
    };
    setDraft((prev) => ({
      ...prev,
      posts: { ...prev.posts, articles: [item, ...prev.posts.articles] },
    }));
    setSelectedArticleId(id);
  };

  const deleteArticle = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      posts: {
        ...prev.posts,
        articles: prev.posts.articles.filter((a) => a.id !== id),
      },
    }));
  };

  // --- Social posts helpers ---
  const updateSocialPost = (id: string, patch: Partial<CmsSocialPost>) => {
    setDraft((prev) => ({
      ...prev,
      posts: {
        ...prev.posts,
        socialPosts: prev.posts.socialPosts.map((p) => (p.id === id ? { ...p, ...patch } : p)),
      },
    }));
  };

  return (
    <div className="wa-module">
      <div className="wa-subtabs" role="tablist" aria-label="Posts sections">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'testimonies'}
          className={`wa-subtab${subTab === 'testimonies' ? ' is-active' : ''}`}
          onClick={() => setSubTab('testimonies')}
        >
          Our Testimonies ({draft.posts.testimonies.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'articles'}
          className={`wa-subtab${subTab === 'articles' ? ' is-active' : ''}`}
          onClick={() => setSubTab('articles')}
        >
          Blog &amp; Ministry Posts ({draft.posts.articles.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'social'}
          className={`wa-subtab${subTab === 'social' ? ' is-active' : ''}`}
          onClick={() => setSubTab('social')}
        >
          Social Feed Gallery ({draft.posts.socialPosts.length})
        </button>
      </div>

      {/* SUBTAB 1: OUR TESTIMONIES */}
      {subTab === 'testimonies' && (
        <section className="wa-card">
          <div className="wa-card__header">
            <div>
              <h2>Our Testimonies</h2>
              <p className="wa-muted">
                Powers the Homepage &ldquo;Our Testimonies&rdquo; section and the /testimonies/
                archive.
              </p>
            </div>
            <button type="button" className="wa-btn wa-btn--primary" onClick={addTestimony}>
              + New Testimony
            </button>
          </div>

          <div className="wa-split-editor">
            <div className="wa-split-editor__list">
              <div className="wa-list-scroll">
                {draft.posts.testimonies.map((t, idx) => (
                  <div
                    key={t.id}
                    className={`wa-list-item-wrap${selectedTestimony?.id === t.id ? ' is-active' : ''}`}
                  >
                    <button
                      type="button"
                      className="wa-list-item__main"
                      onClick={() => setSelectedTestimonyId(t.id)}
                    >
                      <div className="wa-list-item__top">
                        <strong>{t.kicker}</strong>
                        <span className={`wa-badge wa-badge--${t.status}`}>{t.status}</span>
                      </div>
                      <div className="wa-list-item__meta">
                        <span>{t.congregation}</span>
                        {t.featured && <span className="wa-badge wa-badge--featured">Featured</span>}
                      </div>
                    </button>
                    <div className="wa-reorder-col">
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === 0}
                        title="Move up"
                        onClick={() => moveTestimony(idx, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === draft.posts.testimonies.length - 1}
                        title="Move down"
                        onClick={() => moveTestimony(idx, 1)}
                      >
                        ↓
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {selectedTestimony && (
              <div className="wa-split-editor__detail">
                <div className="wa-detail-header">
                  <div>
                    <h3>Edit Testimony</h3>
                    <div className="wa-muted">
                      Link:{' '}
                      <a
                        href={`/testimonies/${selectedTestimony.slug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wa-link"
                      >
                        /testimonies/{selectedTestimony.slug}/ ↗
                      </a>
                    </div>
                  </div>
                  <div className="wa-inline-actions">
                    <button
                      type="button"
                      className={`wa-btn wa-btn--sm ${selectedTestimony.featured ? 'wa-btn--primary' : 'wa-btn--secondary'}`}
                      onClick={() => setFeaturedTestimony(selectedTestimony.id)}
                    >
                      {selectedTestimony.featured ? '★ Featured #1' : 'Set as Featured'}
                    </button>
                    <select
                      className="wa-select wa-select--sm"
                      value={selectedTestimony.status}
                      onChange={(e) =>
                        updateTestimony(selectedTestimony.id, {
                          status: e.target.value as 'published' | 'draft',
                        })
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                    <button
                      type="button"
                      className="wa-btn wa-btn--danger wa-btn--sm"
                      onClick={() => deleteTestimony(selectedTestimony.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="wa-field">
                  <label className="wa-label">Testimony Headline / Title</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={selectedTestimony.kicker}
                    onChange={(e) =>
                      updateTestimony(selectedTestimony.id, { kicker: e.target.value })
                    }
                  />
                </div>

                <div className="wa-grid-3">
                  <div className="wa-field">
                    <label className="wa-label">Location / Hub</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedTestimony.congregation}
                      onChange={(e) =>
                        updateTestimony(selectedTestimony.id, { congregation: e.target.value })
                      }
                    />
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">Video Duration</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedTestimony.duration}
                      placeholder="03:42"
                      onChange={(e) =>
                        updateTestimony(selectedTestimony.id, { duration: e.target.value })
                      }
                    />
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">URL Slug</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedTestimony.slug}
                      onChange={(e) =>
                        updateTestimony(selectedTestimony.id, { slug: slugify(e.target.value) })
                      }
                    />
                  </div>
                </div>

                <AdminImageField
                  label="Thumbnail Cover Image"
                  value={selectedTestimony.image}
                  onChange={(url) => updateTestimony(selectedTestimony.id, { image: url })}
                  mediaList={allMedia}
                  onUploadFile={(file) => onUploadFile(file, 'Testimonies & Social')}
                />

                <div className="wa-field">
                  <label className="wa-label">Card Quote / Excerpt</label>
                  <textarea
                    className="wa-textarea"
                    rows={2}
                    value={selectedTestimony.quote}
                    onChange={(e) =>
                      updateTestimony(selectedTestimony.id, { quote: e.target.value })
                    }
                  />
                </div>

                <div className="wa-field">
                  <label className="wa-label">Full Testimony Text</label>
                  <textarea
                    className="wa-textarea"
                    rows={5}
                    value={selectedTestimony.fullText}
                    onChange={(e) =>
                      updateTestimony(selectedTestimony.id, { fullText: e.target.value })
                    }
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SUBTAB 2: BLOG & MINISTRY POSTS */}
      {subTab === 'articles' && (
        <section className="wa-card">
          <div className="wa-card__header">
            <div>
              <h2>Blog &amp; Ministry Posts</h2>
              <p className="wa-muted">
                Published articles appear on /posts/ and optionally on the Homepage Posts section.
              </p>
            </div>
            <div className="wa-inline-actions">
              {postsFeedSection && (
                <label className="wa-switch-inline">
                  <input
                    type="checkbox"
                    checked={postsFeedSection.visible}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        sections: prev.sections.map((s) =>
                          s.id === 'postsFeed' ? { ...s, visible: e.target.checked } : s
                        ),
                      }))
                    }
                  />
                  <span>Show on Homepage</span>
                </label>
              )}
              <button type="button" className="wa-btn wa-btn--primary" onClick={addArticle}>
                + New Post
              </button>
            </div>
          </div>

          <div className="wa-split-editor">
            <div className="wa-split-editor__list">
              <div className="wa-list-scroll">
                {draft.posts.articles.map((a) => (
                  <button
                    key={a.id}
                    type="button"
                    className={`wa-list-item${selectedArticle?.id === a.id ? ' is-active' : ''}`}
                    onClick={() => setSelectedArticleId(a.id)}
                  >
                    <div className="wa-list-item__top">
                      <strong>{a.title}</strong>
                      <span className={`wa-badge wa-badge--${a.status}`}>{a.status}</span>
                    </div>
                    <div className="wa-list-item__meta">
                      <span>{a.category}</span>
                      <span>• {a.publishedAt}</span>
                    </div>
                  </button>
                ))}
                {draft.posts.articles.length === 0 && (
                  <div className="wa-empty">No posts yet. Click &ldquo;+ New Post&rdquo; to create one.</div>
                )}
              </div>
            </div>

            {selectedArticle && (
              <div className="wa-split-editor__detail">
                <div className="wa-detail-header">
                  <div>
                    <h3>{selectedArticle.title}</h3>
                    <div className="wa-muted">
                      Public URL:{' '}
                      <a
                        href={`/posts/${selectedArticle.slug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="wa-link"
                      >
                        /posts/{selectedArticle.slug}/ ↗
                      </a>
                    </div>
                  </div>
                  <div className="wa-inline-actions">
                    <select
                      className="wa-select wa-select--sm"
                      value={selectedArticle.status}
                      onChange={(e) =>
                        updateArticle(selectedArticle.id, {
                          status: e.target.value as 'published' | 'draft',
                        })
                      }
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                    </select>
                    <button
                      type="button"
                      className="wa-btn wa-btn--danger wa-btn--sm"
                      onClick={() => deleteArticle(selectedArticle.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="wa-grid-2">
                  <div className="wa-field">
                    <label className="wa-label">Post Title</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedArticle.title}
                      onChange={(e) => updateArticle(selectedArticle.id, { title: e.target.value })}
                    />
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">URL Slug</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedArticle.slug}
                      onChange={(e) =>
                        updateArticle(selectedArticle.id, { slug: slugify(e.target.value) })
                      }
                    />
                  </div>
                </div>

                <div className="wa-grid-3">
                  <div className="wa-field">
                    <label className="wa-label">Category</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedArticle.category}
                      onChange={(e) =>
                        updateArticle(selectedArticle.id, { category: e.target.value })
                      }
                    />
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">Author</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedArticle.author}
                      onChange={(e) =>
                        updateArticle(selectedArticle.id, { author: e.target.value })
                      }
                    />
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">Publish Date</label>
                    <input
                      type="date"
                      className="wa-input"
                      value={selectedArticle.publishedAt}
                      onChange={(e) =>
                        updateArticle(selectedArticle.id, { publishedAt: e.target.value })
                      }
                    />
                  </div>
                </div>

                <AdminImageField
                  label="Cover Image"
                  value={selectedArticle.coverImage}
                  onChange={(url) => updateArticle(selectedArticle.id, { coverImage: url })}
                  mediaList={allMedia}
                  onUploadFile={(file) => onUploadFile(file, 'Posts')}
                />

                <div className="wa-field">
                  <label className="wa-label">Excerpt / Summary</label>
                  <textarea
                    className="wa-textarea"
                    rows={2}
                    value={selectedArticle.excerpt}
                    onChange={(e) =>
                      updateArticle(selectedArticle.id, { excerpt: e.target.value })
                    }
                  />
                </div>

                <div className="wa-field">
                  <div className="wa-field__row">
                    <label className="wa-label">Article Paragraphs</label>
                    <button
                      type="button"
                      className="wa-btn wa-btn--secondary wa-btn--sm"
                      onClick={() =>
                        updateArticle(selectedArticle.id, {
                          content: [...selectedArticle.content, 'New paragraph...'],
                        })
                      }
                    >
                      + Add Paragraph
                    </button>
                  </div>
                  <div className="wa-stack-sm">
                    {selectedArticle.content.map((para, idx) => (
                      <div key={idx} className="wa-para-row">
                        <textarea
                          className="wa-textarea"
                          rows={3}
                          value={para}
                          onChange={(e) => {
                            const next = [...selectedArticle.content];
                            next[idx] = e.target.value;
                            updateArticle(selectedArticle.id, { content: next });
                          }}
                        />
                        {selectedArticle.content.length > 1 && (
                          <button
                            type="button"
                            className="wa-icon-btn"
                            title="Remove paragraph"
                            onClick={() =>
                              updateArticle(selectedArticle.id, {
                                content: selectedArticle.content.filter((_, i) => i !== idx),
                              })
                            }
                          >
                            ×
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* SUBTAB 3: SOCIAL COLLAGE POSTS */}
      {subTab === 'social' && (
        <section className="wa-card">
          <div className="wa-card__header">
            <div>
              <h2>Follow Us @rcnwarri Gallery Tiles</h2>
              <p className="wa-muted">
                Control each photo/video tile in the homepage staggered social gallery.
              </p>
            </div>
          </div>

          <div className="wa-stack-md">
            {draft.posts.socialPosts.map((tile, idx) => (
              <div key={tile.id} className="wa-item-box">
                <div className="wa-item-box__header">
                  <strong>
                    Tile #{idx + 1} ({tile.area})
                  </strong>
                  <label className="wa-switch-inline">
                    <input
                      type="checkbox"
                      checked={tile.visible}
                      onChange={(e) => updateSocialPost(tile.id, { visible: e.target.checked })}
                    />
                    <span>Visible</span>
                  </label>
                </div>

                <div className="wa-grid-2">
                  <AdminImageField
                    label="Tile Image"
                    value={tile.image}
                    onChange={(url) => updateSocialPost(tile.id, { image: url })}
                    mediaList={allMedia}
                    onUploadFile={(file) => onUploadFile(file, 'Testimonies & Social')}
                  />
                  <div>
                    <div className="wa-field">
                      <label className="wa-label">Caption / Alt Text</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={tile.caption}
                        onChange={(e) => updateSocialPost(tile.id, { caption: e.target.value })}
                      />
                    </div>
                    <div className="wa-grid-2">
                      <div className="wa-field">
                        <label className="wa-label">Post Link URL</label>
                        <input
                          type="url"
                          className="wa-input"
                          value={tile.href}
                          onChange={(e) => updateSocialPost(tile.id, { href: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Badge Type</label>
                        <select
                          className="wa-select"
                          value={tile.type}
                          onChange={(e) =>
                            updateSocialPost(tile.id, {
                              type: e.target.value as CmsSocialPost['type'],
                            })
                          }
                        >
                          <option value="photo">Photo</option>
                          <option value="carousel">Carousel</option>
                          <option value="video">Video</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
