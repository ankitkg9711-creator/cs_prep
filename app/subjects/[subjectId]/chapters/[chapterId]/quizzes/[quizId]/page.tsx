import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { quizzes, getQuiz } from "@/content/quizzes";
import { getAdjacentCurriculumItems, getBreadcrumb, getChapter, getCurriculumItemHref, getSubject } from "@/lib/curriculum";
import type { CurriculumItem } from "@/lib/curriculum";
import { QuizRenderer } from "@/components/quiz/QuizRenderer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

interface Params {
  subjectId: string;
  chapterId: string;
  quizId: string;
}

export function generateStaticParams(): Params[] {
  return quizzes
    .filter((q): q is typeof q & { chapterId: string } => !!q.chapterId)
    .map((q) => ({
      subjectId: q.subjectId,
      chapterId: q.chapterId,
      quizId: q.id,
    }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { quizId } = await params;
  const q = getQuiz(quizId);
  if (!q) return {};
  return { title: q.title, description: q.description };
}

export default async function QuizPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { subjectId, chapterId, quizId } = await params;
  const quiz = getQuiz(quizId);
  const subject = getSubject(subjectId);
  const chapter = getChapter(subjectId, chapterId);
  if (!quiz || !subject || !chapter || quiz.subjectId !== subjectId || quiz.chapterId !== chapterId) notFound();
  const currentItem: CurriculumItem = quiz.topicId
    ? { type: "topic-quiz", id: quiz.id, subjectId: quiz.subjectId, chapterId, topicId: quiz.topicId, title: quiz.title, quiz }
    : { type: "chapter-quiz", id: quiz.id, subjectId: quiz.subjectId, chapterId, title: quiz.title, quiz };
  const { prev, next } = getAdjacentCurriculumItems(currentItem);
  const breadcrumb = getBreadcrumb(currentItem);
  if (!breadcrumb) notFound();

  return (
    <div>
      <Breadcrumbs items={breadcrumb} />
      <QuizRenderer quiz={quiz} />
      <nav aria-label="Curriculum navigation" className="mt-10 grid sm:grid-cols-2 gap-3">
        {prev ? <Link href={getCurriculumItemHref(prev)} className="rounded-xl border border-border bg-surface p-4 hover:border-primary/40 transition-colors">
          <div className="flex items-center gap-1.5 text-xs text-muted mb-1"><ArrowLeft className="w-3 h-3" /> {prev.type === "chapter-quiz" ? "Previous chapter quiz" : prev.type === "topic-quiz" ? "Previous topic quiz" : "Previous lesson"}</div>
          <div className="font-medium">{prev.title}</div>
        </Link> : <div />}
        {next && <Link href={getCurriculumItemHref(next)} className="rounded-xl border border-border bg-surface p-4 hover:border-primary/40 transition-colors sm:text-right">
          <div className="flex items-center gap-1.5 text-xs text-muted mb-1 sm:justify-end">{next.type === "chapter-quiz" ? "Chapter quiz" : next.type === "topic-quiz" ? "Topic quiz" : next.chapterId !== chapterId ? "Next chapter" : currentItem.type === "topic-quiz" && next.topicId !== currentItem.topicId ? "Next topic" : "Next lesson"} <ArrowRight className="w-3 h-3" /></div>
          <div className="font-medium">{next.title}</div>
        </Link>}
      </nav>
    </div>
  );
}
