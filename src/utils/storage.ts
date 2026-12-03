import { EssayProgressRecord, MasteryLevel, UserState, WeakSentence } from '../types';
import { getNextReviewDate } from './plan';

const STORAGE_KEY = 'shileipeng_kaoyan_essay_v1';

export function getDefaultState(): UserState {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;

  return {
    examDate: '2026-12-19',
    currentDay: 1,
    completedDays: [],
    completedDaysMeta: {},
    essayProgress: {},
    funcProgress: {},
    funcUpdatedAt: {},
    vocabMastered: {},
    vocabUpdatedAt: {},
    weakSentences: [],
    weakDeletedAt: {},
    theme: prefersDark ? 'dark' : 'light',
    spelledWords: {},
    spelledUpdatedAt: {},
    updatedAt: 0,
  };
}

export function normalizeUserState(raw: Partial<UserState> | null | undefined): UserState {
  const base = getDefaultState();
  if (!raw || typeof raw !== 'object') return base;
  return {
    ...base,
    ...raw,
    completedDays: Array.isArray(raw.completedDays) ? raw.completedDays : [],
    completedDaysMeta: raw.completedDaysMeta || {},
    essayProgress: raw.essayProgress || {},
    funcProgress: raw.funcProgress || {},
    funcUpdatedAt: raw.funcUpdatedAt || {},
    vocabMastered: raw.vocabMastered || {},
    vocabUpdatedAt: raw.vocabUpdatedAt || {},
    weakSentences: Array.isArray(raw.weakSentences) ? raw.weakSentences : [],
    weakDeletedAt: raw.weakDeletedAt || {},
    spelledWords: raw.spelledWords || {},
    spelledUpdatedAt: raw.spelledUpdatedAt || {},
    updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : 0,
  };
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    return normalizeUserState(JSON.parse(raw) as Partial<UserState>);
  } catch {
    return getDefaultState();
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function nextStamp(state: UserState): number {
  return Math.max(Date.now(), (state.updatedAt || 0) + 1);
}

export function updateEssayMastery(
  state: UserState,
  essayId: string,
  level: MasteryLevel
): UserState {
  const now = nextStamp(state);
  const prev: EssayProgressRecord = state.essayProgress[essayId] || {
    level: 'unseen',
    reviewCount: 0,
    completedSteps: [],
  };
  const today = new Date().toISOString().slice(0, 10);
  const nextReview = level === 'unseen' ? undefined : getNextReviewDate(level);

  return {
    ...state,
    updatedAt: now,
    essayProgress: {
      ...state.essayProgress,
      [essayId]: {
        ...prev,
        level,
        reviewCount: prev.reviewCount + 1,
        lastReviewed: today,
        nextReview,
        updatedAt: now,
      },
    },
  };
}

export function toggleEssayStep(
  state: UserState,
  essayId: string,
  step: number
): UserState {
  const now = nextStamp(state);
  const prev: EssayProgressRecord = state.essayProgress[essayId] || {
    level: 'unseen',
    reviewCount: 0,
    completedSteps: [],
  };
  const exists = prev.completedSteps.includes(step);
  const completedSteps = exists
    ? prev.completedSteps.filter((s) => s !== step)
    : [...prev.completedSteps, step].sort((a, b) => a - b);

  return {
    ...state,
    updatedAt: now,
    essayProgress: {
      ...state.essayProgress,
      [essayId]: {
        ...prev,
        completedSteps,
        updatedAt: now,
      },
    },
  };
}

export function recordDictationScore(
  state: UserState,
  essayId: string,
  score: number
): UserState {
  const now = nextStamp(state);
  const prev: EssayProgressRecord = state.essayProgress[essayId] || {
    level: 'unseen',
    reviewCount: 0,
    completedSteps: [],
  };
  const bestDictationScore = Math.max(prev.bestDictationScore || 0, score);
  const completedSteps =
    score >= 85 && !prev.completedSteps.includes(3)
      ? [...prev.completedSteps, 3].sort((a, b) => a - b)
      : prev.completedSteps;

  return {
    ...state,
    updatedAt: now,
    essayProgress: {
      ...state.essayProgress,
      [essayId]: {
        ...prev,
        bestDictationScore,
        completedSteps,
        lastReviewed: new Date().toISOString().slice(0, 10),
        updatedAt: now,
      },
    },
  };
}

export function toggleWeakSentence(
  state: UserState,
  item: Omit<WeakSentence, 'addedAt' | 'updatedAt'>
): UserState {
  const now = nextStamp(state);
  const exists = state.weakSentences.some((w) => w.id === item.id);
  if (exists) {
    return {
      ...state,
      updatedAt: now,
      weakSentences: state.weakSentences.filter((w) => w.id !== item.id),
      weakDeletedAt: { ...(state.weakDeletedAt || {}), [item.id]: now },
    };
  }
  const nextDeleted = { ...(state.weakDeletedAt || {}) };
  delete nextDeleted[item.id];
  return {
    ...state,
    updatedAt: now,
    weakDeletedAt: nextDeleted,
    weakSentences: [
      { ...item, addedAt: new Date().toISOString().slice(0, 10), updatedAt: now },
      ...state.weakSentences,
    ],
  };
}

export function removeWeakSentenceById(state: UserState, id: string): UserState {
  const now = nextStamp(state);
  return {
    ...state,
    updatedAt: now,
    weakSentences: state.weakSentences.filter((w) => w.id !== id),
    weakDeletedAt: { ...(state.weakDeletedAt || {}), [id]: now },
  };
}

const MASTERY_RANK: Record<MasteryLevel, number> = {
  unseen: 0,
  hard: 1,
  fuzzy: 2,
  mastered: 3,
};

/**
 * Conflict-free field-level merge between local and remote UserState.
 * Device theme stays local; learning progress merges per-key by newest timestamp.
 */
export function mergeUserStates(localRaw: UserState, remoteRaw: UserState): UserState {
  const local = normalizeUserState(localRaw);
  const remote = normalizeUserState(remoteRaw);
  const localTs = local.updatedAt || 0;
  const remoteTs = remote.updatedAt || 0;
  const preferRemoteScalar = remoteTs > localTs;

  // 1. completedDays (respect per-day meta timestamps if present, else union)
  const dayMeta: Record<number, { done: boolean; t: number }> = {};
  const allDays = new Set<number>([
    ...local.completedDays,
    ...remote.completedDays,
    ...Object.keys(local.completedDaysMeta || {}).map(Number),
    ...Object.keys(remote.completedDaysMeta || {}).map(Number),
  ]);
  const completedDays: number[] = [];
  allDays.forEach((d) => {
    if (!Number.isFinite(d)) return;
    const lm = local.completedDaysMeta?.[d] || {
      done: local.completedDays.includes(d),
      t: local.completedDays.includes(d) ? Math.max(localTs, 1) : 0,
    };
    const rm = remote.completedDaysMeta?.[d] || {
      done: remote.completedDays.includes(d),
      t: remote.completedDays.includes(d) ? Math.max(remoteTs, 1) : 0,
    };
    const winner = rm.t > lm.t ? rm : lm.t > rm.t ? lm : { done: lm.done || rm.done, t: Math.max(lm.t, rm.t) };
    dayMeta[d] = winner;
    if (winner.done) completedDays.push(d);
  });
  completedDays.sort((a, b) => a - b);

  // 2. essayProgress per essayId
  const essayProgress: Record<string, EssayProgressRecord> = {};
  const allEssayIds = new Set([
    ...Object.keys(local.essayProgress),
    ...Object.keys(remote.essayProgress),
  ]);
  allEssayIds.forEach((id) => {
    const l = local.essayProgress[id];
    const r = remote.essayProgress[id];
    if (!l && r) {
      essayProgress[id] = r;
    } else if (l && !r) {
      essayProgress[id] = l;
    } else if (l && r) {
      const lt = l.updatedAt || 0;
      const rt = r.updatedAt || 0;
      const primary = rt > lt ? r : l;
      const mergedSteps =
        Math.abs(lt - rt) < 5000
          ? Array.from(new Set([...l.completedSteps, ...r.completedSteps])).sort((a, b) => a - b)
          : primary.completedSteps;
      essayProgress[id] = {
        ...primary,
        reviewCount: Math.max(l.reviewCount || 0, r.reviewCount || 0),
        bestDictationScore:
          l.bestDictationScore !== undefined || r.bestDictationScore !== undefined
            ? Math.max(l.bestDictationScore || 0, r.bestDictationScore || 0)
            : undefined,
        completedSteps: mergedSteps,
        updatedAt: Math.max(lt, rt),
      };
    }
  });

  // 3. funcProgress
  const funcProgress: Record<string, MasteryLevel> = {};
  const funcUpdatedAt: Record<string, number> = {};
  const allFuncKeys = new Set([
    ...Object.keys(local.funcProgress),
    ...Object.keys(remote.funcProgress),
  ]);
  allFuncKeys.forEach((k) => {
    const lv = local.funcProgress[k];
    const rv = remote.funcProgress[k];
    const lt = local.funcUpdatedAt?.[k] || 0;
    const rt = remote.funcUpdatedAt?.[k] || 0;
    if (rt > lt && rv) {
      funcProgress[k] = rv;
      funcUpdatedAt[k] = rt;
    } else if (lt > rt && lv) {
      funcProgress[k] = lv;
      funcUpdatedAt[k] = lt;
    } else {
      funcProgress[k] =
        MASTERY_RANK[rv || 'unseen'] > MASTERY_RANK[lv || 'unseen']
          ? (rv as MasteryLevel)
          : (lv || rv || 'unseen');
      funcUpdatedAt[k] = Math.max(lt, rt);
    }
  });

  // 4. vocabMastered
  const vocabMastered: Record<string, boolean> = {};
  const vocabUpdatedAt: Record<string, number> = {};
  const allVocabKeys = new Set([
    ...Object.keys(local.vocabMastered),
    ...Object.keys(remote.vocabMastered),
  ]);
  allVocabKeys.forEach((k) => {
    const lt = local.vocabUpdatedAt?.[k] || 0;
    const rt = remote.vocabUpdatedAt?.[k] || 0;
    if (rt > lt) {
      vocabMastered[k] = Boolean(remote.vocabMastered[k]);
      vocabUpdatedAt[k] = rt;
    } else if (lt > rt) {
      vocabMastered[k] = Boolean(local.vocabMastered[k]);
      vocabUpdatedAt[k] = lt;
    } else {
      vocabMastered[k] = Boolean(local.vocabMastered[k] || remote.vocabMastered[k]);
      vocabUpdatedAt[k] = Math.max(lt, rt);
    }
  });

  // 5. spelledWords
  const spelledWords: Record<string, boolean> = {};
  const spelledUpdatedAt: Record<string, number> = {};
  const allSpelled = new Set([
    ...Object.keys(local.spelledWords),
    ...Object.keys(remote.spelledWords),
  ]);
  allSpelled.forEach((k) => {
    const lt = local.spelledUpdatedAt?.[k] || 0;
    const rt = remote.spelledUpdatedAt?.[k] || 0;
    if (rt > lt) {
      spelledWords[k] = Boolean(remote.spelledWords[k]);
      spelledUpdatedAt[k] = rt;
    } else if (lt > rt) {
      spelledWords[k] = Boolean(local.spelledWords[k]);
      spelledUpdatedAt[k] = lt;
    } else {
      spelledWords[k] = Boolean(local.spelledWords[k] || remote.spelledWords[k]);
      spelledUpdatedAt[k] = Math.max(lt, rt);
    }
  });

  // 6. weakSentences + tombstones
  const weakDeletedAt: Record<string, number> = {};
  const allDelIds = new Set([
    ...Object.keys(local.weakDeletedAt || {}),
    ...Object.keys(remote.weakDeletedAt || {}),
  ]);
  allDelIds.forEach((id) => {
    weakDeletedAt[id] = Math.max(local.weakDeletedAt?.[id] || 0, remote.weakDeletedAt?.[id] || 0);
  });

  const weakMap = new Map<string, WeakSentence>();
  for (const w of [...local.weakSentences, ...remote.weakSentences]) {
    const prev = weakMap.get(w.id);
    if (!prev || (w.updatedAt || 0) > (prev.updatedAt || 0)) {
      weakMap.set(w.id, w);
    }
  }
  const weakSentences: WeakSentence[] = [];
  weakMap.forEach((w, id) => {
    const delAt = weakDeletedAt[id] || 0;
    const itemAt = w.updatedAt || Date.parse(w.addedAt) || 0;
    if (delAt <= itemAt) {
      weakSentences.push(w);
    }
  });
  weakSentences.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));

  return {
    examDate: preferRemoteScalar ? remote.examDate : local.examDate,
    currentDay: preferRemoteScalar ? remote.currentDay : local.currentDay,
    completedDays,
    completedDaysMeta: dayMeta,
    essayProgress,
    funcProgress,
    funcUpdatedAt,
    vocabMastered,
    vocabUpdatedAt,
    weakSentences,
    weakDeletedAt,
    theme: local.theme, // keep appearance local to each device
    spelledWords,
    spelledUpdatedAt,
    updatedAt: Math.max(localTs, remoteTs),
  };
}

/** Deterministic fingerprint of synced learning fields (excluding local theme) */
export function stateFingerprint(s: UserState): string {
  const { theme: _ignoreTheme, ...syncable } = normalizeUserState(s);
  return JSON.stringify(syncable);
}
