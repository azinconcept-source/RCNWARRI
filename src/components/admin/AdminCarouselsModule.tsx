import React, { useState } from 'react';
import {
  CmsBookItem,
  CmsContentState,
  CmsHeroBackground,
  CmsHeroSlide,
  CmsHomeProgramCard,
  CmsLoopMorphSlide,
  CmsLoopStage,
  CmsMediaAsset,
  CmsUpcomingProgramCard,
} from '../../types/cms';
import { ASSETS } from '../../data/assets';
import { AdminImageField } from './AdminImageField';

interface AdminCarouselsModuleProps {
  draft: CmsContentState;
  setDraft: React.Dispatch<React.SetStateAction<CmsContentState>>;
  allMedia: CmsMediaAsset[];
  onUploadFile: (file: File, category?: string) => Promise<CmsMediaAsset>;
}

type CarouselSubTab = 'hero' | 'programs' | 'upcoming' | 'books' | 'loop';

function reorderArray<T>(list: T[], idx: number, dir: -1 | 1): T[] {
  const target = idx + dir;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  [copy[idx], copy[target]] = [copy[target], copy[idx]];
  return copy;
}

export const AdminCarouselsModule: React.FC<AdminCarouselsModuleProps> = ({
  draft,
  setDraft,
  allMedia,
  onUploadFile,
}) => {
  const [subTab, setSubTab] = useState<CarouselSubTab>('programs');
  const c = draft.carousels;

  const patchCarousels = (patch: Partial<typeof c>) => {
    setDraft((prev) => ({
      ...prev,
      carousels: { ...prev.carousels, ...patch },
    }));
  };

  return (
    <div className="wa-module">
      <div className="wa-subtabs" role="tablist" aria-label="Carousels manager">
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'programs'}
          className={`wa-subtab${subTab === 'programs' ? ' is-active' : ''}`}
          onClick={() => setSubTab('programs')}
        >
          Home Programs ({c.homePrograms.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'upcoming'}
          className={`wa-subtab${subTab === 'upcoming' ? ' is-active' : ''}`}
          onClick={() => setSubTab('upcoming')}
        >
          Upcoming Deck ({c.upcomingPrograms.length + (c.upcomingFeaturedCard.enabled ? 1 : 0)})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'hero'}
          className={`wa-subtab${subTab === 'hero' ? ' is-active' : ''}`}
          onClick={() => setSubTab('hero')}
        >
          Hero Slider ({c.heroSlides.length} / {c.heroBackgrounds.length} imgs)
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'books'}
          className={`wa-subtab${subTab === 'books' ? ' is-active' : ''}`}
          onClick={() => setSubTab('books')}
        >
          Books Showcase ({c.books.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={subTab === 'loop'}
          className={`wa-subtab${subTab === 'loop' ? ' is-active' : ''}`}
          onClick={() => setSubTab('loop')}
        >
          Loop Dial ({c.loopStages.length})
        </button>
      </div>

      {/* 1. HOME PROGRAMS CAROUSEL */}
      {subTab === 'programs' && (
        <section className="wa-card">
          <div className="wa-card__header">
            <div>
              <h2>Home Programs Expandable Carousel</h2>
              <p className="wa-muted">
                Cards shown in the 2-column horizontal slider right below the hero. Clicking a card
                opens the full-screen pop-out overlay.
              </p>
            </div>
            <button
              type="button"
              className="wa-btn wa-btn--primary"
              onClick={() => {
                const newCard: CmsHomeProgramCard = {
                  id: `prog-${Date.now()}`,
                  imageSrc: ASSETS.home.event1,
                  title: 'New Church Program',
                  description: 'Short teaser displayed directly on the carousel card.',
                  summary: 'Full overview displayed inside the pop-out overlay modal when clicked.',
                  details: [
                    'Schedule: Weekly / Special Gathering',
                    'Location: The Refinery, Okpaka Junction, Warri',
                  ],
                  ctaLabel: 'Plan Your Visit',
                  ctaTo: '/visit/',
                  visible: true,
                };
                patchCarousels({ homePrograms: [...c.homePrograms, newCard] });
              }}
            >
              + Add Carousel Card
            </button>
          </div>

          <div className="wa-grid-2 wa-mb-md">
            <label className="wa-check">
              <input
                type="checkbox"
                checked={c.homeProgramsAutoSlide}
                onChange={(e) => patchCarousels({ homeProgramsAutoSlide: e.target.checked })}
              />
              <span>Auto-slide Home Programs carousel</span>
            </label>
            <div className="wa-field">
              <label className="wa-label">Auto-Slide Speed (ms)</label>
              <input
                type="number"
                min={2000}
                max={15000}
                step={200}
                className="wa-input"
                value={c.homeProgramsIntervalMs}
                onChange={(e) =>
                  patchCarousels({ homeProgramsIntervalMs: Number(e.target.value) || 4200 })
                }
              />
            </div>
          </div>

          <div className="wa-stack-md">
            {c.homePrograms.map((card, idx) => {
              const updateCard = (patch: Partial<CmsHomeProgramCard>) =>
                patchCarousels({
                  homePrograms: c.homePrograms.map((item) =>
                    item.id === card.id ? { ...item, ...patch } : item
                  ),
                });

              return (
                <div key={card.id} className="wa-item-box">
                  <div className="wa-item-box__header">
                    <div className="wa-inline-actions">
                      <span className="wa-order-num">{String(idx + 1).padStart(2, '0')}</span>
                      <strong>{card.title || 'Untitled Program'}</strong>
                    </div>
                    <div className="wa-inline-actions">
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          patchCarousels({ homePrograms: reorderArray(c.homePrograms, idx, -1) })
                        }
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === c.homePrograms.length - 1}
                        onClick={() =>
                          patchCarousels({ homePrograms: reorderArray(c.homePrograms, idx, 1) })
                        }
                      >
                        ↓
                      </button>
                      <label className="wa-switch-inline">
                        <input
                          type="checkbox"
                          checked={card.visible}
                          onChange={(e) => updateCard({ visible: e.target.checked })}
                        />
                        <span>Visible</span>
                      </label>
                      <button
                        type="button"
                        className="wa-btn wa-btn--danger wa-btn--xs"
                        onClick={() =>
                          patchCarousels({
                            homePrograms: c.homePrograms.filter((item) => item.id !== card.id),
                          })
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <AdminImageField
                    label="Card Cover Image"
                    value={card.imageSrc}
                    onChange={(url) => updateCard({ imageSrc: url })}
                    mediaList={allMedia}
                    onUploadFile={(file) => onUploadFile(file, 'Events & Programs')}
                  />

                  <div className="wa-grid-2">
                    <div className="wa-field">
                      <label className="wa-label">Program Title</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={card.title}
                        onChange={(e) => updateCard({ title: e.target.value })}
                      />
                    </div>
                    <div className="wa-field">
                      <label className="wa-label">Card Short Teaser</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={card.description}
                        onChange={(e) => updateCard({ description: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="wa-field">
                    <label className="wa-label">Pop-Out Overlay Summary</label>
                    <textarea
                      className="wa-textarea"
                      rows={2}
                      value={card.summary}
                      onChange={(e) => updateCard({ summary: e.target.value })}
                    />
                  </div>

                  <div className="wa-field">
                    <label className="wa-label">Pop-Out Bullet Details (one item per line)</label>
                    <textarea
                      className="wa-textarea"
                      rows={3}
                      value={card.details.join('\n')}
                      onChange={(e) =>
                        updateCard({
                          details: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>

                  <div className="wa-grid-2">
                    <div className="wa-field">
                      <label className="wa-label">Pop-Out CTA Label</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={card.ctaLabel}
                        onChange={(e) => updateCard({ ctaLabel: e.target.value })}
                      />
                    </div>
                    <div className="wa-field">
                      <label className="wa-label">Pop-Out CTA Link</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={card.ctaTo}
                        onChange={(e) => updateCard({ ctaTo: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. UPCOMING PROGRAMS STACKED DECK */}
      {subTab === 'upcoming' && (
        <div className="wa-stack-md">
          {/* Card 01 Featured Banner */}
          <section className="wa-card">
            <div className="wa-card__header">
              <div>
                <h2>Featured Banner Card (Card 01)</h2>
                <p className="wa-muted">
                  Full-bleed image banner card at the top of the UPCOMING PROGRAMS sticky stack.
                </p>
              </div>
              <label className="wa-switch-inline">
                <input
                  type="checkbox"
                  checked={c.upcomingFeaturedCard.enabled}
                  onChange={(e) =>
                    patchCarousels({
                      upcomingFeaturedCard: {
                        ...c.upcomingFeaturedCard,
                        enabled: e.target.checked,
                      },
                    })
                  }
                />
                <span>{c.upcomingFeaturedCard.enabled ? 'Visible' : 'Hidden'}</span>
              </label>
            </div>

            <div className="wa-grid-3">
              <div className="wa-field">
                <label className="wa-label">Tab Title</label>
                <input
                  type="text"
                  className="wa-input"
                  value={c.upcomingFeaturedCard.title}
                  onChange={(e) =>
                    patchCarousels({
                      upcomingFeaturedCard: { ...c.upcomingFeaturedCard, title: e.target.value },
                    })
                  }
                />
              </div>
              <div className="wa-field">
                <label className="wa-label">Right Tab Meta (Optional)</label>
                <input
                  type="text"
                  className="wa-input"
                  value={c.upcomingFeaturedCard.tabMeta}
                  placeholder="Leave empty to hide"
                  onChange={(e) =>
                    patchCarousels({
                      upcomingFeaturedCard: { ...c.upcomingFeaturedCard, tabMeta: e.target.value },
                    })
                  }
                />
              </div>
              <div className="wa-field">
                <label className="wa-label">Link Destination</label>
                <input
                  type="text"
                  className="wa-input"
                  value={c.upcomingFeaturedCard.to}
                  onChange={(e) =>
                    patchCarousels({
                      upcomingFeaturedCard: { ...c.upcomingFeaturedCard, to: e.target.value },
                    })
                  }
                />
              </div>
            </div>

            <AdminImageField
              label="Featured Banner Artwork"
              value={c.upcomingFeaturedCard.image}
              onChange={(url) =>
                setDraft((prev) => ({
                  ...prev,
                  imageSlots: { ...prev.imageSlots, featuredProgramBanner: url },
                  carousels: {
                    ...prev.carousels,
                    upcomingFeaturedCard: { ...prev.carousels.upcomingFeaturedCard, image: url },
                  },
                }))
              }
              mediaList={allMedia}
              onUploadFile={(file) => onUploadFile(file, 'Banners & Home')}
            />
          </section>

          {/* Stacked Program Cards */}
          <section className="wa-card">
            <div className="wa-card__header">
              <div>
                <h2>Upcoming Program Stack Cards</h2>
                <p className="wa-muted">
                  Leave &ldquo;CTA Label&rdquo; blank to hide both the top-right arrow label and
                  card button (like on Warri Conclave).
                </p>
              </div>
              <button
                type="button"
                className="wa-btn wa-btn--primary"
                onClick={() => {
                  const next: CmsUpcomingProgramCard = {
                    id: `upcoming-${Date.now()}`,
                    badge: 'Upcoming Program • RCN Warri',
                    title: 'New Special Program',
                    subtitle: 'Word ministry, prophetic worship, and corporate intercession',
                    meta: 'The Refinery • Okpaka Junction, Warri, Delta State',
                    ctaLabel: '',
                    to: '/events/',
                    image: ASSETS.home.heroBg1,
                    alt: 'RCN Warri upcoming program',
                    visible: true,
                  };
                  patchCarousels({ upcomingPrograms: [...c.upcomingPrograms, next] });
                }}
              >
                + Add Stack Card
              </button>
            </div>

            <div className="wa-stack-md">
              {c.upcomingPrograms.map((prog, idx) => {
                const updateProg = (patch: Partial<CmsUpcomingProgramCard>) =>
                  patchCarousels({
                    upcomingPrograms: c.upcomingPrograms.map((p) =>
                      p.id === prog.id ? { ...p, ...patch } : p
                    ),
                  });

                return (
                  <div key={prog.id} className="wa-item-box">
                    <div className="wa-item-box__header">
                      <div className="wa-inline-actions">
                        <span className="wa-order-num">
                          {String(idx + (c.upcomingFeaturedCard.enabled ? 2 : 1)).padStart(2, '0')}
                        </span>
                        <strong>{prog.title}</strong>
                      </div>
                      <div className="wa-inline-actions">
                        <button
                          type="button"
                          className="wa-mini-btn"
                          disabled={idx === 0}
                          onClick={() =>
                            patchCarousels({
                              upcomingPrograms: reorderArray(c.upcomingPrograms, idx, -1),
                            })
                          }
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="wa-mini-btn"
                          disabled={idx === c.upcomingPrograms.length - 1}
                          onClick={() =>
                            patchCarousels({
                              upcomingPrograms: reorderArray(c.upcomingPrograms, idx, 1),
                            })
                          }
                        >
                          ↓
                        </button>
                        <label className="wa-switch-inline">
                          <input
                            type="checkbox"
                            checked={prog.visible}
                            onChange={(e) => updateProg({ visible: e.target.checked })}
                          />
                          <span>Visible</span>
                        </label>
                        <button
                          type="button"
                          className="wa-btn wa-btn--danger wa-btn--xs"
                          onClick={() =>
                            patchCarousels({
                              upcomingPrograms: c.upcomingPrograms.filter((p) => p.id !== prog.id),
                            })
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                    <AdminImageField
                      label="Card Background Image"
                      value={prog.image}
                      onChange={(url) => updateProg({ image: url })}
                      mediaList={allMedia}
                      onUploadFile={(file) => onUploadFile(file, 'Hero')}
                    />

                    <div className="wa-grid-2">
                      <div className="wa-field">
                        <label className="wa-label">Program Title</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={prog.title}
                          onChange={(e) => updateProg({ title: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Badge Pill</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={prog.badge}
                          onChange={(e) => updateProg({ badge: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="wa-grid-2">
                      <div className="wa-field">
                        <label className="wa-label">Subtitle</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={prog.subtitle}
                          onChange={(e) => updateProg({ subtitle: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Venue / Meta Line</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={prog.meta}
                          onChange={(e) => updateProg({ meta: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="wa-grid-2">
                      <div className="wa-field">
                        <label className="wa-label">CTA Button Label (Optional)</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={prog.ctaLabel}
                          placeholder="Leave blank to hide CTA buttons"
                          onChange={(e) => updateProg({ ctaLabel: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Destination Link</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={prog.to}
                          onChange={(e) => updateProg({ to: e.target.value })}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* 3. HERO CAROUSEL */}
      {subTab === 'hero' && (
        <div className="wa-stack-md">
          <section className="wa-card">
            <div className="wa-card__header">
              <div>
                <h2>Hero Pillar Headlines ({c.heroSlides.length})</h2>
                <p className="wa-muted">
                  Rotating headlines and bottom pillar tabs (RAISE / RESTORE / REVIVE / RENEW).
                </p>
              </div>
              <div className="wa-inline-actions">
                <input
                  type="number"
                  min={2500}
                  max={20000}
                  step={500}
                  className="wa-input wa-input--sm"
                  style={{ width: 120 }}
                  value={c.heroIntervalMs}
                  title="Auto-advance interval in milliseconds"
                  onChange={(e) =>
                    patchCarousels({ heroIntervalMs: Number(e.target.value) || 6500 })
                  }
                />
                <button
                  type="button"
                  className="wa-btn wa-btn--primary"
                  onClick={() => {
                    const next: CmsHeroSlide = {
                      id: `hero-slide-${Date.now()}`,
                      pillar: 'REACH',
                      headline: 'Reaching Warri and the nations with Apostolic power.',
                      alt: 'RCN Warri hero slide',
                      visible: true,
                    };
                    patchCarousels({ heroSlides: [...c.heroSlides, next] });
                  }}
                >
                  + Add Pillar Slide
                </button>
              </div>
            </div>

            <div className="wa-stack-sm">
              {c.heroSlides.map((slide, idx) => (
                <div key={slide.id} className="wa-item-box">
                  <div className="wa-item-box__header">
                    <div className="wa-inline-actions">
                      <span className="wa-order-num">{String(idx + 1).padStart(2, '0')}</span>
                      <strong>{slide.pillar}</strong>
                    </div>
                    <div className="wa-inline-actions">
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === 0}
                        onClick={() =>
                          patchCarousels({ heroSlides: reorderArray(c.heroSlides, idx, -1) })
                        }
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === c.heroSlides.length - 1}
                        onClick={() =>
                          patchCarousels({ heroSlides: reorderArray(c.heroSlides, idx, 1) })
                        }
                      >
                        ↓
                      </button>
                      <label className="wa-switch-inline">
                        <input
                          type="checkbox"
                          checked={slide.visible}
                          onChange={(e) =>
                            patchCarousels({
                              heroSlides: c.heroSlides.map((s) =>
                                s.id === slide.id ? { ...s, visible: e.target.checked } : s
                              ),
                            })
                          }
                        />
                        <span>Visible</span>
                      </label>
                      {c.heroSlides.length > 1 && (
                        <button
                          type="button"
                          className="wa-btn wa-btn--danger wa-btn--xs"
                          onClick={() =>
                            patchCarousels({
                              heroSlides: c.heroSlides.filter((s) => s.id !== slide.id),
                            })
                          }
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="wa-grid-3">
                    <div className="wa-field">
                      <label className="wa-label">Pillar Label</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={slide.pillar}
                        onChange={(e) =>
                          patchCarousels({
                            heroSlides: c.heroSlides.map((s) =>
                              s.id === slide.id ? { ...s, pillar: e.target.value } : s
                            ),
                          })
                        }
                      />
                    </div>
                    <div className="wa-field wa-col-span-2">
                      <label className="wa-label">Hero Headline</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={slide.headline}
                        onChange={(e) =>
                          patchCarousels({
                            heroSlides: c.heroSlides.map((s) =>
                              s.id === slide.id ? { ...s, headline: e.target.value } : s
                            ),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="wa-card">
            <div className="wa-card__header">
              <div>
                <h2>Hero Background Photos ({c.heroBackgrounds.length})</h2>
                <p className="wa-muted">
                  Full-bleed Ken Burns photographs cycled behind the hero headline.
                </p>
              </div>
              <button
                type="button"
                className="wa-btn wa-btn--primary"
                onClick={() => {
                  const next: CmsHeroBackground = {
                    id: `hero-bg-${Date.now()}`,
                    image: ASSETS.home.heroBg1,
                    alt: 'RCN Warri worship gathering',
                    visible: true,
                  };
                  patchCarousels({ heroBackgrounds: [...c.heroBackgrounds, next] });
                }}
              >
                + Add Background Photo
              </button>
            </div>

            <div className="wa-stack-sm">
              {c.heroBackgrounds.map((bg, idx) => (
                <div key={bg.id} className="wa-item-box">
                  <div className="wa-item-box__header">
                    <strong>Background #{idx + 1}</strong>
                    <div className="wa-inline-actions">
                      <label className="wa-switch-inline">
                        <input
                          type="checkbox"
                          checked={bg.visible}
                          onChange={(e) =>
                            patchCarousels({
                              heroBackgrounds: c.heroBackgrounds.map((item) =>
                                item.id === bg.id ? { ...item, visible: e.target.checked } : item
                              ),
                            })
                          }
                        />
                        <span>Active</span>
                      </label>
                      {c.heroBackgrounds.length > 1 && (
                        <button
                          type="button"
                          className="wa-btn wa-btn--danger wa-btn--xs"
                          onClick={() =>
                            patchCarousels({
                              heroBackgrounds: c.heroBackgrounds.filter((item) => item.id !== bg.id),
                            })
                          }
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="wa-grid-2">
                    <AdminImageField
                      label="Photo"
                      value={bg.image}
                      onChange={(url) =>
                        patchCarousels({
                          heroBackgrounds: c.heroBackgrounds.map((item) =>
                            item.id === bg.id ? { ...item, image: url } : item
                          ),
                        })
                      }
                      mediaList={allMedia}
                      onUploadFile={(file) => onUploadFile(file, 'Hero')}
                    />
                    <div className="wa-field">
                      <label className="wa-label">Alt Description</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={bg.alt}
                        onChange={(e) =>
                          patchCarousels({
                            heroBackgrounds: c.heroBackgrounds.map((item) =>
                              item.id === bg.id ? { ...item, alt: e.target.value } : item
                            ),
                          })
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 4. BOOKS AVAILABLE CAROUSEL */}
      {subTab === 'books' && (
        <section className="wa-card">
          <div className="wa-card__header">
            <div>
              <h2>Books Available Carousel ({c.books.length})</h2>
              <p className="wa-muted">
                Manage books featured in the horizontal scroll-linked showcase.
              </p>
            </div>
            <button
              type="button"
              className="wa-btn wa-btn--primary"
              onClick={() => {
                const next: CmsBookItem = {
                  id: `book-${Date.now()}`,
                  title: 'New Book Title',
                  meta: 'Published 2026 • Evang. Kesiena Esiri',
                  description: 'Add a short book description here.',
                  buyUrl: 'https://kesienaesiri.org/books',
                  image: ASSETS.books.organizedReligion,
                  alt: 'Book cover',
                  visible: true,
                };
                patchCarousels({ books: [...c.books, next] });
              }}
            >
              + Add Book
            </button>
          </div>

          <div className="wa-stack-md">
            {c.books.map((book, idx) => {
              const updateBook = (patch: Partial<CmsBookItem>) =>
                patchCarousels({
                  books: c.books.map((b) => (b.id === book.id ? { ...b, ...patch } : b)),
                });

              return (
                <div key={book.id} className="wa-item-box">
                  <div className="wa-item-box__header">
                    <div className="wa-inline-actions">
                      <span className="wa-order-num">{String(idx + 1).padStart(2, '0')}</span>
                      <strong>{book.title}</strong>
                    </div>
                    <div className="wa-inline-actions">
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === 0}
                        onClick={() => patchCarousels({ books: reorderArray(c.books, idx, -1) })}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="wa-mini-btn"
                        disabled={idx === c.books.length - 1}
                        onClick={() => patchCarousels({ books: reorderArray(c.books, idx, 1) })}
                      >
                        ↓
                      </button>
                      <label className="wa-switch-inline">
                        <input
                          type="checkbox"
                          checked={book.visible}
                          onChange={(e) => updateBook({ visible: e.target.checked })}
                        />
                        <span>Visible</span>
                      </label>
                      <button
                        type="button"
                        className="wa-btn wa-btn--danger wa-btn--xs"
                        onClick={() =>
                          patchCarousels({ books: c.books.filter((b) => b.id !== book.id) })
                        }
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  <AdminImageField
                    label="Book Cover"
                    value={book.image}
                    onChange={(url) => updateBook({ image: url })}
                    mediaList={allMedia}
                    onUploadFile={(file) => onUploadFile(file, 'Books')}
                  />

                  <div className="wa-grid-3">
                    <div className="wa-field">
                      <label className="wa-label">Title</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={book.title}
                        onChange={(e) => updateBook({ title: e.target.value })}
                      />
                    </div>
                    <div className="wa-field">
                      <label className="wa-label">Author &amp; Year Meta</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={book.meta}
                        onChange={(e) => updateBook({ meta: e.target.value })}
                      />
                    </div>
                    <div className="wa-field">
                      <label className="wa-label">Buy URL</label>
                      <input
                        type="url"
                        className="wa-input"
                        value={book.buyUrl}
                        onChange={(e) => updateBook({ buyUrl: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="wa-field">
                    <label className="wa-label">Description</label>
                    <textarea
                      className="wa-textarea"
                      rows={2}
                      value={book.description}
                      onChange={(e) => updateBook({ description: e.target.value })}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. TRANSFORMATIONAL LOOP DIAL */}
      {subTab === 'loop' && (
        <div className="wa-stack-md">
          <section className="wa-card">
            <div className="wa-card__header">
              <div>
                <h2>Morphing Headings &amp; Copy ({c.loopMorphSlides.length})</h2>
                <p className="wa-muted">
                  Left-column morphing text slides synced with the rotary dial rotation.
                </p>
              </div>
              <button
                type="button"
                className="wa-btn wa-btn--primary"
                onClick={() => {
                  const next: CmsLoopMorphSlide = {
                    id: `morph-${Date.now()}`,
                    heading: 'Get Equipped',
                    body: 'Grow in sound apostolic teaching, prayer, and purposeful fellowship at RCN Warri.',
                    visible: true,
                  };
                  patchCarousels({ loopMorphSlides: [...c.loopMorphSlides, next] });
                }}
              >
                + Add Slide
              </button>
            </div>

            <div className="wa-stack-sm">
              {c.loopMorphSlides.map((slide) => (
                <div key={slide.id} className="wa-item-box">
                  <div className="wa-item-box__header">
                    <strong>{slide.heading}</strong>
                    <div className="wa-inline-actions">
                      <label className="wa-switch-inline">
                        <input
                          type="checkbox"
                          checked={slide.visible}
                          onChange={(e) =>
                            patchCarousels({
                              loopMorphSlides: c.loopMorphSlides.map((s) =>
                                s.id === slide.id ? { ...s, visible: e.target.checked } : s
                              ),
                            })
                          }
                        />
                        <span>Visible</span>
                      </label>
                      {c.loopMorphSlides.length > 1 && (
                        <button
                          type="button"
                          className="wa-btn wa-btn--danger wa-btn--xs"
                          onClick={() =>
                            patchCarousels({
                              loopMorphSlides: c.loopMorphSlides.filter((s) => s.id !== slide.id),
                            })
                          }
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">Heading</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={slide.heading}
                      onChange={(e) =>
                        patchCarousels({
                          loopMorphSlides: c.loopMorphSlides.map((s) =>
                            s.id === slide.id ? { ...s, heading: e.target.value } : s
                          ),
                        })
                      }
                    />
                  </div>
                  <div className="wa-field">
                    <label className="wa-label">Body Copy</label>
                    <textarea
                      className="wa-textarea"
                      rows={2}
                      value={slide.body}
                      onChange={(e) =>
                        patchCarousels({
                          loopMorphSlides: c.loopMorphSlides.map((s) =>
                            s.id === slide.id ? { ...s, body: e.target.value } : s
                          ),
                        })
                      }
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="wa-card">
            <div className="wa-card__header">
              <div>
                <h2>Rotary Dial Stages ({c.loopStages.length})</h2>
                <p className="wa-muted">Controls the circular photos and center badge titles.</p>
              </div>
            </div>

            <div className="wa-stack-md">
              {c.loopStages.map((stage) => {
                const updateStage = (patch: Partial<CmsLoopStage>) =>
                  patchCarousels({
                    loopStages: c.loopStages.map((st) =>
                      st.id === stage.id ? { ...st, ...patch } : st
                    ),
                  });

                return (
                  <div key={stage.id} className="wa-item-box">
                    <div className="wa-item-box__header">
                      <strong>{stage.title}</strong>
                      <label className="wa-switch-inline">
                        <input
                          type="checkbox"
                          checked={stage.visible}
                          onChange={(e) => updateStage({ visible: e.target.checked })}
                        />
                        <span>Visible</span>
                      </label>
                    </div>
                    <div className="wa-grid-2">
                      <div className="wa-field">
                        <label className="wa-label">Stage Title</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={stage.title}
                          onChange={(e) => updateStage({ title: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Scripture Reference</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={stage.scripture}
                          onChange={(e) => updateStage({ scripture: e.target.value })}
                        />
                      </div>
                    </div>
                    <AdminImageField
                      label="Dial Ring Photo"
                      value={stage.photo}
                      onChange={(url) => updateStage({ photo: url })}
                      mediaList={allMedia}
                      onUploadFile={(file) => onUploadFile(file, 'Loop & Dial')}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
