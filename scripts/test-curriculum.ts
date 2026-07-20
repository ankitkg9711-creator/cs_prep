import assert from "node:assert/strict";
import { buildCurriculum, getAdjacentItems, getChapterLandingHref, getCurriculumItemHref } from "../lib/curriculum";
import type { Chapter, Lesson, Quiz, Subject, Topic } from "../content/types";

const subjects: Subject[] = [{ id: "s", title: "Subject", description: "", icon: "", color: "", order: 1, status: "Active", categoryId: "c" }];
const chapters: Chapter[] = [
  { id: "c2", subjectId: "s", title: "Chapter 2", description: "", order: 2, status: "available" },
  { id: "c1", subjectId: "s", title: "Chapter 1", description: "", order: 1, status: "available" },
];
const topics: Topic[] = [
  { id: "t2", subjectId: "s", chapterId: "c1", title: "Topic 2", order: 2, status: "available" },
  { id: "t1", subjectId: "s", chapterId: "c1", title: "Topic 1", order: 1, status: "available" },
];
const lesson = (id: string, chapterId: string, topicId: string | undefined, order: number, visibility?: "published" | "draft" | "hidden"): Lesson => ({
  id, subjectId: "s", chapterId, topicId, title: id, summary: id, difficulty: "beginner", estimatedMinutes: 1,
  order, tags: [], learningObjectives: [id], blocks: [{ type: "paragraph", text: id }], visibility,
});
const lessons = [lesson("l2", "c1", "t1", 2), lesson("l3", "c1", "t2", 3), lesson("hidden", "c1", "t1", 1, "hidden"), lesson("l1", "c1", "t1", 1), lesson("l4", "c2", undefined, 1)];
const quiz = (id: string, chapterId: string, visibility: "published" | "draft", populated: boolean, topicId?: string): Quiz => ({
  id, subjectId: "s", chapterId, topicId, title: id, description: id, passPercentage: 70, visibility,
  questions: populated ? [{ id: "q1", prompt: "?", choices: ["a", "b"], correctIndex: 0, explanation: "a" }] : [],
});
const graph = buildCurriculum({ subjects, chapters, topics, lessons, quizzes: [quiz("t1-quiz", "c1", "published", true, "t1"), quiz("c1-quiz", "c1", "published", true), quiz("draft", "c2", "draft", false)] });

assert.deepEqual(graph.chapters.map((node) => node.chapter.id), ["c1", "c2"]);
assert.deepEqual(graph.chapters[0].lessons.map((item) => item.id), ["l1", "l2", "l3"]);
assert.deepEqual(graph.chapters[0].items.map((item) => `${item.type}:${item.id}`), ["lesson:l1", "lesson:l2", "topic-quiz:t1-quiz", "lesson:l3", "chapter-quiz:c1-quiz"]);
assert.deepEqual(graph.items.map((item) => item.id), ["l1", "l2", "t1-quiz", "l3", "c1-quiz", "l4"]);
assert.equal(graph.items.some((item) => item.id === "hidden" || item.id === "draft"), false);

const topicQuizItem = graph.items[2];
const quizItem = graph.items[4];
assert.equal(getAdjacentItems(graph.items, topicQuizItem).prev?.id, "l2");
assert.equal(getAdjacentItems(graph.items, topicQuizItem).next?.id, "l3");
assert.equal(getAdjacentItems(graph.items, quizItem).prev?.id, "l3");
assert.equal(getAdjacentItems(graph.items, quizItem).next?.id, "l4");
assert.equal(getAdjacentItems(graph.items, graph.items[1]).next?.id, "t1-quiz");
assert.equal(getAdjacentItems(graph.items, graph.items[3]).next?.id, "c1-quiz");
assert.equal(getAdjacentItems(graph.items, graph.items[5]).prev?.id, "c1-quiz");
assert.equal(graph.chapters[1].items.some((item) => item.type === "chapter-quiz"), false);
assert.equal(getCurriculumItemHref(graph.items[0]), "/subjects/s/chapters/c1/lessons/l1/");
assert.equal(getCurriculumItemHref(quizItem), "/subjects/s/chapters/c1/quizzes/c1-quiz/");
assert.equal(getCurriculumItemHref(topicQuizItem), "/subjects/s/chapters/c1/quizzes/t1-quiz/");
assert.equal(
  getChapterLandingHref("digital-electronics", "digital-electronics-foundations"),
  "/subjects/digital-electronics/chapters/digital-electronics-foundations/lessons/digital-electronics-foundations-analog-and-digital-systems/",
);

console.log("curriculum ordering tests OK");
