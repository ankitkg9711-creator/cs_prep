import type { Lesson } from "../../types";

export const baseConversionsLesson: Lesson = {
  id: "base-conversions",
  subjectId: "computer-fundamentals",
  chapterId: "number-systems",
  topicId: "conversions",
  title: "Converting Between Bases",
  summary:
    "Master the standard algorithms for converting between binary, octal, decimal, and hexadecimal.",
  difficulty: "beginner",
  estimatedMinutes: 20,
  tags: ["conversions", "binary", "hexadecimal"],
  order: 2,
  learningObjectives: [
    "Convert between decimal, binary, octal, and hexadecimal.",
    "Use the division-remainder method for decimal → other bases.",
    "Group binary digits to switch quickly between binary/octal/hex.",
  ],
  prevLessonId: "number-systems-intro",
  nextLessonId: "boolean-basics-intro",
  blocks: [
    { type: "heading", level: 2, text: "Decimal → Binary (Repeated Division)" },
    {
      type: "paragraph",
      text: "Divide the decimal number by 2 repeatedly, recording each remainder. The binary representation is the remainders read from bottom to top.",
    },
    {
      type: "code",
      language: "text",
      code: "Convert 13 to binary:\n13 ÷ 2 = 6  rem 1\n 6 ÷ 2 = 3  rem 0\n 3 ÷ 2 = 1  rem 1\n 1 ÷ 2 = 0  rem 1\n\nRead bottom→top: 1101₂",
    },
    { type: "heading", level: 2, text: "Binary → Decimal (Positional Sum)" },
    {
      type: "paragraph",
      text: "Multiply each bit by its positional power of 2 and sum the results.",
    },
    { type: "heading", level: 2, text: "Binary ↔ Hexadecimal" },
    {
      type: "list",
      style: "bullet",
      items: [
        "Binary → Hex: group bits into fours from the right, then convert each group.",
        "Hex → Binary: replace each hex digit with its 4-bit binary equivalent.",
      ],
    },
    {
      type: "callout",
      variant: "tip",
      text: "Memorise the 16 hex ↔ 4-bit binary pairs. It removes an entire step from most exam conversion questions.",
    },
    { type: "heading", level: 2, text: "Binary ↔ Octal" },
    {
      type: "paragraph",
      text: "The same idea, but in groups of three bits. This is why octal was popular before hexadecimal became dominant.",
    },
    {
      type: "keyPoints",
      points: [
        "Repeated division converts decimal → any base.",
        "Positional sum converts any base → decimal.",
        "Binary ↔ hex uses groups of 4; binary ↔ octal uses groups of 3.",
      ],
    },
  ],
};
