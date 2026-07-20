import {
  getLessonHref,
  getChapterLandingHref,
  getOrderedChapters,
  getOrderedLessons,
  getOrderedQuizzes,
  getOrderedSubjects,
} from "@/lib/curriculum";

export interface SearchResult {
  type: "subject" | "chapter" | "lesson" | "quiz";
  id: string;
  title: string;
  description: string;
  href: string;
  subjectId?: string;
  chapterId?: string;
}

// Build the search index once at module load.
// Everything runs in the browser or at build time — no runtime API calls.
interface IndexedSearchResult extends SearchResult {
  curriculumOrder: number;
}

const index: IndexedSearchResult[] = [
  ...getOrderedSubjects().map((s, curriculumOrder) => ({
    type: "subject" as const,
    id: s.id,
    title: s.title,
    description: s.description,
    href: `/subjects/${s.id}/`,
    curriculumOrder,
  })),
  ...getOrderedChapters().map((c, curriculumOrder) => ({
    type: "chapter" as const,
    id: `${c.subjectId}/${c.id}`,
    title: c.title,
    description: c.description,
    href: getChapterLandingHref(c.subjectId, c.id),
    subjectId: c.subjectId,
    curriculumOrder,
  })),
  ...getOrderedLessons().map((l, curriculumOrder) => ({
    type: "lesson" as const,
    id: l.id,
    title: l.title,
    description: l.summary,
    href: getLessonHref(l),
    subjectId: l.subjectId,
    chapterId: l.chapterId,
    curriculumOrder,
  })),
  ...getOrderedQuizzes().map((q, curriculumOrder) => ({
    type: "quiz" as const,
    id: q.id,
    title: q.title,
    description: q.description,
    href: `/subjects/${q.subjectId}/chapters/${q.chapterId}/quizzes/${q.id}/`,
    subjectId: q.subjectId,
    chapterId: q.chapterId,
    curriculumOrder,
  })),
];

export function search(query: string, limit = 20): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = index
    .map((item) => {
      const haystack = `${item.title} ${item.description}`.toLowerCase();
      const score = tokens.reduce((acc, t) => acc + (haystack.includes(t) ? 1 : 0), 0);
      // extra weight for title matches
      const titleBoost = tokens.reduce(
        (acc, t) => acc + (item.title.toLowerCase().includes(t) ? 1 : 0),
        0,
      );
      return { item, score: score + titleBoost * 2 };
    })
    .filter((r) => r.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        a.item.curriculumOrder - b.item.curriculumOrder,
    )
    .slice(0, limit);
  return scored.map(({ item: { curriculumOrder: _, ...result } }) => result);
}

export const allSearchable: SearchResult[] = index.map(
  ({ curriculumOrder: _, ...result }) => result,
);
