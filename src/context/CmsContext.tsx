import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  CmsContentState,
  CmsMediaAsset,
  CmsSnapshot,
} from '../types/cms';
import {
  BUILTIN_PROJECT_MEDIA,
  createDefaultCmsState,
  mergeCmsState,
} from '../data/cmsDefaults';
import {
  fetchProjectMediaCatalog,
  loadCmsFromBrowser,
  loadCmsFromServer,
  loadCmsSyncFallback,
  loadSnapshots,
  persistCmsState,
  saveSnapshot,
  StorageBackendMode,
  subscribeCmsCrossTab,
  uploadCmsImage,
} from '../data/cmsStorage';

const ADMIN_AUTH_SESSION_KEY = 'rcn_website_admin_authed_v1';

interface CmsContextValue {
  cms: CmsContentState;
  isHydrated: boolean;
  storageMode: StorageBackendMode;
  projectMedia: CmsMediaAsset[];
  allMedia: CmsMediaAsset[];
  snapshots: CmsSnapshot[];
  isAdminAuthed: boolean;
  loginAdmin: (passcode: string) => boolean;
  logoutAdmin: () => void;
  publishCms: (nextState: CmsContentState, snapshotLabel?: string) => Promise<{
    mode: StorageBackendMode;
    syncedToServer: boolean;
  }>;
  restoreSnapshot: (snapshotId: string) => Promise<void>;
  resetToDefaults: () => Promise<void>;
  importCmsJson: (rawJson: string) => Promise<void>;
  uploadMediaFile: (file: File, category?: string) => Promise<CmsMediaAsset>;
  refreshProjectMedia: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function syncDocumentMetadata(cms: CmsContentState) {
  if (typeof document === 'undefined') return;
  const { shareTitle, shareDescription, shareImage } = cms.settings;

  if (shareTitle) {
    document.title = shareTitle;
  }

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, value: string) => {
    if (!value) return;
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', 'name', 'description', shareDescription);
  setMeta('meta[property="og:title"]', 'property', 'og:title', shareTitle);
  setMeta('meta[property="og:description"]', 'property', 'og:description', shareDescription);
  setMeta('meta[property="og:image"]', 'property', 'og:image', shareImage);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', shareTitle);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', shareDescription);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', shareImage);
}

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cms, setCms] = useState<CmsContentState>(
    () => loadCmsSyncFallback() || createDefaultCmsState()
  );
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageMode, setStorageMode] = useState<StorageBackendMode>('browser');
  const [projectMedia, setProjectMedia] = useState<CmsMediaAsset[]>(BUILTIN_PROJECT_MEDIA);
  const [snapshots, setSnapshots] = useState<CmsSnapshot[]>([]);
  const [isAdminAuthed, setIsAdminAuthed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.localStorage.getItem(ADMIN_AUTH_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  // Initial hydration: prefer live server CMS state if present, fall back to IndexedDB/localStorage
  useEffect(() => {
    let active = true;

    async function hydrate() {
      const [serverResult, browserState, mediaCatalog, loadedSnapshots] = await Promise.all([
        loadCmsFromServer(),
        loadCmsFromBrowser(),
        fetchProjectMediaCatalog(),
        loadSnapshots(),
      ]);

      if (!active) return;

      setStorageMode(serverResult.serverAvailable ? 'server' : 'browser');
      setProjectMedia(mediaCatalog);
      setSnapshots(loadedSnapshots);

      if (serverResult.state && browserState) {
        const serverTs = Date.parse(serverResult.state.updatedAt || '') || 0;
        const browserTs = Date.parse(browserState.updatedAt || '') || 0;
        // When server API is live, server is source of truth unless browser has newer unsynced edits
        setCms(serverTs >= browserTs ? serverResult.state : browserState);
      } else if (serverResult.state) {
        setCms(serverResult.state);
      } else if (browserState) {
        setCms(browserState);
      }

      setIsHydrated(true);
    }

    hydrate();

    const unsubscribe = subscribeCmsCrossTab((remoteState) => {
      if (active) {
        setCms(remoteState);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Keep document title & social meta tags in sync with published CMS settings
  useEffect(() => {
    syncDocumentMetadata(cms);
  }, [cms.settings.shareTitle, cms.settings.shareDescription, cms.settings.shareImage]);

  const loginAdmin = useCallback(
    (passcode: string): boolean => {
      const expected = (cms.settings.adminPasscode || 'rcnwarri2026').trim();
      if (passcode.trim() === expected) {
        setIsAdminAuthed(true);
        try {
          window.localStorage.setItem(ADMIN_AUTH_SESSION_KEY, '1');
        } catch {
          // ignore
        }
        return true;
      }
      return false;
    },
    [cms.settings.adminPasscode]
  );

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthed(false);
    try {
      window.localStorage.removeItem(ADMIN_AUTH_SESSION_KEY);
    } catch {
      // ignore
    }
  }, []);

  const publishCms = useCallback(
    async (nextState: CmsContentState, snapshotLabel = 'Published update') => {
      const stamped: CmsContentState = {
        ...nextState,
        updatedAt: new Date().toISOString(),
        settings: {
          ...nextState.settings,
          logoLight: nextState.imageSlots.logoLight || nextState.settings.logoLight,
          logoDark: nextState.imageSlots.logoDark || nextState.settings.logoDark,
          shareImage: nextState.imageSlots.shareImage || nextState.settings.shareImage,
        },
      };
      setCms(stamped);
      const result = await persistCmsState(stamped);
      setStorageMode(result.mode);
      const nextSnaps = await saveSnapshot(snapshotLabel, stamped);
      setSnapshots(nextSnaps);
      return result;
    },
    []
  );

  const restoreSnapshot = useCallback(
    async (snapshotId: string) => {
      const found = snapshots.find((s) => s.id === snapshotId);
      if (!found) return;
      const merged = mergeCmsState(found.data);
      await publishCms(merged, `Restored: ${found.label}`);
    },
    [snapshots, publishCms]
  );

  const resetToDefaults = useCallback(async () => {
    const fresh = createDefaultCmsState();
    await publishCms(fresh, 'Reset to default website content');
  }, [publishCms]);

  const importCmsJson = useCallback(
    async (rawJson: string) => {
      const parsed = JSON.parse(rawJson);
      const merged = mergeCmsState(parsed);
      await publishCms(merged, 'Imported JSON backup');
    },
    [publishCms]
  );

  const refreshProjectMedia = useCallback(async () => {
    const catalog = await fetchProjectMediaCatalog();
    setProjectMedia(catalog);
  }, []);

  const uploadMediaFile = useCallback(
    async (file: File, category = 'Uploaded'): Promise<CmsMediaAsset> => {
      const { url, uploadedToServer } = await uploadCmsImage(file);
      const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() || 'Uploaded Image';
      const asset: CmsMediaAsset = {
        id: `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: cleanName,
        url,
        category,
        alt: cleanName,
        uploadedAt: new Date().toISOString().slice(0, 10),
        source: 'upload',
      };
      if (uploadedToServer) {
        await refreshProjectMedia();
      }
      return asset;
    },
    [refreshProjectMedia]
  );

  const allMedia = useMemo(() => {
    const seen = new Set<string>();
    const combined: CmsMediaAsset[] = [];
    for (const item of [...cms.customMedia, ...projectMedia]) {
      if (!item.url || seen.has(item.url)) continue;
      seen.add(item.url);
      combined.push(item);
    }
    return combined;
  }, [cms.customMedia, projectMedia]);

  const value = useMemo<CmsContextValue>(
    () => ({
      cms,
      isHydrated,
      storageMode,
      projectMedia,
      allMedia,
      snapshots,
      isAdminAuthed,
      loginAdmin,
      logoutAdmin,
      publishCms,
      restoreSnapshot,
      resetToDefaults,
      importCmsJson,
      uploadMediaFile,
      refreshProjectMedia,
    }),
    [
      cms,
      isHydrated,
      storageMode,
      projectMedia,
      allMedia,
      snapshots,
      isAdminAuthed,
      loginAdmin,
      logoutAdmin,
      publishCms,
      restoreSnapshot,
      resetToDefaults,
      importCmsJson,
      uploadMediaFile,
      refreshProjectMedia,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

export function useCms(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    throw new Error('useCms must be used within a CmsProvider');
  }
  return ctx;
}
