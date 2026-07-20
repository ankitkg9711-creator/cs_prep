import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ClipboardList, Clock } from "lucide-react";
import {
  getAdjacentCurriculumItems,
  getChapter,
  getLesson,
  getLessonBreadcrumb,
  getCurriculumItemHref,
  getOrderedLessons,
  getSubject,
} from "@/lib/curriculum";
import { LessonRenderer } from "@/components/lesson/LessonRenderer";
import { LessonRightRail } from "@/components/lesson/LessonRightRail";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";
import { getQuiz } from "@/content/quizzes";

interface Params {
  subjectId: string;
  chapterId: string;
  lessonId: string;
}

export function generateStaticParams(): Params[] {
  return getOrderedLessons().map((l) => ({
    subjectId: l.subjectId,
    chapterId: l.chapterId,
    lessonId: l.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { lessonId } = await params;
  const l = getLesson(lessonId);
  if (!l) return {};
  return { title: l.title, description: l.summary };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { subjectId, chapterId, lessonId } = await params;
  const lesson = getLesson(lessonId);
  const subject = getSubject(subjectId);
  const chapter = getChapter(subjectId, chapterId);
  if (
    !lesson ||
    !subject ||
    !chapter ||
    lesson.subjectId !== subjectId ||
    lesson.chapterId !== chapterId
  ) notFound();

  const currentItem = {
    type: "lesson" as const,
    id: lesson.id,
    subjectId: lesson.subjectId,
  };
  const { prev, next } = getAdjacentCurriculumItems(currentItem);
  const breadcrumb = getLessonBreadcrumb(lesson.id);
  if (!breadcrumb) notFound();
  const lessonQuiz = lesson.quizId ? getQuiz(lesson.quizId) : undefined;

  return (
    <div className="min-w-0">
      <Breadcrumbs items={breadcrumb} />

      <div className="lesson-shell grid gap-8 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="min-w-0">
          <header className="mb-8">
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge variant="primary">{lesson.difficulty}</Badge>
              <Badge variant="muted">
                <Clock className="w-3 h-3" /> {lesson.estimatedMinutes} min
              </Badge>
              {lesson.tags.slice(0, 4).map((t) => (
                <Badge key={t} variant="default">#{t}</Badge>
              ))}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
              {lesson.title}
            </h1>
            <p className="mt-2 text-muted-fg max-w-[72ch]">{lesson.summary}</p>
          </header>

          <LessonRenderer lesson={lesson} />

          {lessonQuiz && (
            <div className="mt-10 rounded-2xl border border-border bg-gradient-to-br from-primary/10 to-accent/10 p-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <div>
                  <div className="text-xs uppercase tracking-wider text-primary font-medium">
                    Test yourself
                  </div>
                  <div className="font-display font-semibold mt-0.5">
                    Take the chapter quiz
                  </div>
                </div>
                <Link
                  href={`/subjects/${subject.id}/chapters/${chapter.id}/quizzes/${lessonQuiz.id}/`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-fg hover:opacity-90"
                >
                  <ClipboardList className="w-4 h-4" /> Start quiz
                </Link>
              </div>
            </div>
          )}

          <nav aria-label="Lesson navigation" className="mt-10 grid sm:grid-cols-2 gap-3">
            {prev ? (
              <Link
                href={getCurriculumItemHref(prev)}
                className="rounded-xl border border-border bg-surface p-4 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                  <ArrowLeft className="w-3 h-3" /> {prev.type === "chapter-quiz" ? "Previous chapter quiz" : prev.type === "topic-quiz" ? "Previous topic quiz" : "Previous lesson"}
                </div>
                <div className="font-medium">{prev.title}</div>
              </Link>
            ) : (
              <div />
            )}
            {next && (
              <Link
                href={getCurriculumItemHref(next)}
                className="rounded-xl border border-border bg-surface p-4 hover:border-primary/40 transition-colors sm:text-right"
              >
                <div className="flex items-center gap-1.5 text-xs text-muted mb-1 sm:justify-end">
                  {next.type === "chapter-quiz" ? "Chapter quiz" : next.type === "topic-quiz" ? "Topic quiz" : next.chapterId !== lesson.chapterId ? "Next chapter" : next.topicId !== lesson.topicId ? "Next topic" : "Next lesson"} <ArrowRight className="w-3 h-3" />
                </div>
                <div className="font-medium">{next.title}</div>
              </Link>
            )}
          </nav>
        </div>

        <LessonRightRail lesson={lesson} prev={prev ?? undefined} next={next ?? undefined} />
      </div>
    </div>
  );
}
