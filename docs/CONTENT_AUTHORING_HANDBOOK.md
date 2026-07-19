# Content Authoring Handbook

Repository: `ankitkg9711-creator/cs_prep`  
Application: DSSSB TGT Computer Science static learning platform  
Last updated: 2026-07-19

## 1. Purpose of this handbook

This application stores course content as typed TypeScript files. There is no
CMS, database, runtime API, server action, or runtime filesystem access. Lessons
and quizzes are imported at build time, validated, statically exported by
Next.js, and deployed to GitHub Pages.

Use this handbook when adding or reviewing subjects, chapters, topics, lessons,
quizzes, formulas, tables, diagrams, and exam questions.

## 2. Content hierarchy

`Category -> Subject -> Chapter -> Topic (optional) -> Lesson -> Quiz`

- Category: a syllabus group such as "Core foundations". Categories live in
  `content/subject-categories.ts`.
- Subject: a top-level subject card and route such as `computer-fundamentals`.
- Chapter: an ordered syllabus unit under one subject.
- Topic: an optional grouping inside a chapter. Use a topic when a chapter has
  several lesson clusters; skip it for a small chapter.
- Lesson: one study unit, stored as one TypeScript file.
- Quiz: one single-select MCQ question set, stored as one TypeScript file. A
  quiz can be linked from a lesson with `quizId` or `quizRefs`.

## 3. Exact repository locations

| Purpose | Path |
|---|---|
| Subject categories and subject taxonomy | `content/subject-categories.ts` |
| Derived subject export | `content/subjects.ts` |
| Chapters | `content/chapters.ts` |
| Topics | `content/topics.ts` |
| Lesson files | `content/lessons/<subject-id>/<lesson-id>.ts` |
| Quiz files | `content/quizzes/<subject-id>/<quiz-id>.ts` |
| Lesson template | `content/templates/lesson-template.ts` |
| Quiz template | `content/templates/quiz-template.ts` |
| Logic-circuit template | `content/templates/logic-circuit-template.ts` |
| Mermaid template | `content/templates/mermaid-template.ts` |
| Generated lesson registry | `content/generated/lesson-registry.ts` |
| Generated quiz registry | `content/generated/quiz-registry.ts` |
| Generated content manifest | `content/generated/content-manifest.ts` |
| Type definitions | `content/types.ts` |
| Lesson renderer | `components/lesson/LessonRenderer.tsx` |
| Quiz renderer | `components/quiz/QuizRenderer.tsx` |
| Content validation | `scripts/validate-content.ts` and `scripts/validate-content.mjs` |
| Registry generation | `scripts/generate-content-registry.mjs` |
| Static export verification | `scripts/verify-static-export.mjs` |

Never edit files in `content/generated/` manually. Run
`npm run generate:content` instead.

## 4. Naming and ID rules

Use lowercase kebab-case IDs: `number-systems`, `boolean-basics-intro`,
`logic-gates-quiz`.

```ts
// valid
id: "cache-memory-basics"
subjectId: "computer-organization"
chapterId: "memory-organization"
topicId: "cache-memory"

// invalid
id: "Cache Memory"
id: "cache_memory"
subjectId: "computers"
```

Uniqueness rules:

- Lesson IDs are globally unique among lessons.
- Quiz IDs are globally unique among quizzes.
- Chapter IDs are used with `subjectId`.
- Topic IDs are used with `subjectId` and `chapterId`.
- Lesson `order` must be unique inside the same `(subjectId, chapterId)`.
- IDs become route segments, so do not change published IDs casually.

Routes are formed as:

```text
/subjects/<subjectId>/
/subjects/<subjectId>/chapters/<chapterId>/
/subjects/<subjectId>/chapters/<chapterId>/lessons/<lessonId>/
/subjects/<subjectId>/chapters/<chapterId>/quizzes/<quizId>/
```

## 5. How to add a new subject

Edit `content/subject-categories.ts`. Subjects are defined inside a category's
`subjects` array and then mapped into full `Subject` objects. `content/subjects.ts`
only re-exports the derived `allSubjects` list.

Current subject fields:

```ts
{
  id: "compiler-design",
  name: "Compiler Design",
  status: "Planned",
  icon: "FileCode",
  color: gradients[3],
}
```

The mapper adds `title`, `description`, `order`, and `categoryId`. Add a
subject-specific entry to `subjectDescriptions` in the same file. `status` is
internal editorial metadata; do not show it as a learner-facing badge or label.
Lesson counts are derived from published lessons and must never be hardcoded.

## 6. How to add a chapter

Edit `content/chapters.ts`.

```ts
{
  id: "memory-organization",
  subjectId: "computer-organization",
  title: "Memory Organization",
  description: "Primary, cache, secondary memory, and memory hierarchy.",
  order: 3,
  status: "available",
  estimatedMinutes: 50,
}
```

Choose a unique kebab-case `id`, use a real `subjectId`, write a clear title and
description, avoid duplicate order values in that subject, and use
`status: "available"` only when public lessons exist. Use `"coming-soon"` for
planned chapters.

## 7. How to add an optional topic

Edit `content/topics.ts`. Use a topic when a chapter needs smaller clusters of
lessons.

```ts
{
  id: "cache-memory",
  chapterId: "memory-organization",
  subjectId: "computer-organization",
  title: "Cache Memory",
  order: 1,
  status: "available",
}
```

## 8. How to add a lesson

1. Copy `content/templates/lesson-template.ts`.
2. Place it at `content/lessons/<subject-id>/<lesson-id>.ts`.
3. Rename the exported constant. The generator finds exactly one
   `export const name: Lesson` per file.
4. Set `id`, `subjectId`, `chapterId`, and optional `topicId`.
5. Add `title`, `summary`, `difficulty`, `estimatedMinutes`, `order`, and `tags`.
6. Add `learningObjectives`.
7. Add structured `blocks`.
8. Link a quiz with `quizId` or `quizRefs` when ready.
9. Set `visibility: "draft"` until reviewed, then `"published"`.
10. Run `npm run generate:content`, `npm run validate:content`, and
    `npm run build`.

```ts
import type { Lesson } from "../../types";

export const binaryPlaceValueLesson: Lesson = {
  id: "binary-place-value",
  subjectId: "computer-fundamentals",
  chapterId: "number-systems",
  topicId: "positional-systems",
  title: "Binary Place Value",
  summary: "Learn how each binary digit contributes a power of two.",
  difficulty: "beginner",
  estimatedMinutes: 12,
  order: 4,
  tags: ["binary", "number-systems"],
  visibility: "draft",
  quizId: "number-systems-quiz",
  learningObjectives: [
    "Identify place values in a binary number.",
    "Convert a short binary number to decimal.",
  ],
  blocks: [
    { type: "heading", level: 2, text: "Binary uses powers of two" },
    { type: "paragraph", text: "In binary, each position has value $2^n$ from right to left." },
    { type: "math-block", latex: "1011_2 = 1\\cdot2^3 + 0\\cdot2^2 + 1\\cdot2^1 + 1\\cdot2^0" },
    { type: "definition", term: "Bit", definition: "A bit is either $0$ or $1$." },
    { type: "callout", variant: "exam", title: "Exam note", text: "Binary conversion is a common MCQ pattern." },
    { type: "keyPoints", points: ["The rightmost bit is $2^0$.", "Move left by multiplying by $2$."] },
  ],
};
```

## 9. Every supported lesson block

Do not invent new block names. Actual supported blocks are:

| Type | Use | Required fields | Optional fields | Notes |
|---|---|---|---|---|
| `paragraph` | Normal prose | `text` | none | `$...$` inline math is parsed. |
| `heading` | Section heading | `level`, `text` | `id` | Levels are `2`, `3`, or `4`. |
| `list` | Bullet or numbered list | `style`, `items` | none | `style` is `"bullet"` or `"number"`. |
| `definition` | Term and definition | `term`, `definition` | none | Bordered definition card. |
| `callout` | Note box | `variant`, `text` | `title` | Variants: `info`, `tip`, `warning`, `exam`. |
| `highlight` | Short emphasis block | `text` | `title` | Use for important facts that need emphasis without a full callout. |
| `keyPoints` | Short takeaways | `points` | none | Actual type is camelCase, not `key-points`. |
| `summary` | End summary | `points` | `title` | Highlighted summary card. |
| `steps` | Ordered process | `steps` | `title` | Each step has `text` and optional `title`. |
| `comparison` | Comparison table | `columns`, `rows` | `title` | Row length must match column count. |
| `worked-example` | Problem walkthrough | `title`, `problem`, `steps` | `finalAnswer` | Problem, steps, answer. |
| `common-mistakes` | Mistake/correction pairs | `items` | none | Each item has `mistake`, `correction`. |
| `exam-pattern` | Exam note | `exam`, `note` | `frequency` | Frequency can be `rare`, `occasional`, `frequent`, `very-frequent`. |
| `practice-question` | Inline practice | `id`, `prompt`, `options`, `correctAnswer` | `questionType`, `explanation`, `difficulty` | Single-select MCQ only; answer ID must match one option ID. |
| `flashcards` | Reveal cards | `cards` | `title` | Cards have `front` and `back`. |
| `code` | Code sample | `code` | `language`, `caption` | Horizontal-scroll code block. |
| `image` | Static or external image | `src`, `alt` | `caption`, `width`, `height` | Alt text is required. |
| `math-inline` | Standalone inline math | `latex` | none | KaTeX inline. |
| `math-block` | Display equation | `latex` | `label` | KaTeX display with copy button. |
| `formula` | Named formula | `latex`, `name` | `description` | Formula card. |
| `table` | Generic table | `headers`, `rows` | `caption`, `dense` | Row width must match headers. |
| `truth-table` | Boolean truth table | `variables`, `expressions`, `rows` | `caption` | Values are `0` or `1`. |
| `mermaid` | General diagrams | `definition` | `caption` | Runtime renderer catches Mermaid errors. |
| `logic-circuit` | Logic gates | `data` | none | Validates node and wire references. |
| `karnaugh-map` | K-map | `data` | none | Validates dimensions and groups. |
| `number-system-conversion` | Base conversion steps | `from`, `to`, `input`, `steps`, `result` | none | Bases are binary, octal, decimal, hexadecimal. |
| `binary-arithmetic` | Binary arithmetic | `operation`, `operands`, `result` | `steps` | Operations: add, subtract, multiply, divide. |

Unsupported typed blocks today: `timing-diagram`, `automata-diagram`,
`tree-diagram`, `graph-diagram`, and `memory-diagram`. Use `mermaid` when
appropriate or add a renderer and validator first.

## 10. Inline text formatting

Lesson text fields accept either the older string format or structured rich
inline tokens. The active renderer supports:

- Plain text.
- Inline KaTeX using `$...$`.
- Escaped literal dollars using `\$`.
- Bold, italic, inline code, highlighted text, internal lesson links, and
  explicit external links through structured inline tokens.

```ts
{ type: "paragraph", text: "There are $2^n$ values for $n$ bits. A price like \\$100 is text." }
```

Structured inline example:

```ts
{
  type: "paragraph",
  text: [
    "A ",
    { type: "bold", children: ["logic gate"] },
    " performs a Boolean operation such as ",
    { type: "math", latex: "A \\cdot B" },
    ". Use ",
    { type: "code", text: "logic-circuit" },
    " for gate diagrams.",
  ],
}
```

Internal lesson link:

```ts
{ type: "lesson-link", lessonId: "boolean-basics-intro", children: ["review Boolean basics"] }
```

External link:

```ts
{ type: "external-link", href: "https://katex.org/docs/supported", children: ["KaTeX syntax"] }
```

## 11. Mathematical expressions

All formulas use KaTeX-compatible LaTeX. Inside TypeScript strings, escape
backslashes as `\\`.

```ts
{ type: "paragraph", text: "A byte has $2^8$ possible values." }
{ type: "math-block", latex: "\\frac{a}{b}" }
{ type: "math-block", latex: "\\overline{A + B}" }
{ type: "math-block", latex: "A \\oplus B" }
{ type: "math-block", latex: "\\sum_{i=1}^{n} i" }
{ type: "math-block", latex: "\\sqrt{x^2 + y^2}" }
{ type: "math-block", latex: "\\{0, 1\\}^n" }
{ type: "math-block", latex: "O(n \\log n)" }
{ type: "math-block", latex: "P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}" }
{ type: "math-block", latex: "\\begin{bmatrix}1 & 0 \\\\ 0 & 1\\end{bmatrix}" }
{ type: "math-block", latex: "f(x)=\\begin{cases}0,&x<0\\\\1,&x\\ge 0\\end{cases}" }
```

Common mistakes are missing escaped backslashes, unmatched `$`, and using ASCII
formulas instead of KaTeX. Validation reports invalid KaTeX with the lesson ID
and block index.

## 12. Tables and truth tables

```ts
{
  type: "table",
  headers: ["System", "Base", "Digits"],
  rows: [
    ["Binary", "$2$", "0, 1"],
    ["Hexadecimal", "$16$", "0-9, A-F"],
  ],
  caption: "Common number systems",
}
```

```ts
{
  type: "truth-table",
  variables: ["A", "B"],
  expressions: [{ label: "A and B", latex: "A \\cdot B" }],
  rows: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]],
}
```

Generic table rows must match header count. Truth table rows must contain one
value for each variable and expression.

## 13. Mermaid diagrams

Use Mermaid for flowcharts, state diagrams, sequence diagrams, ER diagrams,
class diagrams, process diagrams, and simple architecture diagrams.

```ts
{
  type: "mermaid",
  definition: `flowchart TD
    A[Start] --> B{Binary?}
    B -->|Yes| C[Convert by powers of 2]
    B -->|No| D[Choose another method]`,
  caption: "Choosing a conversion method",
}
```

Use template literals for multi-line definitions. Do not use Mermaid for
logic-gate circuits; use `logic-circuit`.

## 14. Logic-circuit diagrams

Supported gates: `AND`, `OR`, `NOT`, `NAND`, `NOR`, `XOR`, `XNOR`, `BUFFER`.

```ts
{
  type: "logic-circuit",
  data: {
    title: "AND gate",
    inputs: [
      { id: "a", label: "A", x: 20, y: 70 },
      { id: "b", label: "B", x: 20, y: 110 },
    ],
    gates: [{ id: "and1", kind: "AND", x: 120, y: 70 }],
    outputs: [{ id: "y", label: "Y", x: 230, y: 90 }],
    wires: [
      { from: "a", to: "and1", toPort: "a" },
      { from: "b", to: "and1", toPort: "b" },
      { from: "and1", to: "y" },
    ],
  },
}
```

Validation rejects duplicate node IDs, unknown gate kinds, and wires whose
`from` or `to` endpoint does not exist.

## 15. Karnaugh maps

Use Gray-code row and column labels. Cells are `0`, `1`, or `"X"` for
don't-care.

```ts
{
  type: "karnaugh-map",
  data: {
    variables: ["A", "B", "C", "D"],
    rowLabels: ["00", "01", "11", "10"],
    colLabels: ["00", "01", "11", "10"],
    cells: [
      [1, 1, 0, 0],
      [0, "X", 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 1],
    ],
    groups: [
      { label: "G1", cells: [{ row: 0, col: 0 }, { row: 0, col: 1 }] },
    ],
    caption: "Example 4-variable K-map",
  },
}
```

Validation checks rectangular cells, row/column label counts, group coordinates,
and group sizes. The renderer shows labels and visible overlays.

## 16. Other specialized diagrams

Actually supported typed diagram/helper blocks are `logic-circuit`,
`karnaugh-map`, `number-system-conversion`, and `binary-arithmetic`. There are
no typed renderers today for timing diagrams, automata diagrams, tree diagrams,
graph diagrams, or memory diagrams.

## 17. Images

Put static image assets in `public/`, for example `public/diagrams/cache.png`.

```ts
{
  type: "image",
  src: "/diagrams/cache.png",
  alt: "Cache memory between CPU and main memory",
  caption: "Cache memory position in the memory hierarchy",
  width: 900,
  height: 500,
}
```

The lesson renderer prefixes public image paths with `NEXT_PUBLIC_BASE_PATH`, so
assets work under `/cs_prep`. Always include useful alt text. Prefer SVG for
diagrams and PNG/WebP for raster images. Do not use screenshots for formulas or
diagrams that have a supported renderer.

## 18. How to add a quiz

1. Copy `content/templates/quiz-template.ts`.
2. Place it at `content/quizzes/<subject-id>/<quiz-id>.ts`.
3. Rename the exported constant. The generator expects one
   `export const name: Quiz` per file.
4. Set `id`, `subjectId`, optional `chapterId` and `topicId`.
5. Set `title`, `description`, `passPercentage`, optional `timeLimitSeconds`,
   `shuffleQuestions`, `shuffleOptions`, and `visibility`.
6. Add questions with unique question IDs.
7. Link from a lesson using `quizId` or `quizRefs`.

```ts
import type { Quiz } from "../../types";

export const binaryPlaceValueQuiz: Quiz = {
  id: "binary-place-value-quiz",
  subjectId: "computer-fundamentals",
  chapterId: "number-systems",
  title: "Binary Place Value Quiz",
  description: "Check basic binary place value.",
  passPercentage: 70,
  timeLimitSeconds: 300,
  shuffleQuestions: false,
  shuffleOptions: false,
  visibility: "draft",
  questions: [
    {
      id: "q1",
      prompt: "What is the decimal value of $1011_2$?",
      choices: ["9", "10", "11", "12"],
      correctIndex: 2,
      explanation: "$1011_2 = 8 + 2 + 1 = 11$.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["binary"],
      verified: true,
      isPreviousYear: false,
    },
    {
      id: "q2",
      prompt: "Which position has value $2^0$?",
      choices: ["Leftmost bit", "Rightmost bit", "Middle bit", "Sign bit only"],
      correctIndex: 1,
      explanation: "The rightmost bit is the least significant bit.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      verified: true,
    },
  ],
};
```

Optional metadata includes `negativeMarks`, `source`, `exam`, `year`,
`isPreviousYear`, `verified`, `syllabusCode`, and `relatedLessonRef`. Never set
`isPreviousYear: true` unless the source is verified.

## 19. Every question type

The platform intentionally supports single-select MCQ quizzes only. True/false
questions can be written as normal two-option MCQs. Do not author multi-select,
short-answer, or free-text quiz questions.

```ts
// MCQ
{ id: "q1", prompt: "Which base is binary?", choices: ["2", "8"], correctIndex: 0, explanation: "Binary is base 2.", questionType: "mcq" }

// True/false as ordinary MCQ
{ id: "q2", prompt: "Binary uses only 0 and 1.", choices: ["True", "False"], correctIndex: 0, explanation: "Binary is base 2.", questionType: "mcq" }
```

## 20. Linking quizzes to lessons

Primary link:

```ts
quizId: "number-systems-quiz"
```

Multiple references:

```ts
quizRefs: [
  { subjectId: "computer-fundamentals", contentType: "quiz", id: "number-systems-quiz" },
]
```

`quizId` is rendered by the lesson page call-to-action. `quizRefs` is validated
but not currently rendered as multiple buttons.

## 21. Draft, hidden, and published content

- `published`: included in public registries, search, navigation, lesson counts,
  and static routes.
- `draft`: excluded from public registries and routes.
- `hidden`: excluded like draft.

If `visibility` is omitted, content defaults to published.

## 22. Automatic registries

`scripts/generate-content-registry.mjs` scans `content/lessons/**/*.ts` and
`content/quizzes/**/*.ts`, skipping `index.ts`, declaration files, generated
files, and templates. Each content file must export exactly one typed `Lesson`
or `Quiz` constant.

Generated outputs:

- `content/generated/lesson-registry.ts`
- `content/generated/quiz-registry.ts`
- `content/generated/content-manifest.ts`

Authors do not manually import lessons or quizzes into `content/lessons/index.ts`
or `content/quizzes/index.ts`.

## 23. Automatic previous and next navigation

`lib/navigation.ts` orders lessons by
`subject.order -> chapter.order -> topic.order -> lesson.order`. Authors usually
do not set `prevLessonId` or `nextLessonId`.

## 24. Validation

Run `npm run validate:content`. It checks duplicate IDs, duplicate lesson order,
broken references, missing required published lesson fields, invalid KaTeX,
empty Mermaid definitions, invalid tables, invalid truth tables, invalid logic
circuits, invalid K-map groups, missing image alt text, invalid practice
answers, invalid quiz answers, duplicate question IDs, duplicate choice text,
invalid passing scores, and invalid time limits.

Example errors:

```text
lesson:binary-place-value: unknown chapter `memory` under subject `computer-fundamentals`
lesson:binary-place-value block#2(math-block): invalid KaTeX: ...
quiz:binary-place-value-quiz q#0(q1): correctIndex 4 out of range
```

## 25. Local authoring workflow

```bash
npm ci
npm run dev
npm run generate:content
npm run validate:content
npm run typecheck
npm run lint
npm test
NEXT_PUBLIC_BASE_PATH=/cs_prep npm run build
npm run verify:static-export
```

`npm run build` automatically runs `prebuild`, which runs content generation and
validation first. CI uses npm and `package-lock.json`; `bun.lock` exists but is
not used by GitHub Actions.

## 26. GitHub Pages publishing workflow

The workflow is `.github/workflows/nextjs.yml`. It runs on pushes to `main` and
manual dispatch. It derives `NEXT_PUBLIC_BASE_PATH` from the repository name, so
production uses `/cs_prep`, installs with `npm ci`, runs quality checks, builds
the static export, verifies `out/`, creates `out/.nojekyll`, uploads `out/`, and
deploys with the `github-pages` environment.

Expected URL:

```text
https://ankitkg9711-creator.github.io/cs_prep/
```

Repository setting required: Pages source must be "GitHub Actions".

## 27. AI content-generation contract

```text
You are adding content to the `ankitkg9711-creator/cs_prep` repository.
Read `docs/CONTENT_AUTHORING_HANDBOOK.md` and `content/types.ts` first.
Do not invent unsupported block types.
Use only existing subject, chapter, and topic IDs unless explicitly asked to add taxonomy entries.
Create one lesson per TypeScript file and one quiz per TypeScript file.
Export exactly one `Lesson` or `Quiz` constant per file.
Use valid TypeScript and repository-ready imports.
Escape LaTeX backslashes correctly inside strings.
Use KaTeX for formulas, not ASCII formulas or screenshots.
Use Mermaid only for appropriate general diagrams.
Use `logic-circuit` for gate diagrams and `karnaugh-map` for K-maps.
Include learning objectives, concise summaries, and explanations for every question.
Set `visibility: "draft"` until human review.
Do not falsely mark questions as previous-year questions.
Never edit `content/generated/*` manually.
After edits, run generation, validation, type-check, tests, and build.

Subject:
Chapter:
Topic:
Lesson title:
Difficulty:
Target duration:
Learning objectives:
Required blocks:
Quiz size:
Exam focus:
```

## 28. Common mistakes and troubleshooting

| Problem | Fix |
|---|---|
| Wrong ID | Copy IDs from taxonomy files. Do not guess. |
| Duplicate ordering | Pick an unused `order` in the same chapter. |
| Broken quiz link | Ensure `quizId` matches a generated quiz ID. |
| Invalid LaTeX escaping | Use `\\frac`, `\\overline`, and `\\sum` inside strings. |
| Mermaid newline errors | Use a template literal with real line breaks. |
| Invalid wire references | Match `from` and `to` to real input, gate, or output IDs. |
| K-map group errors | Keep group cells inside row/column bounds. |
| Missing alt text | Add a meaningful `alt` field to every image block. |
| Draft content not appearing | Change visibility to `published` after review. |
| Incorrect public asset path | Put files under `public/` and use paths like `/diagrams/file.svg`. |
| Editing generated files | Revert manual generated edits and run `npm run generate:content`. |
| Build succeeds locally but fails in CI | Run `npm ci` and `NEXT_PUBLIC_BASE_PATH=/cs_prep npm run build`. |
| Root path works but `/cs_prep` fails | Check raw `href`, `src`, CSS URLs, and public asset references. |

## 29. Final publishing checklist

- New subject: taxonomy entry, subject description, no learner-facing status label.
- New chapter: correct subject, clear title, unique order.
- New topic: correct subject/chapter and useful grouping.
- New lesson: one file, valid IDs, summary, objectives, supported blocks, correct visibility.
- New quiz: one file, unique questions, valid answers, explanations, correct visibility.
- Formula-heavy lesson: KaTeX used, backslashes escaped, validation passes.
- Diagram-heavy lesson: Mermaid for general diagrams, `logic-circuit` for gates,
  `karnaugh-map` for K-maps, alt text for images.
- Final commit: run install, generation, validation, type-check, lint, tests,
  `/cs_prep` build, and static export verification.
