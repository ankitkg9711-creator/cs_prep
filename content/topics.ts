import type { Topic } from "./types";

export const topics: Topic[] = [
  {
    id: "positional-systems",
    chapterId: "number-systems",
    subjectId: "computer-fundamentals",
    title: "Positional Number Systems",
    order: 1,
    status: "available",
  },
  {
    id: "conversions",
    chapterId: "number-systems",
    subjectId: "computer-fundamentals",
    title: "Base Conversions",
    order: 2,
    status: "available",
  },
  {
    id: "boolean-basics",
    chapterId: "boolean-algebra",
    subjectId: "digital-electronics",
    title: "Boolean Basics",
    order: 1,
    status: "available",
  },
];

export function getTopicsByChapter(subjectId: string, chapterId: string): Topic[] {
  return topics
    .filter((t) => t.subjectId === subjectId && t.chapterId === chapterId)
    .sort((a, b) => a.order - b.order);
}
