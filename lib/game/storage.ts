const STORAGE_KEY = "aureus-logic:war-room-progress:v1";

export interface StoredProgress {
  completedLevels: number[];
  bestScores: Record<number, number>;
  leadCaptured: boolean;
  certHolderName: string | null;
  certSealed: boolean;
}

export const defaultProgress: StoredProgress = {
  completedLevels: [],
  bestScores: {},
  leadCaptured: false,
  certHolderName: null,
  certSealed: false,
};

export function loadProgress(): StoredProgress {
  if (typeof window === "undefined") return defaultProgress;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress;
    const parsed = JSON.parse(raw);
    return { ...defaultProgress, ...parsed };
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: StoredProgress) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* localStorage unavailable (private mode, quota, etc.) — progress simply won't persist */
  }
}

export function clearProgress() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}
