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
      prompt: "Select all universal logic gates.",
      choices: ["AND", "NAND", "NOR", "XOR"],
      correctIndex: 1,                          // canonical single answer for back-compat
      correctIndices: [1, 2],                   // real multi-select answer set
      explanation: "NAND and NOR are functionally complete on their own.",
      questionType: "multi-select",
      difficulty: "intermediate",
      marks: 2,
      negativeMarks: 0.5,
      verified: true,
    },
  ],
};
