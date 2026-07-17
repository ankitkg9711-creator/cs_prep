import type { Quiz } from "../../types";

export const numberSystemsQuiz: Quiz = {
  id: "number-systems-quiz",
  subjectId: "computer-fundamentals",
  chapterId: "number-systems",
  title: "Number Systems Quiz",
  description: "Test your understanding of binary, octal, decimal, and hex representations and conversions.",
  passPercentage: 70,
  questions: [
    {
      id: "q1",
      prompt: "What is the decimal equivalent of the binary number 1011?",
      choices: ["9", "10", "11", "13"],
      correctIndex: 2,
      explanation: "1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 8 + 0 + 2 + 1 = 11.",
    },
    {
      id: "q2",
      prompt: "How many bits are in a nibble?",
      choices: ["2", "4", "8", "16"],
      correctIndex: 1,
      explanation: "A nibble is exactly 4 bits, representable by one hexadecimal digit.",
    },
    {
      id: "q3",
      prompt: "The hexadecimal digit F represents which decimal value?",
      choices: ["10", "14", "15", "16"],
      correctIndex: 2,
      explanation: "A=10, B=11, C=12, D=13, E=14, F=15.",
    },
    {
      id: "q4",
      prompt: "Which base is most compact for representing a byte?",
      choices: ["Binary", "Octal", "Decimal", "Hexadecimal"],
      correctIndex: 3,
      explanation: "A byte (8 bits) fits in exactly two hex digits, making hex the most compact of the four.",
    },
    {
      id: "q5",
      prompt: "Convert decimal 25 to binary.",
      choices: ["10011", "11001", "10101", "11010"],
      correctIndex: 1,
      explanation: "25 = 16 + 8 + 1 = 2⁴ + 2³ + 2⁰ = 11001₂.",
    },
  ],
};
