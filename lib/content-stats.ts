import { chapters } from "@/content/chapters";
import { lessons } from "@/content/lessons";

export interface SubjectStats {
  publishedLessonCount: number;
  publishedChapterCount: number;
  totalEstimatedMinutes: number;
}

const uniqueById = <T extends { id: string }>(items: T[]): T[] => {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
};

export function getSubjectStats(subjectId: string): SubjectStats {
  const subjectLessons = uniqueById(lessons.filter((lesson) => lesson.subjectId === subjectId));
  const chapterIdsWithLessons = new Set(subjectLessons.map((lesson) => lesson.chapterId));
  const publishedChapterCount = uniqueById(
    chapters.filter(
      (chapter) =>
        chapter.subjectId === subjectId &&
        chapter.status === "available" &&
        chapterIdsWithLessons.has(chapter.id),
    ),
  ).length;

  return {
    publishedLessonCount: subjectLessons.length,
    publishedChapterCount,
    totalEstimatedMinutes: subjectLessons.reduce(
      (total, lesson) => total + lesson.estimatedMinutes,
      0,
    ),
  };
}

export function getCategoryStats(subjectIds: string[]): SubjectStats {
  return subjectIds.reduce(
    (total, subjectId) => {
      const stats = getSubjectStats(subjectId);
      return {
        publishedLessonCount: total.publishedLessonCount + stats.publishedLessonCount,
        publishedChapterCount: total.publishedChapterCount + stats.publishedChapterCount,
        totalEstimatedMinutes: total.totalEstimatedMinutes + stats.totalEstimatedMinutes,
      };
    },
    { publishedLessonCount: 0, publishedChapterCount: 0, totalEstimatedMinutes: 0 },
  );
}
