import type { Quiz } from "../../types";

export const booleanBasicsQuiz: Quiz = {
  id: "boolean-basics-quiz",
  subjectId: "digital-electronics",
  chapterId: "boolean-algebra",
  title: "Boolean Algebra Basics Quiz",
  description: "Truth tables, laws, and universal gates.",
  passPercentage: 70,
  questions: [
    {
      id: "q1",
      prompt: "Which of the following is a universal gate?",
      choices: ["AND", "OR", "NAND", "XOR"],
      correctIndex: 2,
      explanation: "NAND and NOR are universal — any Boolean function can be built from either alone.",
    },
    {
      id: "q2",
      prompt: "What is the value of A + 1 in Boolean algebra?",
      choices: ["A", "1", "0", "Ā"],
      correctIndex: 1,
      explanation: "Null law: OR-ing anything with 1 gives 1.",
    },
    {
      id: "q3",
      prompt: "By De Morgan's law, ¬(A · B) equals:",
      choices: ["¬A · ¬B", "¬A + ¬B", "A + B", "A · B"],
      correctIndex: 1,
      explanation: "¬(A·B) = ¬A + ¬B — one of the two De Morgan identities.",
    },
    {
      id: "q4",
      prompt: "The output of A · Ā is:",
      choices: ["A", "Ā", "0", "1"],
      correctIndex: 2,
      explanation: "A variable AND-ed with its complement is always 0 (complement law).",
    },
  ],
};
