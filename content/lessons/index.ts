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
