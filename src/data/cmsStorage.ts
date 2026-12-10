import { CmsContentState, CmsMediaAsset, CmsSnapshot } from '../types/cms';
import { BUILTIN_PROJECT_MEDIA, mergeCmsState } from './cmsDefaults';

const DB_NAME = 'rcn-warri-cms-db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';
const STATE_KEY = 'published_state';
const SNAPSHOTS_KEY = 'snapshots';
const LS_FALLBACK_KEY = 'rcn_warri_cms_state_v1';
const BROADCAST_CHANNEL = 'rcn-warri-cms-sync';

export type StorageBackendMode = 'server' | 'browser';

function openDb(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbGet<T>(key: string): Promise<T | null> {
  const db = await openDb();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbSet<T>(key: string, value: T): Promise<boolean> {
  const db = await openDb();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(value, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

export async function loadCmsFromServer(): Promise<{
  state: CmsContentState | null;
  serverAvailable: boolean;
}> {
  try {
    const res = await fetch('/api/cms', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && typeof json === 'object' && 'exists' in json) {
        return {
          state: json.exists && json.data ? mergeCmsState(json.data) : null,
          serverAvailable: true,
        };
      }
      return { state: mergeCmsState(json), serverAvailable: true };
    }
  } catch {
    // Dev API unavailable; try static published JSON file next
  }

  try {
    const staticRes = await fetch('/cms-data.json', { cache: 'no-store' });
    if (staticRes.ok) {
      const text = await staticRes.text();
      if (text.trim().startsWith('{')) {
        return { state: mergeCmsState(JSON.parse(text)), serverAvailable: false };
      }
    }
  } catch {
    // No static cms-data.json present yet
  }

  return { state: null, serverAvailable: false };
}

export function loadCmsSyncFallback(): CmsContentState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LS_FALLBACK_KEY);
    if (raw) return mergeCmsState(JSON.parse(raw));
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export async function loadCmsFromBrowser(): Promise<CmsContentState | null> {
  const fromIdb = await idbGet<CmsContentState>(STATE_KEY);
  if (fromIdb) return mergeCmsState(fromIdb);

  return loadCmsSyncFallback();
}

export async function persistCmsState(
  state: CmsContentState
): Promise<{ mode: StorageBackendMode; syncedToServer: boolean }> {
  // Always persist locally in IndexedDB + lightweight localStorage fallback
  await idbSet(STATE_KEY, state);
  try {
    const serialized = JSON.stringify(state);
    if (serialized.length < 3_500_000) {
      window.localStorage.setItem(LS_FALLBACK_KEY, serialized);
    }
  } catch {
    // IndexedDB holds large payloads safely
  }

  // Broadcast instant update to any other open browser tabs
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      const ch = new BroadcastChannel(BROADCAST_CHANNEL);
      ch.postMessage({ type: 'CMS_UPDATED', updatedAt: state.updatedAt, state });
      ch.close();
    }
  } catch {
    // Ignore broadcast channel errors
  }

  // Try syncing to Vite dev server (/api/cms -> public/cms-data.json) for live multi-device publishing
  try {
    const res = await fetch('/api/cms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state),
    });
    if (res.ok) {
      return { mode: 'server', syncedToServer: true };
    }
  } catch {
    // Running on static host (e.g. Cloudflare Workers); browser persistence succeeded
  }

  return { mode: 'browser', syncedToServer: false };
}

export async function loadSnapshots(): Promise<CmsSnapshot[]> {
  const list = await idbGet<CmsSnapshot[]>(SNAPSHOTS_KEY);
  return Array.isArray(list) ? list : [];
}

export async function saveSnapshot(label: string, state: CmsContentState): Promise<CmsSnapshot[]> {
  const existing = await loadSnapshots();
  const next: CmsSnapshot[] = [
    {
      id: `snap-${Date.now()}`,
      savedAt: new Date().toISOString(),
      label,
      data: state,
    },
    ...existing,
  ].slice(0, 12);
  await idbSet(SNAPSHOTS_KEY, next);
  return next;
}

export async function fetchProjectMediaCatalog(): Promise<CmsMediaAsset[]> {
  try {
    const res = await fetch('/api/cms/media', { cache: 'no-store' });
    if (res.ok) {
      const payload = (await res.json()) as { items?: CmsMediaAsset[] };
      if (Array.isArray(payload.items) && payload.items.length > 0) {
        return payload.items;
      }
    }
  } catch {
    // Fallback to static manifest
  }
  return BUILTIN_PROJECT_MEDIA;
}

/**
 * Compresses large uploaded image files cleanly via Canvas before storing/uploading
 * so both local browser storage and live public pages load briskly.
 */
async function readAndOptimizeImageFile(file: File): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });

  // Keep SVG or small files untouched to preserve transparency / vector sharpness
  if (file.type === 'image/svg+xml' || file.size < 450_000) {
    return rawDataUrl;
  }

  return new Promise<string>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1920;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const compressed = canvas.toDataURL(outputType, 0.86);
      resolve(compressed.length < rawDataUrl.length ? compressed : rawDataUrl);
    };
    img.onerror = () => resolve(rawDataUrl);
    img.src = rawDataUrl;
  });
}

export async function uploadCmsImage(file: File): Promise<{
  url: string;
  uploadedToServer: boolean;
}> {
  const dataUrl = await readAndOptimizeImageFile(file);

  try {
    const res = await fetch('/api/cms/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: file.name,
        dataUrl,
      }),
    });
    if (res.ok) {
      const json = (await res.json()) as { url?: string };
      if (json.url) {
        return { url: json.url, uploadedToServer: true };
      }
    }
  } catch {
    // Fallback to browser dataUrl stored inside IndexedDB CMS state
  }

  return { url: dataUrl, uploadedToServer: false };
}

export function subscribeCmsCrossTab(onRemoteState: (state: CmsContentState) => void): () => void {
  if (typeof BroadcastChannel === 'undefined') return () => undefined;
  let channel: BroadcastChannel | null = null;
  try {
    channel = new BroadcastChannel(BROADCAST_CHANNEL);
    channel.onmessage = (event) => {
      const payload = event.data as { type?: string; state?: CmsContentState } | null;
      if (payload?.type === 'CMS_UPDATED' && payload.state) {
        onRemoteState(mergeCmsState(payload.state));
      }
    };
  } catch {
    return () => undefined;
  }
  return () => {
    try {
      channel?.close();
    } catch {
      // ignore
    }
  };
}
