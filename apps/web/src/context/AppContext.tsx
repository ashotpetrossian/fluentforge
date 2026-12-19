import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { ProfileDTO, ProgressResponse, QuotaResponse, RecapListResponse, VaultResponse } from '@fluentforge/curriculum';
import { api, errorMessage } from '../api/client';
import { sfx } from '../audio/procedural-sfx';
import { localTodayIso } from '../lib/date';

export interface AppContextValue {
  loading: boolean;
  locked: boolean;
  /** True only after the learner explicitly picks/creates/unlocks a profile in this tab. */
  sessionConfirmed: boolean;
  profile: ProfileDTO | null;
  quota: QuotaResponse | null;
  progress: ProgressResponse | null;
  vault: VaultResponse | null;
  recap: RecapListResponse | null;
  muted: boolean;
  error: string | null;
  refreshBootstrap: () => Promise<void>;
  refreshQuota: () => Promise<void>;
  refreshProgress: () => Promise<void>;
  refreshVault: () => Promise<void>;
  refreshRecap: () => Promise<void>;
  dismissRecapPrompt: () => Promise<void>;
  refreshAll: () => Promise<void>;
  confirmSession: () => void;
  openLearnerChooser: () => void;
  setProfile: (profile: ProfileDTO | null) => void;
  toggleMuted: () => void;
  unlock: (passphrase: string) => Promise<void>;
  logout: () => Promise<void>;
  deleteProfile: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [locked, setLocked] = useState(false);
  const [sessionConfirmed, setSessionConfirmed] = useState(false);
  const [profile, setProfile] = useState<ProfileDTO | null>(null);
  const [quota, setQuota] = useState<QuotaResponse | null>(null);
  const [progress, setProgress] = useState<ProgressResponse | null>(null);
  const [vault, setVault] = useState<VaultResponse | null>(null);
  const [recap, setRecap] = useState<RecapListResponse | null>(null);
  const [muted, setMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshQuota = useCallback(async () => {
    try {
      const q = await api.quota();
      setQuota(q);
    } catch {
      /* keep previous quota */
    }
  }, []);

  const refreshProgress = useCallback(async () => {
    try {
      const p = await api.progress();
      setProgress(p);
    } catch {
      /* keep previous progress */
    }
  }, []);

  const refreshVault = useCallback(async () => {
    try {
      const v = await api.vault();
      setVault(v);
    } catch {
      /* keep previous vault */
    }
  }, []);

  const refreshRecap = useCallback(async () => {
    try {
      const r = await api.recap(localTodayIso());
      setRecap(r);
    } catch {
      /* keep previous recap */
    }
  }, []);

  const dismissRecapPrompt = useCallback(async () => {
    const today = localTodayIso();
    setRecap((prev) => (prev ? { ...prev, shouldSuggestToday: false, lastPromptDate: today } : prev));
    try {
      await api.markRecapPromptSeen(today);
    } catch {
      /* best-effort persistence */
    }
  }, []);

  const loadAuthedData = useCallback(async () => {
    const [q, p, v, r] = await Promise.allSettled([api.quota(), api.progress(), api.vault(), api.recap(localTodayIso())]);
    if (q.status === 'fulfilled') setQuota(q.value);
    if (p.status === 'fulfilled') setProgress(p.value);
    if (v.status === 'fulfilled') setVault(v.value);
    if (r.status === 'fulfilled') setRecap(r.value);
  }, []);

  const refreshBootstrap = useCallback(async () => {
    setError(null);
    try {
      const res = await api.bootstrap();
      setLocked(res.locked);
      setProfile(res.profile);
      if (!res.locked && res.profile) {
        await loadAuthedData();
      } else {
        setQuota(null);
        setProgress(null);
        setVault(null);
        setRecap(null);
      }
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [loadAuthedData]);

  const refreshAll = useCallback(async () => {
    await refreshBootstrap();
  }, [refreshBootstrap]);

  useEffect(() => {
    void refreshBootstrap();
  }, [refreshBootstrap]);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      sfx.setMuted(next);
      return next;
    });
  }, []);

  const confirmSession = useCallback(() => {
    setSessionConfirmed(true);
  }, []);

  const openLearnerChooser = useCallback(() => {
    setSessionConfirmed(false);
  }, []);

  const unlock = useCallback(
    async (passphrase: string) => {
      const res = await api.unlock(passphrase);
      setLocked(res.locked);
      setProfile(res.profile);
      if (!res.locked && res.profile) {
        setSessionConfirmed(true);
        await loadAuthedData();
      }
    },
    [loadAuthedData],
  );

  const logout = useCallback(async () => {
    setSessionConfirmed(false);
    await api.logout();
    await refreshBootstrap();
  }, [refreshBootstrap]);

  const deleteProfile = useCallback(async () => {
    setSessionConfirmed(false);
    await api.deleteProfile();
    setProfile(null);
    setQuota(null);
    setProgress(null);
    setVault(null);
    setRecap(null);
    await refreshBootstrap();
  }, [refreshBootstrap]);

  return (
    <AppContext.Provider
      value={{
        loading,
        locked,
        sessionConfirmed,
        profile,
        quota,
        progress,
        vault,
        recap,
        muted,
        error,
        refreshBootstrap,
        refreshQuota,
        refreshProgress,
        refreshVault,
        refreshRecap,
        dismissRecapPrompt,
        refreshAll,
        confirmSession,
        openLearnerChooser,
        setProfile,
        toggleMuted,
        unlock,
        logout,
        deleteProfile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
