import type { Lesson } from "../../types";

export const booleanBasicsLesson: Lesson = {
  id: "boolean-basics-intro",
  subjectId: "digital-electronics",
  chapterId: "boolean-algebra",
  topicId: "boolean-basics",
  title: "Boolean Algebra & Logic Gates",
  summary:
    "Boolean variables, operations, truth tables, universal gates, De Morgan's laws, and the identities you need to simplify any Boolean expression on the DSSSB TGT CS paper.",
  difficulty: "beginner",
  estimatedMinutes: 22,
  tags: ["boolean", "logic-gates", "truth-table", "de-morgan"],
  order: 1,
  prevLessonId: "base-conversions",
  quizId: "boolean-basics-quiz",
  learningObjectives: [
    "State the three basic Boolean operations and their algebraic symbols.",
    "Build a truth table for any two- or three-variable Boolean expression.",
    "Apply the identity, null, complement, idempotent, absorption, and De Morgan's laws.",
    "Recognise the standard logic-gate symbols and identify the universal gates.",
  ],
  blocks: [
    {
      type: "paragraph",
      text: "Boolean algebra is the branch of algebra where variables take only two values, $0$ (false) and $1$ (true). It is the mathematical foundation of every digital circuit.",
    },

    { type: "heading", level: 2, text: "Basic Operations" },
    {
      type: "table",
      dense: true,
      headers: ["Operation", "Notation", "Alt. notation", "Meaning"],
      rows: [
        ["AND", "$A \\cdot B$", "$A \\land B$", "1 only when both inputs are 1"],
        ["OR", "$A + B$", "$A \\lor B$", "1 when at least one input is 1"],
        ["NOT", "$\\overline{A}$", "$\\neg A$", "Inverts the input"],
        ["XOR", "$A \\oplus B$", "—", "1 when inputs differ"],
        ["NAND", "$\\overline{A \\cdot B}$", "—", "NOT of AND"],
        ["NOR", "$\\overline{A + B}$", "—", "NOT of OR"],
        ["XNOR", "$\\overline{A \\oplus B}$", "—", "1 when inputs are equal"],
      ],
    },

    { type: "heading", level: 2, text: "Truth Tables" },
    {
      type: "paragraph",
      text: "A truth table enumerates every possible input combination and shows the output. For $n$ Boolean inputs there are $2^n$ rows.",
    },
    {
      type: "truth-table",
      variables: ["A", "B"],
      expressions: [
        { label: "AND", latex: "A \\cdot B" },
        { label: "OR", latex: "A + B" },
        { label: "XOR", latex: "A \\oplus B" },
        { label: "NAND", latex: "\\overline{A \\cdot B}" },
        { label: "NOR", latex: "\\overline{A + B}" },
      ],
      rows: [
        [0, 0, 0, 0, 0, 1, 1],
        [0, 1, 0, 1, 1, 1, 0],
        [1, 0, 0, 1, 1, 1, 0],
        [1, 1, 1, 1, 0, 0, 0],
      ],
      caption: "Truth table for the five most-tested two-input operations.",
    },

    { type: "heading", level: 2, text: "Fundamental Identities" },
    {
      type: "table",
      dense: true,
      headers: ["Law", "AND form", "OR form"],
      rows: [
        ["Identity", "$A \\cdot 1 = A$", "$A + 0 = A$"],
        ["Null / Domination", "$A \\cdot 0 = 0$", "$A + 1 = 1$"],
        ["Idempotent", "$A \\cdot A = A$", "$A + A = A$"],
        ["Complement", "$A \\cdot \\overline{A} = 0$", "$A + \\overline{A} = 1$"],
        ["Involution", "$\\overline{\\overline{A}} = A$", "—"],
        ["Absorption", "$A \\cdot (A + B) = A$", "$A + A \\cdot B = A$"],
      ],
    },

    { type: "heading", level: 3, text: "De Morgan's Laws" },
    { type: "math-block", latex: "\\overline{A \\cdot B} = \\overline{A} + \\overline{B}", label: "De Morgan — AND form" },
    { type: "math-block", latex: "\\overline{A + B} = \\overline{A} \\cdot \\overline{B}", label: "De Morgan — OR form" },
    {
      type: "callout",
      variant: "exam",
      title: "Exam tip",
      text: "DSSSB regularly tests De Morgan's laws through MCQs like: simplify $\\overline{A + B \\cdot C}$. Apply the outer bar first, then distribute.",
    },

    { type: "heading", level: 3, text: "Duality Principle" },
    {
      type: "paragraph",
      text: "Swap every $\\cdot$ with $+$ and every $0$ with $1$ (leaving variables unchanged) — the resulting identity is still true. Absorption becomes its own dual, and De Morgan's two forms are duals of one another.",
    },

    { type: "heading", level: 2, text: "Worked Example — Simplify $A B + A \\overline{B}$" },
    { type: "math-block", latex: "A B + A \\overline{B} = A(B + \\overline{B}) = A \\cdot 1 = A" },
    {
      type: "paragraph",
      text: "First factor out $A$ (distributive), then use the complement law $B + \\overline{B} = 1$, then the identity law $A \\cdot 1 = A$.",
    },

    { type: "heading", level: 2, text: "Logic Gate Symbols" },
    {
      type: "logic-circuit",
      data: {
        width: 420,
        height: 260,
        title: "AND, OR and NOT gates",
        description: "Standard ANSI symbols. The bubble at the output of NOT inverts the signal.",
        inputs: [
          { id: "in1", label: "A", x: 20, y: 40 },
          { id: "in2", label: "B", x: 20, y: 130 },
          { id: "in3", label: "A", x: 20, y: 220 },
        ],
        gates: [
          { id: "g1", kind: "AND", x: 140, y: 20 },
          { id: "g2", kind: "OR", x: 140, y: 110 },
          { id: "g3", kind: "NOT", x: 140, y: 200 },
        ],
        outputs: [
          { id: "o1", label: "A·B", x: 290, y: 40 },
          { id: "o2", label: "A+B", x: 290, y: 130 },
          { id: "o3", label: "Ā", x: 290, y: 220 },
        ],
        wires: [
          { from: "in1", to: "g1", toPort: "a" },
          { from: "in2", to: "g1", toPort: "b" },
          { from: "g1", to: "o1" },
          { from: "in1", to: "g2", toPort: "a" },
          { from: "in2", to: "g2", toPort: "b" },
          { from: "g2", to: "o2" },
          { from: "in3", to: "g3", toPort: "a" },
          { from: "g3", to: "o3" },
        ],
      },
    },

    { type: "heading", level: 3, text: "Universal Gates" },
    {
      type: "definition",
      term: "Universal gate",
      definition:
        "A gate that can implement any Boolean function on its own. NAND and NOR are the two universal gates — any circuit can be rewritten using only NANDs or only NORs.",
    },

    { type: "heading", level: 2, text: "Simplification Flow" },
    {
      type: "mermaid",
      definition:
        "flowchart TD\n  A[Write truth table] --> B[Derive SOP or POS]\n  B --> C{Apply Boolean laws}\n  C -->|Fewer terms?| C\n  C -->|Minimal| D[Draw gate diagram]",
      caption: "Typical DSSSB simplification workflow.",
    },

    { type: "heading", level: 2, text: "Common Mistakes" },
    {
      type: "keyPoints",
      points: [
        "Forgetting to invert the entire expression when applying De Morgan.",
        "Writing $A + \\overline{A} = 0$ (it equals $1$).",
        "Treating $\\overline{A \\cdot B}$ as $\\overline{A} \\cdot \\overline{B}$ instead of $\\overline{A} + \\overline{B}$.",
        "Confusing XOR ($\\oplus$) with OR ($+$).",
      ],
    },

    {
      type: "callout",
      variant: "tip",
      title: "Practice",
      text: "Simplify $\\overline{\\overline{A} + B} + A B$. Answer: $A$.",
    },
  ],
};
