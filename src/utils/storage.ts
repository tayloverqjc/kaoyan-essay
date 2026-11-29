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
    essayProgress: {},
    funcProgress: {},
    vocabMastered: {},
    weakSentences: [],
    theme: prefersDark ? 'dark' : 'light',
    spelledWords: {},
  };
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    return {
      ...getDefaultState(),
      ...parsed,
      essayProgress: parsed.essayProgress || {},
      funcProgress: parsed.funcProgress || {},
      vocabMastered: parsed.vocabMastered || {},
      weakSentences: Array.isArray(parsed.weakSentences) ? parsed.weakSentences : [],
      spelledWords: parsed.spelledWords || {},
    };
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

export function updateEssayMastery(
  state: UserState,
  essayId: string,
  level: MasteryLevel
): UserState {
  const prev: EssayProgressRecord = state.essayProgress[essayId] || {
    level: 'unseen',
    reviewCount: 0,
    completedSteps: [],
  };
  const today = new Date().toISOString().slice(0, 10);
  const nextReview =
    level === 'unseen' ? undefined : getNextReviewDate(level);

  return {
    ...state,
    essayProgress: {
      ...state.essayProgress,
      [essayId]: {
        ...prev,
        level,
        reviewCount: prev.reviewCount + 1,
        lastReviewed: today,
        nextReview,
      },
    },
  };
}

export function toggleEssayStep(
  state: UserState,
  essayId: string,
  step: number
): UserState {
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
    essayProgress: {
      ...state.essayProgress,
      [essayId]: {
        ...prev,
        completedSteps,
      },
    },
  };
}

export function recordDictationScore(
  state: UserState,
  essayId: string,
  score: number
): UserState {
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
    essayProgress: {
      ...state.essayProgress,
      [essayId]: {
        ...prev,
        bestDictationScore,
        completedSteps,
        lastReviewed: new Date().toISOString().slice(0, 10),
      },
    },
  };
}

export function toggleWeakSentence(
  state: UserState,
  item: Omit<WeakSentence, 'addedAt'>
): UserState {
  const exists = state.weakSentences.some((w) => w.id === item.id);
  if (exists) {
    return {
      ...state,
      weakSentences: state.weakSentences.filter((w) => w.id !== item.id),
    };
  }
  return {
    ...state,
    weakSentences: [
      { ...item, addedAt: new Date().toISOString().slice(0, 10) },
      ...state.weakSentences,
    ],
  };
}
