// Public quiz registry. Sources come from the auto-generated registry.
// Add a new quiz by creating `content/quizzes/<subject-id>/<quiz-id>.ts`
// exporting a single `export const xxxQuiz: Quiz = { ... }`.
// Then run `npm run generate:content`.

import type { Quiz } from "../types";
import { generatedQuizzes } from "../generated/quiz-registry";

export const allQuizzes: Quiz[] = generatedQuizzes;

export const quizzes: Quiz[] = generatedQuizzes.filter(
  (q) => (q.visibility ?? "published") === "published",
);

export function getQuiz(id: string): Quiz | undefined {
  return quizzes.find((q) => q.id === id);
}

export function getQuizzesByChapter(
  subjectId: string,
  chapterId: string,
): Quiz[] {
  return quizzes.filter(
    (q) => q.subjectId === subjectId && q.chapterId === chapterId,
  );
}

export function getQuizzesBySubject(subjectId: string): Quiz[] {
  return quizzes.filter((q) => q.subjectId === subjectId);
}
