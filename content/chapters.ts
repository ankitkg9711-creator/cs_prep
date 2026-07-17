import type { Chapter } from "./types";

export const chapters: Chapter[] = [
  // -------- computer-fundamentals --------
  {
    id: "number-systems",
    subjectId: "computer-fundamentals",
    title: "Number Systems",
    description:
      "Binary, octal, decimal, and hexadecimal representations, conversions, and arithmetic.",
    order: 1,
    status: "available",
    estimatedMinutes: 45,
  },
  {
    id: "computer-generations",
    subjectId: "computer-fundamentals",
    title: "Computer Generations & Classification",
    description: "Historical evolution and classification of computers commonly asked in DSSSB.",
    order: 2,
    status: "coming-soon",
  },
  // -------- digital-electronics (Active) --------
  {
    id: "boolean-algebra",
    subjectId: "digital-electronics",
    title: "Boolean Algebra & Logic Gates",
    description:
      "Boolean laws, truth tables, universal gates, De Morgan's laws, and expression simplification.",
    order: 1,
    status: "available",
    estimatedMinutes: 55,
  },
  {
    id: "combinational-circuits",
    subjectId: "digital-electronics",
    title: "Combinational Circuits",
    description: "Half/full adders, multiplexers, decoders, and encoders.",
    order: 2,
    status: "coming-soon",
  },
];

export function getChaptersBySubject(subjectId: string): Chapter[] {
  return chapters
    .filter((c) => c.subjectId === subjectId)
    .sort((a, b) => a.order - b.order);
}

export function getChapter(subjectId: string, chapterId: string): Chapter | undefined {
  return chapters.find((c) => c.subjectId === subjectId && c.id === chapterId);
}
