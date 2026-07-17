import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { quizzes, getQuiz } from "@/content/quizzes";
import { getChapter } from "@/content/chapters";
import { getSubject } from "@/content/subjects";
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
  if (!quiz || !subject || !chapter) notFound();

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Subjects", href: "/subjects/" },
          { label: subject.title, href: `/subjects/${subject.id}/` },
          {
            label: chapter.title,
            href: `/subjects/${subject.id}/chapters/${chapter.id}/`,
          },
          { label: quiz.title },
        ]}
      />
      <QuizRenderer quiz={quiz} />
    </div>
  );
}
