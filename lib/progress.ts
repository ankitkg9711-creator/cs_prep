import type { ProgressState, QuizAttempt } from "@/content/types";

const STORAGE_KEY = "dsssb-cs:progress:v1";

const emptyState: ProgressState = {
  version: 1,
  lessons: {},
  quizzes: {},
  bookmarks: [],
};

// SSR-safe read. Returns emptyState on the server or when storage is unavailable.
export function readProgress(): ProgressState {
  if (typeof window === "undefined") return emptyState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as ProgressState;
    if (parsed?.version !== 1) return emptyState;
    return { ...emptyState, ...parsed };
  } catch {
    return emptyState;
  }
}

export function writeProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent("dsssb-cs:progress-change"));
  } catch {
    // storage full or blocked — silently ignore; UI still works in-memory
  }
}

export function markLessonComplete(lessonId: string): ProgressState {
  const state = readProgress();
  const next: ProgressState = {
    ...state,
    lessons: {
      ...state.lessons,
      [lessonId]: {
        lessonId,
        completedAt: new Date().toISOString(),
        bookmarked: state.lessons[lessonId]?.bookmarked,
      },
    },
    lastVisited: { lessonId, at: new Date().toISOString() },
  };
  writeProgress(next);
  return next;
}

export function toggleBookmark(lessonId: string): ProgressState {
  const state = readProgress();
  const isBookmarked = state.bookmarks.includes(lessonId);
  const bookmarks = isBookmarked
    ? state.bookmarks.filter((id) => id !== lessonId)
    : [...state.bookmarks, lessonId];
  const next: ProgressState = { ...state, bookmarks };
  writeProgress(next);
  return next;
}

export function recordQuizAttempt(attempt: QuizAttempt): ProgressState {
  const state = readProgress();
  const prior = state.quizzes[attempt.quizId] ?? [];
  const next: ProgressState = {
    ...state,
    quizzes: { ...state.quizzes, [attempt.quizId]: [...prior, attempt] },
  };
  writeProgress(next);
  return next;
}

export function resetAllProgress(): ProgressState {
  writeProgress(emptyState);
  return emptyState;
}

export function bestQuizScore(state: ProgressState, quizId: string): number | null {
  const attempts = state.quizzes[quizId];
  if (!attempts?.length) return null;
  return Math.max(...attempts.map((a) => a.score));
}
