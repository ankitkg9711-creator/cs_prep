import type { Quiz } from "../types";

// AUTHORING TEMPLATE — copy to `content/quizzes/<subject-id>/<quiz-id>.ts`
// and rename the exported const. Templates stay as drafts.

export const templateQuiz: Quiz = {
  id: "template-quiz",
  subjectId: "computer-fundamentals",
  chapterId: "number-systems",
  title: "Template Quiz",
  description: "Short description shown on quiz cards.",
  passPercentage: 70,
  timeLimitSeconds: 600,
  shuffleQuestions: false,
  shuffleOptions: false,
  visibility: "draft",
  questions: [
    {
      id: "q1",
      prompt: "Which base uses only 0 and 1?",
      choices: ["Decimal", "Binary", "Octal", "Hex"],
      correctIndex: 1,
      explanation: "Binary (base 2) uses only 0 and 1.",
      questionType: "mcq",
      difficulty: "beginner",
      marks: 1,
      tags: ["binary"],
      exam: "DSSSB TGT CS",
      isPreviousYear: false,
      verified: true,
    },
    {
      id: "q2",
      prompt: "Which single gate is universal by itself?",
      choices: ["AND", "NAND", "XOR", "OR"],
      correctIndex: 1,
      explanation: "NAND is functionally complete: every Boolean function can be built from NAND gates alone.",
      questionType: "mcq",
      difficulty: "intermediate",
      marks: 2,
      negativeMarks: 0.5,
      verified: true,
    },
  ],
};
