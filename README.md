# DSSSB TGT Computer Science Learning Platform

A static, mobile-first learning platform for DSSSB TGT Computer Science exam prep.
Built with **Next.js 15 App Router**, **TypeScript**, and **Tailwind CSS**. Deploys to **GitHub Pages** as a static export.

## Local development

```bash
npm install
npm run dev      # http://localhost:8080
```

## Production build (static export)

```bash
npm run build    # emits ./out/
```

The workflow at `.github/workflows/deploy.yml` builds and deploys `out/` to GitHub Pages
on every push to `main`. The base path is derived from the repo name automatically.

For local previews without a subpath: `NEXT_PUBLIC_BASE_PATH="" npm run build`.
To simulate the GH Pages subpath locally: `NEXT_PUBLIC_BASE_PATH="/my-repo" npm run build`.

## Architecture

- `content/subjects.ts` – subject metadata
- `content/chapters.ts` – chapter metadata
- `content/topics.ts` – topic metadata
- `content/lessons/<subject>/*.ts` – one typed file per lesson
- `content/quizzes/<subject>/*.ts` – one typed file per quiz
- `content/lessons/index.ts` and `content/quizzes/index.ts` aggregate everything
- `lib/progress.ts` – localStorage progress (no server, no accounts)
- `lib/search.ts` – build-time client-side search index
- `components/lesson/LessonRenderer.tsx` – reusable lesson renderer
- `components/quiz/QuizRenderer.tsx` – reusable quiz renderer

## Adding content

### New lesson

1. Create `content/lessons/<subject-id>/<lesson-id>.ts` exporting a `Lesson`.
2. Import & append it in `content/lessons/index.ts`.
3. Ensure the referenced `subjectId` and `chapterId` exist in `subjects.ts` / `chapters.ts`.

### New quiz

1. Create `content/quizzes/<subject-id>/<quiz-id>.ts` exporting a `Quiz`.
2. Import & append it in `content/quizzes/index.ts`.
3. Link a lesson to the quiz by setting `quizId` on the lesson.

### New subject / chapter

Add entries to `content/subjects.ts` and `content/chapters.ts`. Coming-soon entries
render placeholder states automatically — no additional wiring required.

Dynamic routes call `generateStaticParams()` from the typed content, so a new item
appears in `out/` as soon as it exists in the content files and you rebuild.

## Constraints (by design)

- No API routes, Server Actions, middleware, databases, auth, or runtime secrets.
- All data flows are typed static imports; the only mutable state is `localStorage`.
- `next/image` runs with `unoptimized: true` for GitHub Pages compatibility.
