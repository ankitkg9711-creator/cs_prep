import { chapters as chapterRecords } from "@/content/chapters";
import { lessons as lessonRecords } from "@/content/lessons";
import { quizzes as quizRecords } from "@/content/quizzes";
import { subjects as subjectRecords } from "@/content/subjects";
import { topics as topicRecords } from "@/content/topics";
import type { Chapter, Lesson, Quiz, Subject, Topic } from "@/content/types";

export type CurriculumItem =
  | { type: "lesson"; id: string; subjectId: string; chapterId: string; topicId?: string; title: string; lesson: Lesson }
  | { type: "topic-quiz"; id: string; subjectId: string; chapterId: string; topicId: string; title: string; quiz: Quiz }
  | { type: "chapter-quiz"; id: string; subjectId: string; chapterId: string; title: string; quiz: Quiz };

export interface CurriculumTopic { topic: Topic; lessons: Lesson[]; quiz: Quiz | null; items: CurriculumItem[] }
export interface CurriculumChapter { chapter: Chapter; topics: CurriculumTopic[]; lessons: Lesson[]; quiz: Quiz | null; items: CurriculumItem[] }
export interface CurriculumSubject { subject: Subject; chapters: CurriculumChapter[]; lessons: Lesson[]; items: CurriculumItem[] }
export interface Curriculum { subjects: CurriculumSubject[]; chapters: CurriculumChapter[]; topics: CurriculumTopic[]; lessons: Lesson[]; quizzes: Quiz[]; items: CurriculumItem[] }
export interface CurriculumBreadcrumb { label: string; href?: string }
interface CurriculumSources { subjects: Subject[]; chapters: Chapter[]; topics: Topic[]; lessons: Lesson[]; quizzes?: Quiz[] }

const isPublished = (item: { visibility?: string }) => (item.visibility ?? "published") === "published";
const byOrder = <T extends { order: number }>(items: T[]): T[] => [...items].sort((a, b) => a.order - b.order);

export function buildCurriculum(sources: CurriculumSources): Curriculum {
  const publishedLessons = sources.lessons.filter(isPublished);
  const publishedQuizzes = (sources.quizzes ?? []).filter((quiz) => isPublished(quiz) && quiz.questions.length > 0);
  const curriculumSubjects = byOrder(sources.subjects).map((subject) => {
    const curriculumChapters = byOrder(sources.chapters.filter((chapter) => chapter.subjectId === subject.id)).map((chapter) => {
      const curriculumTopics = byOrder(sources.topics.filter((topic) => topic.subjectId === subject.id && topic.chapterId === chapter.id)).map((topic) => {
        const lessons = byOrder(publishedLessons.filter((lesson) => lesson.subjectId === subject.id && lesson.chapterId === chapter.id && lesson.topicId === topic.id));
        const quiz = publishedQuizzes.find((candidate) => candidate.subjectId === subject.id && candidate.chapterId === chapter.id && candidate.topicId === topic.id) ?? null;
        const items: CurriculumItem[] = [
          ...lessons.map((lesson): CurriculumItem => ({ type: "lesson", id: lesson.id, subjectId: lesson.subjectId, chapterId: lesson.chapterId, topicId: lesson.topicId, title: lesson.title, lesson })),
          ...(quiz ? [{ type: "topic-quiz" as const, id: quiz.id, subjectId: quiz.subjectId, chapterId: chapter.id, topicId: topic.id, title: quiz.title, quiz }] : []),
        ];
        return { topic, lessons, quiz, items };
      });
      const ungroupedLessons = byOrder(publishedLessons.filter((lesson) => lesson.subjectId === subject.id && lesson.chapterId === chapter.id && !lesson.topicId));
      const lessons = [...ungroupedLessons, ...curriculumTopics.flatMap((topic) => topic.lessons)];
      const quiz = publishedQuizzes.find((candidate) => candidate.subjectId === subject.id && candidate.chapterId === chapter.id && !candidate.topicId) ?? null;
      const items: CurriculumItem[] = [
        ...ungroupedLessons.map((lesson): CurriculumItem => ({ type: "lesson", id: lesson.id, subjectId: lesson.subjectId, chapterId: lesson.chapterId, title: lesson.title, lesson })),
        ...curriculumTopics.flatMap((topic) => topic.items),
        ...(quiz ? [{ type: "chapter-quiz" as const, id: quiz.id, subjectId: quiz.subjectId, chapterId: chapter.id, title: quiz.title, quiz }] : []),
      ];
      return { chapter, topics: curriculumTopics, lessons, quiz, items };
    });
    return { subject, chapters: curriculumChapters, lessons: curriculumChapters.flatMap((chapter) => chapter.lessons), items: curriculumChapters.flatMap((chapter) => chapter.items) };
  });
  return {
    subjects: curriculumSubjects,
    chapters: curriculumSubjects.flatMap((subject) => subject.chapters),
    topics: curriculumSubjects.flatMap((subject) => subject.chapters.flatMap((chapter) => chapter.topics)),
    lessons: curriculumSubjects.flatMap((subject) => subject.lessons),
    quizzes: curriculumSubjects.flatMap((subject) => subject.chapters.flatMap((chapter) => [
      ...chapter.topics.flatMap((topic) => topic.quiz ? [topic.quiz] : []),
      ...(chapter.quiz ? [chapter.quiz] : []),
    ])),
    items: curriculumSubjects.flatMap((subject) => subject.items),
  };
}

export const curriculum = buildCurriculum({ subjects: subjectRecords, chapters: chapterRecords, topics: topicRecords, lessons: lessonRecords, quizzes: quizRecords });
const subjectById = new Map(curriculum.subjects.map((node) => [node.subject.id, node]));
const chapterById = new Map(curriculum.chapters.map((node) => [`${node.chapter.subjectId}/${node.chapter.id}`, node]));
const lessonById = new Map(curriculum.lessons.map((lesson) => [lesson.id, lesson]));
const itemByKey = new Map(curriculum.items.map((item) => [`${item.type}/${item.id}`, item]));

export const getOrderedSubjects = (): Subject[] => curriculum.subjects.map((node) => node.subject);
export const getOrderedChapters = (): Chapter[] => curriculum.chapters.map((node) => node.chapter);
export const getOrderedTopics = (): Topic[] => curriculum.topics.map((node) => node.topic);
export const getOrderedLessons = (): Lesson[] => curriculum.lessons;
export const getOrderedQuizzes = (): Quiz[] => curriculum.quizzes;
export const flattenCurriculum = (subjectId?: string): CurriculumItem[] => subjectId ? subjectById.get(subjectId)?.items ?? [] : curriculum.items;
export const getSubject = (subjectId: string): Subject | undefined => subjectById.get(subjectId)?.subject;
export const getChapter = (subjectId: string, chapterId: string): Chapter | undefined => chapterById.get(`${subjectId}/${chapterId}`)?.chapter;
export const getLesson = (lessonId: string): Lesson | undefined => lessonById.get(lessonId);
export const getSubjectChapters = (subjectId: string): Chapter[] => subjectById.get(subjectId)?.chapters.map((node) => node.chapter) ?? [];
export const getChapterTopics = (subjectId: string, chapterId: string): Topic[] => chapterById.get(`${subjectId}/${chapterId}`)?.topics.map((node) => node.topic) ?? [];
export const getSubjectLessons = (subjectId: string): Lesson[] => subjectById.get(subjectId)?.lessons ?? [];
export const getChapterLessons = (subjectId: string, chapterId: string): Lesson[] => chapterById.get(`${subjectId}/${chapterId}`)?.lessons ?? [];
export const getCurriculumItemsForChapter = (subjectId: string, chapterId: string): CurriculumItem[] => chapterById.get(`${subjectId}/${chapterId}`)?.items ?? [];
export const getChapterQuiz = (subjectId: string, chapterId: string): Quiz | null => chapterById.get(`${subjectId}/${chapterId}`)?.quiz ?? null;
export const getTopicLessons = (subjectId: string, chapterId: string, topicId: string): Lesson[] => chapterById.get(`${subjectId}/${chapterId}`)?.topics.find((node) => node.topic.id === topicId)?.lessons ?? [];
export const getTopicQuiz = (subjectId: string, chapterId: string, topicId: string): Quiz | null => chapterById.get(`${subjectId}/${chapterId}`)?.topics.find((node) => node.topic.id === topicId)?.quiz ?? null;

export function getAdjacentItems(sequence: CurriculumItem[], item: Pick<CurriculumItem, "type" | "id">): { prev: CurriculumItem | null; next: CurriculumItem | null } {
  const index = sequence.findIndex((candidate) => candidate.type === item.type && candidate.id === item.id);
  return index < 0 ? { prev: null, next: null } : { prev: index > 0 ? sequence[index - 1] : null, next: index < sequence.length - 1 ? sequence[index + 1] : null };
}
export function getAdjacentCurriculumItems(item: Pick<CurriculumItem, "type" | "id" | "subjectId">): { prev: CurriculumItem | null; next: CurriculumItem | null } {
  return getAdjacentItems(flattenCurriculum(item.subjectId), item);
}
export function getAdjacentLessons(lessonId: string): { prev: Lesson | null; next: Lesson | null } {
  const item = itemByKey.get(`lesson/${lessonId}`);
  if (!item || item.type !== "lesson") return { prev: null, next: null };
  const adjacent = getAdjacentCurriculumItems(item);
  return { prev: adjacent.prev?.type === "lesson" ? adjacent.prev.lesson : null, next: adjacent.next?.type === "lesson" ? adjacent.next.lesson : null };
}
export const getPreviousCurriculumItem = (item: Pick<CurriculumItem, "type" | "id" | "subjectId">) => getAdjacentCurriculumItems(item).prev;
export const getNextCurriculumItem = (item: Pick<CurriculumItem, "type" | "id" | "subjectId">) => getAdjacentCurriculumItems(item).next;
export const getPreviousLesson = (lessonId: string): Lesson | null => getAdjacentLessons(lessonId).prev;
export const getNextLesson = (lessonId: string): Lesson | null => getAdjacentLessons(lessonId).next;
export const getLessonHref = (lesson: Lesson): string => `/subjects/${lesson.subjectId}/chapters/${lesson.chapterId}/lessons/${lesson.id}/`;
export const getCurriculumItemHref = (item: CurriculumItem): string => item.type === "lesson" ? getLessonHref(item.lesson) : `/subjects/${item.subjectId}/chapters/${item.chapterId}/quizzes/${item.id}/`;
export function getChapterLandingHref(subjectId: string, chapterId: string): string {
  const firstItem = getCurriculumItemsForChapter(subjectId, chapterId)[0];
  return firstItem
    ? getCurriculumItemHref(firstItem)
    : `/subjects/${subjectId}/chapters/${chapterId}/`;
}

export function getBreadcrumb(item: CurriculumItem): CurriculumBreadcrumb[] | null {
  const subject = getSubject(item.subjectId);
  const chapter = getChapter(item.subjectId, item.chapterId);
  if (!subject || !chapter) return null;
  const topic = item.type === "topic-quiz"
    ? chapterById.get(`${item.subjectId}/${item.chapterId}`)?.topics.find((node) => node.topic.id === item.topicId)?.topic
    : undefined;
  return [
    { label: "Subjects", href: "/subjects/" },
    { label: subject.title, href: `/subjects/${subject.id}/` },
    { label: chapter.title, href: `/subjects/${subject.id}/chapters/${chapter.id}/` },
    ...(topic ? [{ label: topic.title }] : []),
    { label: item.title },
  ];
}
export function getLessonBreadcrumb(lessonId: string): CurriculumBreadcrumb[] | null {
  const item = itemByKey.get(`lesson/${lessonId}`);
  return item?.type === "lesson" ? getBreadcrumb(item) : null;
}
