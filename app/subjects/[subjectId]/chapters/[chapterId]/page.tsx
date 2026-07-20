import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import {
  getChapter,
  getChapterLessons,
  getCurriculumItemHref,
  getCurriculumItemsForChapter,
  getOrderedChapters,
  getSubject,
} from "@/lib/curriculum";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ComingSoon } from "@/components/ui/ComingSoon";

interface Params {
  subjectId: string;
  chapterId: string;
}

export function generateStaticParams(): Params[] {
  return getOrderedChapters().map((c) => ({ subjectId: c.subjectId, chapterId: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { subjectId, chapterId } = await params;
  const c = getChapter(subjectId, chapterId);
  const s = getSubject(subjectId);
  if (!c || !s) return {};
  return { title: `${c.title} · ${s.shortTitle ?? s.title}`, description: c.description };
}

export default async function ChapterPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { subjectId, chapterId } = await params;
  const subject = getSubject(subjectId);
  const chapter = getChapter(subjectId, chapterId);
  if (!subject || !chapter) notFound();

  const lessons = getChapterLessons(subjectId, chapterId);
  const items = getCurriculumItemsForChapter(subjectId, chapterId);

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Subjects", href: "/subjects/" },
          { label: subject.title, href: `/subjects/${subject.id}/` },
          { label: chapter.title },
        ]}
      />
      <header className="mb-8">
        <div className="text-xs uppercase tracking-wider text-primary mb-1 font-medium">
          Chapter
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
          {chapter.title}
        </h1>
        <p className="mt-2 text-muted-fg max-w-2xl">{chapter.description}</p>
      </header>

      {chapter.status === "coming-soon" || lessons.length === 0 ? (
        <ComingSoon
          backHref={`/subjects/${subject.id}/`}
          backLabel={`Back to ${subject.shortTitle ?? subject.title}`}
          description="Lessons for this chapter are being written. Check back soon or explore the ready-to-study chapters."
        />
      ) : (
        <div className="space-y-8">
          <section>
            <h2 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-primary" /> Curriculum
            </h2>
            <ol className="space-y-2">
              {items.map((item) => (
                <li key={`${item.type}-${item.id}`}>
                  <Link
                    href={getCurriculumItemHref(item)}
                    className="group flex items-center gap-3 rounded-xl border border-border bg-surface p-4 hover:border-primary/40 transition-all"
                  >
                    <span className="w-7 h-7 rounded-md bg-surface-2 text-muted-fg text-xs font-semibold flex items-center justify-center shrink-0">
                      {item.type === "lesson" ? "L" : "Q"}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium truncate">{item.title}</span>
                      <span className="block text-xs text-muted-fg line-clamp-1">
                        {item.type === "lesson" ? item.lesson.summary : item.quiz.description}
                      </span>
                    </span>
                    <Badge variant={item.type === "lesson" ? "muted" : "primary"}>
                      {item.type === "lesson" ? `${item.lesson.estimatedMinutes} min` : item.type === "topic-quiz" ? `Topic quiz · ${item.quiz.questions.length} Qs` : `Chapter quiz · ${item.quiz.questions.length} Qs`}
                    </Badge>
                    <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}
    </div>
  );
}
