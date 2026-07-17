import type { Lesson } from "../../types";

export const numberSystemsLesson: Lesson = {
  id: "number-systems-intro",
  subjectId: "computer-fundamentals",
  chapterId: "number-systems",
  topicId: "positional-systems",
  title: "Introduction to Number Systems",
  summary:
    "Understand how binary, octal, decimal, and hexadecimal systems represent values, and why they matter for DSSSB TGT CS.",
  difficulty: "beginner",
  estimatedMinutes: 15,
  tags: ["number-systems", "binary", "hexadecimal", "fundamentals"],
  order: 1,
  learningObjectives: [
    "Explain what a positional number system is.",
    "Identify decimal, binary, octal, and hexadecimal bases.",
    "Recognise where each system is used in computer science.",
  ],
  quizId: "number-systems-quiz",
  nextLessonId: "base-conversions",
  blocks: [
    {
      type: "paragraph",
      text: "A number system is a way of representing numbers using a consistent set of symbols. In computer science we care about four systems in particular: decimal (base 10), binary (base 2), octal (base 8), and hexadecimal (base 16). Every positional system assigns weight to a digit based on its position.",
    },
    {
      type: "keyPoints",
      points: [
        "Decimal uses digits 0–9; every position is a power of 10.",
        "Binary uses only 0 and 1; every position is a power of 2.",
        "Octal groups binary digits in threes; hexadecimal groups them in fours.",
        "Computers store all data as binary under the hood.",
      ],
    },
    { type: "heading", level: 2, text: "The Four Systems at a Glance" },
    {
      type: "table",
      headers: ["System", "Base", "Digits", "Common Use"],
      rows: [
        ["Decimal", "10", "0–9", "Everyday arithmetic"],
        ["Binary", "2", "0, 1", "Digital electronics, machine code"],
        ["Octal", "8", "0–7", "File permissions (Unix)"],
        ["Hexadecimal", "16", "0–9, A–F", "Memory addresses, colour codes"],
      ],
    },
    { type: "heading", level: 2, text: "Positional Value" },
    {
      type: "paragraph",
      text: "In any base-b system the value of a number is the sum of each digit multiplied by b raised to the digit's position (counted from the right, starting at 0).",
    },
    {
      type: "code",
      language: "text",
      code: "Example — decimal 305\n= 3 × 10² + 0 × 10¹ + 5 × 10⁰\n= 300 + 0 + 5\n\nExample — binary 1011\n= 1 × 2³ + 0 × 2² + 1 × 2¹ + 1 × 2⁰\n= 8 + 0 + 2 + 1  = 11 (decimal)",
    },
    {
      type: "callout",
      variant: "exam",
      title: "Exam tip",
      text: "DSSSB frequently asks the decimal equivalent of a small binary or hexadecimal value. Practise mental conversions up to 8-bit values.",
    },
    { type: "heading", level: 2, text: "Why Hexadecimal?" },
    {
      type: "paragraph",
      text: "A byte (8 bits) can be written as exactly two hexadecimal digits, making hex a compact way to display binary data. That is why memory dumps, colour codes (#FF9900), and MAC addresses use hex.",
    },
    {
      type: "definition",
      term: "Nibble",
      definition:
        "A group of 4 bits, representable by a single hexadecimal digit (0–F).",
    },
  ],
};
