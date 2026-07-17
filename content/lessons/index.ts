// Public lesson registry. Sources come from the auto-generated
// registry, filtered by visibility. Do not edit the generated file directly.
//
// Add a new lesson by creating `content/lessons/<subject-id>/<lesson-id>.ts`
// exporting a single `export const xxxLesson: Lesson = { ... }`.
// Then run `npm run generate:content`.

import type { Lesson } from "../types";
import { generatedLessons } from "../generated/lesson-registry";

// Every lesson (including drafts) — useful for tooling.
export const allLessons: Lesson[] = generatedLessons;

// Only published lessons ship in the app.
export const lessons: Lesson[] = generatedLessons.filter(
  (l) => (l.visibility ?? "published") === "published",
);

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

export function getLessonsByChapter(
  subjectId: string,
  chapterId: string,
): Lesson[] {
  return lessons
    .filter((l) => l.subjectId === subjectId && l.chapterId === chapterId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsBySubject(subjectId: string): Lesson[] {
  return lessons
    .filter((l) => l.subjectId === subjectId)
    .sort((a, b) => a.order - b.order);
}

export function getLessonsByTopic(
  subjectId: string,
  chapterId: string,
  topicId: string,
): Lesson[] {
  return lessons
    .filter(
      (l) =>
        l.subjectId === subjectId &&
        l.chapterId === chapterId &&
        l.topicId === topicId,
    )
    .sort((a, b) => a.order - b.order);
}
