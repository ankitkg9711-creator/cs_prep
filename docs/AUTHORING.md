# Content Authoring Guide

This project ships all learning content as **typed TypeScript files**. There is
no CMS, no database, and no runtime content API — every lesson and quiz page is
prerendered at build time so the site can be served from GitHub Pages.

---

## 1. Content hierarchy

```
Subject                            content/subject-categories.ts + subjects.ts
 └─ Chapter                        content/chapters.ts
     └─ Topic  (optional)          content/topics.ts
         ├─ Lesson                 content/lessons/<subject-id>/<lesson-id>.ts
         └─ Quiz  (referenced)     content/quizzes/<subject-id>/<quiz-id>.ts
```

- **Subject** – top-level card in the catalogue. Defined in the taxonomy file.
- **Chapter** – ordered syllabus unit under a subject.
- **Topic** – optional grouping of related lessons inside a chapter.
- **Lesson** – one readable/learnable unit (10–25 minutes recommended).
- **Quiz** – reusable question set; can link to a lesson, topic, chapter,
  or serve as a subject-level practice set.

## 2. IDs

- Kebab-case, lowercase, ASCII only. Example: `boolean-basics-intro`.
- Must be **globally unique** for its type (lesson id ≠ any other lesson id).
- Never change an id once published — it is part of the URL.

## 3. Adding a chapter or topic

Edit `content/chapters.ts` (or `content/topics.ts`). Give it a unique `id`
scoped to its subject, an `order` number (chapters are sorted by it), and a
`status` (`"available"` when at least one lesson exists, else `"coming-soon"`).

## 4. Adding a lesson

1. Copy `content/templates/lesson-template.ts` into
   `content/lessons/<subject-id>/<your-lesson-id>.ts`.
2. Rename the exported constant (any camelCase name — the generator finds it
   by its `: Lesson` type annotation).
3. Fill in `subjectId`, `chapterId`, `topicId` (optional), `title`, `summary`,
   `estimatedMinutes`, `learningObjectives`, and `blocks`.
4. Keep `visibility: "draft"` until it is ready — draft lessons never appear
   on the site or in generated routes.
5. Run `npm run generate:content` (or just `npm run build`). The lesson is
   auto-registered.

**One lesson per file, one `export const … : Lesson` per file.** The
generator rejects files that violate this.

### Ordering & navigation

Set `order` uniquely within `(subjectId, chapterId)`. Previous/next lesson
navigation is derived automatically from
`subject.order → chapter.order → topic.order → lesson.order`.
You almost never need to set `prevLessonId` / `nextLessonId`; use them only
for exceptional non-linear paths.

## 5. Adding a quiz

1. Copy `content/templates/quiz-template.ts` into
   `content/quizzes/<subject-id>/<your-quiz-id>.ts`.
2. Set `subjectId` (required), `chapterId` (optional), `passPercentage` (0–100),
   and each question’s `correctIndex` (mcq/true-false) or `correctIndices`
   (multi-select).
3. To link the quiz from a lesson, set the lesson’s `quizId` to the quiz’s id
   (or push to `quizRefs`).

## 6. Lesson blocks

Every block is a discriminated union member — TypeScript autocompletes the
required fields for you.

| Block                       | Use for                                                         |
| --------------------------- | --------------------------------------------------------------- |
| `paragraph`                 | Prose. Inline math with `$...$`. Escape a literal dollar as `\$`. |
| `heading`                   | Section headings, levels 2–4. Auto-listed in the right-hand TOC. |
| `list`                      | Bullet or numbered lists.                                       |
| `definition`                | A single term + one-sentence definition.                        |
| `callout`                   | `info` / `tip` / `warning` / `exam` boxes.                      |
| `keyPoints` / `summary`     | Short bulleted takeaways.                                       |
| `steps`                     | Ordered procedural walkthrough.                                 |
| `comparison`                | Feature-comparison table.                                       |
| `worked-example`            | Problem → steps → answer.                                       |
| `common-mistakes`           | Paired mistake + correction items.                              |
| `exam-pattern`              | Frequency + note on how the topic is tested.                    |
| `practice-question`         | Inline MCQ / multi-select / true-false with reveal.             |
| `flashcards`                | Front/back review cards.                                        |
| `formula`                   | Named formula card (KaTeX + description).                       |
| `math-inline` / `math-block`| Standalone KaTeX expressions.                                   |
| `table`                     | Generic table (cells may contain inline math).                  |
| `truth-table`               | Boolean truth table with LaTeX expression headers.              |
| `mermaid`                   | Flowcharts, sequence, state, class, ER diagrams.                |
| `logic-circuit`             | Typed SVG logic gates with wires and ports.                     |
| `karnaugh-map`              | K-map with optional groupings.                                  |
| `number-system-conversion`  | Step-by-step base conversion.                                   |
| `binary-arithmetic`         | Structured binary add/sub/mul/div.                              |
| `code`                      | Fenced code block.                                              |
| `image`                     | Static image from `public/` or a full URL (alt text required).  |

Adding an unknown `type` will fail `npm run validate:content`.

## 7. Mathematics

All math is rendered with **KaTeX**.

- Inline in prose: `The identity $A + \\overline{A} = 1$ …`.
- Standalone: `{ type: "math-block", latex: "\\sum_{i=1}^{n} i" }`.
- Escaped literal dollar sign in text: `\\$100`.
- Malformed LaTeX fails the build with the lesson id and block index reported.

## 8. Diagrams

- **Mermaid** for flowcharts / sequence / state / ER / class diagrams.
- **`logic-circuit`** for gate diagrams — always use this, not Mermaid, for
  digital circuits so gate shapes render correctly.
- **`karnaugh-map`** for K-maps.
- **`image`** for anything else (must include `alt` text).

Never use screenshots for equations or logic circuits.

## 9. Drafts, published, hidden

- `visibility: "draft"` — excluded from the app; visible only to authors.
- `visibility: "published"` (default) — included in routes and search.
- `visibility: "hidden"` — treated the same as draft in the app.

## 10. Local workflow

```bash
npm run generate:content   # regenerate content/generated/*
npm run validate:content   # KaTeX, references, orderings, diagrams…
npm run typecheck          # strict TS
npm run build              # runs generate + validate + Next.js export
```

`prebuild` runs `generate:content` and `validate:content` automatically, so
`npm run build` and CI never ship stale registries.

## 11. Common validation failures

| Error message                                     | Fix                                                              |
| ------------------------------------------------- | ---------------------------------------------------------------- |
| `duplicate lesson id`                             | Pick a new unique id.                                            |
| `unknown chapter … under subject …`               | Add the chapter to `content/chapters.ts` first.                  |
| `invalid KaTeX`                                   | Check the reported block; escape backslashes (`\\overline{A}`).  |
| `truth-table row N has X cells (expected Y)`      | Row width must equal `variables.length + expressions.length`.    |
| `wire#N references unknown from/to`               | Every wire endpoint must match an input/gate/output `id`.        |
| `mcq must have exactly one correct answer`        | For `mcq`, `correctAnswer` is a single option id.                |
| `published lesson requires ≥ 1 learning objective`| Fill in `learningObjectives` or drop `visibility` to `"draft"`.  |

## 12. GitHub Pages

The site is fully statically exported (`next.config.mjs → output: "export"`).
The CI workflow at `.github/workflows/nextjs.yml` sets
`NEXT_PUBLIC_BASE_PATH` from the repository name automatically. **Every**
lesson and quiz route is prerendered — nothing is looked up at request time.

Nothing you author needs to know about the base path. Use relative links
between lessons and let Next.js prefix them.
