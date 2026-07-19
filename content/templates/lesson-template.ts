import type { Lesson } from "../types";

// AUTHORING TEMPLATE — copy this file to
// `content/lessons/<subject-id>/<lesson-id>.ts`, rename the exported const,
// and edit the fields. Templates are `visibility: "draft"` so they never
// appear on the site; flip to `"published"` when ready.

export const templateLesson: Lesson = {
  id: "template-lesson",                          // unique kebab-case
  subjectId: "computer-fundamentals",             // must exist in subjects.ts
  chapterId: "number-systems",                    // must exist in chapters.ts
  topicId: "positional-systems",                  // optional; must exist in topics.ts
  title: "Human-readable lesson title",
  summary: "One or two sentences shown on cards & search results.",
  difficulty: "beginner",                         // "beginner" | "intermediate" | "advanced"
  estimatedMinutes: 15,                           // aim 10–25
  order: 99,                                      // unique within (subject, chapter)
  tags: ["example", "template"],
  visibility: "draft",                            // flip to "published" when ready

  learningObjectives: [
    "State the core rule this lesson teaches.",
    "Apply the rule to a worked example.",
    "Identify one common mistake.",
  ],

  quizId: undefined,                              // set to a Quiz.id when ready
  prerequisites: [
    // { subjectId: "computer-fundamentals", contentType: "lesson", id: "some-earlier-lesson" }
  ],
  relatedLessonRefs: [],

  blocks: [
    { type: "paragraph", text: "Intro paragraph. Inline math like $2^n$ is supported inside `$...$`." },
    {
      type: "paragraph",
      text: [
        "Use structured inline tokens for ",
        { type: "bold", children: ["bold"] },
        ", ",
        { type: "italic", children: ["italic"] },
        ", ",
        { type: "code", text: "inline code" },
        ", ",
        { type: "highlight", children: ["highlighted text"] },
        ", and ",
        { type: "math", latex: "A \\cdot B" },
        ".",
      ],
    },
    { type: "highlight", title: "Important", text: "Use highlights for one must-remember fact." },

    { type: "heading", level: 2, text: "Definition" },
    { type: "definition", term: "Concept name", definition: "One-sentence definition using $LaTeX$ when needed." },

    { type: "heading", level: 2, text: "Formula" },
    { type: "formula", name: "Example", latex: "E = mc^2", description: "Rest-mass energy." },

    { type: "heading", level: 2, text: "Worked example" },
    {
      type: "worked-example",
      title: "Compute the sum",
      problem: "Add $1011_2$ and $0110_2$.",
      steps: [
        { title: "Align", text: "Line up the operands by least-significant bit." },
        { title: "Add", text: "Add column by column, carrying as needed." },
      ],
      finalAnswer: "$10001_2$",
    },

    { type: "heading", level: 2, text: "Compare" },
    {
      type: "comparison",
      columns: ["Feature", "Option A", "Option B"],
      rows: [
        ["Speed", "Fast", "Slow"],
        ["Memory", "Low", "High"],
      ],
    },

    { type: "heading", level: 2, text: "Exam pattern" },
    { type: "exam-pattern", exam: "DSSSB TGT CS", note: "Usually 1 MCQ per paper.", frequency: "frequent" },

    { type: "heading", level: 2, text: "Common mistakes" },
    {
      type: "common-mistakes",
      items: [
        { mistake: "Confusing X with Y.", correction: "Remember that X is …" },
      ],
    },

    { type: "heading", level: 2, text: "Try it yourself" },
    {
      type: "practice-question",
      id: "pq1",
      questionType: "mcq",
      prompt: "What is $2^{10}$?",
      options: [
        { id: "a", text: "512" },
        { id: "b", text: "1024" },
        { id: "c", text: "2048" },
      ],
      correctAnswer: "b",
      explanation: "$2^{10} = 1024$.",
      difficulty: "beginner",
    },

    {
      type: "summary",
      points: ["The rule.", "The formula.", "The most common exam pitfall."],
    },
  ],

  metadata: {
    lastReviewedAt: "2026-01-01",
    reviewedBy: "author-name",
    syllabusCodes: [],
    examRelevance: ["DSSSB TGT CS"],
  },
};
