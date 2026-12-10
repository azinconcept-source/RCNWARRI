import React, { useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CmsMediaAsset } from '../../types/cms';

interface AdminImageFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  mediaList: CmsMediaAsset[];
  onUploadFile: (file: File) => Promise<CmsMediaAsset>;
  hint?: string;
}

export const AdminImageField: React.FC<AdminImageFieldProps> = ({
  label,
  value,
  onChange,
  mediaList,
  onUploadFile,
  hint,
}) => {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    mediaList.forEach((m) => set.add(m.category || 'Other'));
    return Array.from(set);
  }, [mediaList]);

  const filteredMedia = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mediaList.filter((m) => {
      const catOk = category === 'All' || m.category === category;
      const qOk =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.url.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [mediaList, search, category]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const asset = await onUploadFile(file);
      onChange(asset.url);
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const pickerModal = pickerOpen ? (
    <div
      className="wa-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Choose image for ${label}`}
      onClick={() => setPickerOpen(false)}
    >
      <div className="wa-modal wa-modal--wide" onClick={(e) => e.stopPropagation()}>
        <div className="wa-modal__header">
          <div>
            <h3>Select Image — {label}</h3>
            <p className="wa-muted">Pick from the media library or upload a new file.</p>
          </div>
          <button
            type="button"
            className="wa-icon-btn"
            aria-label="Close image picker"
            onClick={() => setPickerOpen(false)}
          >
            ×
          </button>
        </div>

        <div className="wa-picker-toolbar">
          <input
            type="search"
            className="wa-input"
            placeholder="Search images by name or path..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="wa-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter media category"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="wa-btn wa-btn--primary"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? 'Uploading...' : '+ Upload New'}
          </button>
        </div>

        <div className="wa-picker-grid">
          {filteredMedia.map((item) => {
            const selected = item.url === value;
            return (
              <button
                key={item.id}
                type="button"
                className={`wa-picker-tile${selected ? ' is-selected' : ''}`}
                onClick={() => {
                  onChange(item.url);
                  setPickerOpen(false);
                }}
              >
                <div className="wa-picker-tile__thumb">
                  <img src={item.url} alt={item.alt || item.name} loading="lazy" />
                </div>
                <div className="wa-picker-tile__meta">
                  <span className="wa-picker-tile__name">{item.name}</span>
                  <span className="wa-picker-tile__cat">{item.category}</span>
                </div>
              </button>
            );
          })}
          {filteredMedia.length === 0 && (
            <div className="wa-empty">No images match your search.</div>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="wa-field">
      <label className="wa-label">{label}</label>
      <div className="wa-image-field">
        <div className="wa-image-field__preview">
          {value ? (
            <img src={value} alt={label} />
          ) : (
            <span className="wa-image-field__empty">No image</span>
          )}
        </div>
        <div className="wa-image-field__controls">
          <input
            type="text"
            className="wa-input"
            value={value}
            placeholder="/assets/... or https://..."
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="wa-image-field__actions">
            <button
              type="button"
              className="wa-btn wa-btn--secondary wa-btn--sm"
              onClick={() => setPickerOpen(true)}
            >
              Media Library
            </button>
            <button
              type="button"
              className="wa-btn wa-btn--secondary wa-btn--sm"
              disabled={uploading}
              onClick={() => fileInputRef.current?.click()}
            >
              {uploading ? 'Uploading...' : 'Upload File'}
            </button>
            {value && (
              <button
                type="button"
                className="wa-btn wa-btn--ghost wa-btn--sm"
                onClick={() => onChange('')}
              >
                Clear
              </button>
            )}
          </div>
          {hint && <span className="wa-hint">{hint}</span>}
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {typeof document !== 'undefined' && pickerModal
        ? createPortal(pickerModal, document.body)
        : null}
    </div>
  );
};
