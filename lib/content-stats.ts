import {
  getOrderedChapters,
  getSubjectLessons,
} from "@/lib/curriculum";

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
  const subjectLessons = uniqueById(getSubjectLessons(subjectId));
  const chapterIdsWithLessons = new Set(subjectLessons.map((lesson) => lesson.chapterId));
  const publishedChapterCount = uniqueById(
    getOrderedChapters().filter(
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
