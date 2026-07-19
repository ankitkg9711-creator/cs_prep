# Content Authoring Guide

Use the full handbook as the source of truth:

- `docs/CONTENT_AUTHORING_HANDBOOK.md`
- `docs/Content-Authoring-Handbook.docx`

Quick rules:

- Content is typed TypeScript. There is no CMS, database, or runtime content API.
- Add one lesson per file under `content/lessons/<subject-id>/`.
- Add one quiz per file under `content/quizzes/<subject-id>/`.
- Public quizzes are single-select MCQ only.
- Lesson text supports plain strings with `$...$` inline math and structured rich inline tokens for bold, italic, inline code, highlights, lesson links, and external links.
- Use `mermaid` for workflow/general diagrams, `logic-circuit` for gate diagrams, and `karnaugh-map` for K-maps.
- Never edit `content/generated/*` manually.
- Run `npm run generate:content`, `npm run validate:content`, `npm run typecheck`, `npm run lint`, `npm test`, and `NEXT_PUBLIC_BASE_PATH=/cs_prep npm run build` before publishing.
