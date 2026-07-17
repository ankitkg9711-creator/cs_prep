// Automatic previous/next lesson navigation.
// Order is derived from: subject.order → chapter.order → topic.order (if any)
// → lesson.order. Explicit prev/nextLessonId on the lesson overrides.

import { subjects } from "@/content/subjects";
import { chapters } from "@/content/chapters";
import { topics } from "@/content/topics";
import { lessons } from "@/content/lessons";
import type { Lesson } from "@/content/types";

function sortedSequence(): Lesson[] {
  const subjectOrder = new Map(subjects.map((s) => [s.id, s.order]));
  const chapterOrder = new Map(
    chapters.map((c) => [`${c.subjectId}/${c.id}`, c.order]),
  );
  const topicOrder = new Map(
    topics.map((t) => [`${t.subjectId}/${t.chapterId}/${t.id}`, t.order]),
  );

  return [...lessons].sort((a, b) => {
    const sa = subjectOrder.get(a.subjectId) ?? 9999;
    const sb = subjectOrder.get(b.subjectId) ?? 9999;
    if (sa !== sb) return sa - sb;
    const ca = chapterOrder.get(`${a.subjectId}/${a.chapterId}`) ?? 9999;
    const cb = chapterOrder.get(`${b.subjectId}/${b.chapterId}`) ?? 9999;
    if (ca !== cb) return ca - cb;
    const ta = a.topicId
      ? topicOrder.get(`${a.subjectId}/${a.chapterId}/${a.topicId}`) ?? 9999
      : 0;
    const tb = b.topicId
      ? topicOrder.get(`${b.subjectId}/${b.chapterId}/${b.topicId}`) ?? 9999
      : 0;
    if (ta !== tb) return ta - tb;
    return a.order - b.order;
  });
}

let cache: Lesson[] | null = null;
function seq() {
  if (!cache) cache = sortedSequence();
  return cache;
}

export function getAdjacentLessons(lessonId: string): {
  prev: Lesson | null;
  next: Lesson | null;
} {
  const s = seq();
  const idx = s.findIndex((l) => l.id === lessonId);
  if (idx === -1) return { prev: null, next: null };
  const l = s[idx];
  const prev = l.prevLessonId
    ? s.find((x) => x.id === l.prevLessonId) ?? null
    : idx > 0
      ? s[idx - 1]
      : null;
  const next = l.nextLessonId
    ? s.find((x) => x.id === l.nextLessonId) ?? null
    : idx < s.length - 1
      ? s[idx + 1]
      : null;
  return { prev, next };
}

export function getOrderedLessons(): Lesson[] {
  return seq();
}
