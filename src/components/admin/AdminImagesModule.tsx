import React, { useMemo, useRef, useState } from 'react';
import { CmsContentState, CmsImageSlots, CmsMediaAsset } from '../../types/cms';
import { AdminImageField } from './AdminImageField';

interface AdminImagesModuleProps {
  draft: CmsContentState;
  setDraft: React.Dispatch<React.SetStateAction<CmsContentState>>;
  allMedia: CmsMediaAsset[];
  onUploadFile: (file: File, category?: string) => Promise<CmsMediaAsset>;
  onToast: (message: string) => void;
}

const IMAGE_SLOT_META: Array<{ key: keyof CmsImageSlots; label: string; hint: string }> = [
  {
    key: 'logoLight',
    label: 'Brand Logo (Light — Dark Headers & Footer)',
    hint: 'Displayed on dark/transparent headers, mega menu, and charcoal footer.',
  },
  {
    key: 'logoDark',
    label: 'Brand Logo (Dark — Light Backgrounds)',
    hint: 'Displayed on light header pages.',
  },
  {
    key: 'shareImage',
    label: 'Link Sharing Preview Image (og:image)',
    hint: 'Thumbnail shown when sharing links on social & messaging apps.',
  },
  {
    key: 'giveBannerDesktop',
    label: 'Give / Partnership Banner (Desktop)',
    hint: 'Wide giving banner in the Homepage sticky stack.',
  },
  {
    key: 'giveBannerMobile',
    label: 'Give / Partnership Banner (Mobile)',
    hint: 'Mobile-friendly giving banner artwork.',
  },
  {
    key: 'featuredProgramBanner',
    label: 'Upcoming Featured Banner (Card 01)',
    hint: 'Primary artwork for Card 01 in Upcoming Programs.',
  },
];

export const AdminImagesModule: React.FC<AdminImagesModuleProps> = ({
  draft,
  setDraft,
  allMedia,
  onUploadFile,
  onToast,
}) => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [uploadCategory, setUploadCategory] = useState('Uploaded');
  const [uploading, setUploading] = useState(false);
  const [newUrlName, setNewUrlName] = useState('');
  const [newUrlValue, setNewUrlValue] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    allMedia.forEach((m) => set.add(m.category || 'Other'));
    return Array.from(set);
  }, [allMedia]);

  const filteredMedia = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allMedia.filter((m) => {
      const catOk = category === 'All' || m.category === category;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.url.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [allMedia, search, category]);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const uploadedAssets: CmsMediaAsset[] = [];
      for (const file of Array.from(files)) {
        if (!file.type.startsWith('image/')) continue;
        const asset = await onUploadFile(file, uploadCategory);
        uploadedAssets.push(asset);
      }
      if (uploadedAssets.length > 0) {
        setDraft((prev) => ({
          ...prev,
          customMedia: [...uploadedAssets, ...prev.customMedia],
        }));
        onToast(`Uploaded ${uploadedAssets.length} image${uploadedAssets.length > 1 ? 's' : ''} to library.`);
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddExternalUrl = (e: React.FormEvent) => {
    e.preventDefault();
    const url = newUrlValue.trim();
    if (!url) return;
    const asset: CmsMediaAsset = {
      id: `url-${Date.now()}`,
      name: newUrlName.trim() || 'External Image',
      url,
      category: uploadCategory || 'External URL',
      alt: newUrlName.trim() || 'Website image',
      uploadedAt: new Date().toISOString().slice(0, 10),
      source: 'url',
    };
    setDraft((prev) => ({
      ...prev,
      customMedia: [asset, ...prev.customMedia],
    }));
    setNewUrlName('');
    setNewUrlValue('');
    onToast('Added image URL to media library.');
  };

  const handleSlotChange = (key: keyof CmsImageSlots, nextUrl: string) => {
    setDraft((prev) => {
      const nextSlots = { ...prev.imageSlots, [key]: nextUrl };
      const nextSettings = { ...prev.settings };
      if (key === 'logoLight') nextSettings.logoLight = nextUrl;
      if (key === 'logoDark') nextSettings.logoDark = nextUrl;
      if (key === 'shareImage') nextSettings.shareImage = nextUrl;

      const nextCarousels =
        key === 'featuredProgramBanner'
          ? {
              ...prev.carousels,
              upcomingFeaturedCard: {
                ...prev.carousels.upcomingFeaturedCard,
                image: nextUrl,
              },
            }
          : prev.carousels;

      return {
        ...prev,
        imageSlots: nextSlots,
        settings: nextSettings,
        carousels: nextCarousels,
      };
    });
  };

  const handleCopyUrl = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      onToast('Copied image URL to clipboard.');
    } catch {
      onToast(url);
    }
  };

  const handleRemoveCustomMedia = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      customMedia: prev.customMedia.filter((m) => m.id !== id),
    }));
    onToast('Removed image from custom library.');
  };

  return (
    <div className="wa-module">
      {/* Upload & External URL Registration */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Upload &amp; Add Images</h2>
            <p className="wa-muted">
              Drag and drop photos or register external URLs to use anywhere across pages,
              carousels, announcements, and posts.
            </p>
          </div>
          <select
            className="wa-select wa-select--sm"
            value={uploadCategory}
            onChange={(e) => setUploadCategory(e.target.value)}
            aria-label="Upload category"
          >
            <option value="Uploaded">Folder: Uploaded</option>
            <option value="Hero">Folder: Hero</option>
            <option value="Events & Programs">Folder: Events &amp; Programs</option>
            <option value="Testimonies & Social">Folder: Testimonies &amp; Social</option>
            <option value="Banners & Home">Folder: Banners &amp; Home</option>
          </select>
        </div>

        <div className="wa-grid-2">
          <div
            className={`wa-dropzone${dragOver ? ' is-dragover' : ''}`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
          >
            <div className="wa-dropzone__icon">↑</div>
            <strong>{uploading ? 'Uploading & optimizing...' : 'Click or drag images here'}</strong>
            <span className="wa-muted">PNG, JPG, WebP, GIF, or SVG • Auto-optimized for web</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              style={{ display: 'none' }}
              onChange={(e) => handleFiles(e.target.files)}
            />
          </div>

          <form className="wa-url-form" onSubmit={handleAddExternalUrl}>
            <h4>Register Image by URL</h4>
            <div className="wa-field">
              <label className="wa-label">Image Label</label>
              <input
                type="text"
                className="wa-input"
                placeholder="e.g. Conclave 2026 Flyer"
                value={newUrlName}
                onChange={(e) => setNewUrlName(e.target.value)}
              />
            </div>
            <div className="wa-field">
              <label className="wa-label">Image URL</label>
              <input
                type="url"
                className="wa-input"
                placeholder="https://... or /assets/..."
                value={newUrlValue}
                onChange={(e) => setNewUrlValue(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="wa-btn wa-btn--secondary">
              Add URL to Library
            </button>
          </form>
        </div>
      </section>

      {/* Global Site Image Slots */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Global Website Image Slots</h2>
            <p className="wa-muted">
              Swap brand logos, link-sharing artwork, and key site banners directly.
            </p>
          </div>
        </div>

        <div className="wa-grid-2">
          {IMAGE_SLOT_META.map((slot) => (
            <AdminImageField
              key={slot.key}
              label={slot.label}
              hint={slot.hint}
              value={draft.imageSlots[slot.key]}
              onChange={(url) => handleSlotChange(slot.key, url)}
              mediaList={allMedia}
              onUploadFile={(file) => onUploadFile(file, 'Brand & Banners')}
            />
          ))}
        </div>
      </section>

      {/* Full Media Library Browser */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Media Library ({filteredMedia.length} images)</h2>
            <p className="wa-muted">All uploaded files and built-in RCN Warri project visuals.</p>
          </div>
          <div className="wa-inline-actions">
            <input
              type="search"
              className="wa-input wa-input--sm"
              placeholder="Search images..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              className="wa-select wa-select--sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter library folder"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="wa-media-grid">
          {filteredMedia.map((item) => {
            const isCustom = draft.customMedia.some((m) => m.id === item.id);
            return (
              <div key={item.id} className="wa-media-card">
                <div className="wa-media-card__thumb">
                  <img src={item.url} alt={item.alt || item.name} loading="lazy" />
                  <span className="wa-media-card__tag">{item.category}</span>
                </div>
                <div className="wa-media-card__body">
                  <div className="wa-media-card__name" title={item.name}>
                    {item.name}
                  </div>
                  <div className="wa-media-card__path" title={item.url}>
                    {item.url.startsWith('data:') ? 'Embedded Upload (IndexedDB)' : item.url}
                  </div>
                  <div className="wa-media-card__actions">
                    <button
                      type="button"
                      className="wa-btn wa-btn--secondary wa-btn--xs"
                      onClick={() => handleCopyUrl(item.url)}
                    >
                      Copy URL
                    </button>
                    {isCustom && (
                      <button
                        type="button"
                        className="wa-btn wa-btn--danger wa-btn--xs"
                        onClick={() => handleRemoveCustomMedia(item.id)}
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
