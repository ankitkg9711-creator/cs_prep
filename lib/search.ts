import { subjects } from "@/content/subjects";
import { chapters } from "@/content/chapters";
import { lessons } from "@/content/lessons";

export interface SearchResult {
  type: "subject" | "chapter" | "lesson";
  id: string;
  title: string;
  description: string;
  href: string;
  subjectId?: string;
  chapterId?: string;
}

// Build the search index once at module load.
// Everything runs in the browser or at build time — no runtime API calls.
const index: SearchResult[] = [
  ...subjects.map((s) => ({
    type: "subject" as const,
    id: s.id,
    title: s.title,
    description: s.description,
    href: `/subjects/${s.id}/`,
  })),
  ...chapters.map((c) => ({
    type: "chapter" as const,
    id: `${c.subjectId}/${c.id}`,
    title: c.title,
    description: c.description,
    href: `/subjects/${c.subjectId}/chapters/${c.id}/`,
    subjectId: c.subjectId,
  })),
  ...lessons.map((l) => ({
    type: "lesson" as const,
    id: l.id,
    title: l.title,
    description: l.summary,
    href: `/subjects/${l.subjectId}/chapters/${l.chapterId}/lessons/${l.id}/`,
    subjectId: l.subjectId,
    chapterId: l.chapterId,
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
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
  return scored.map((r) => r.item);
}

export const allSearchable = index;
