import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Clock } from "lucide-react";
import { subjects, getSubject } from "@/content/subjects";
import { getChaptersBySubject } from "@/content/chapters";
import { getSubjectStats } from "@/lib/content-stats";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ComingSoon } from "@/components/ui/ComingSoon";

interface Params {
  subjectId: string;
}

export function generateStaticParams(): Params[] {
  return subjects.map((s) => ({ subjectId: s.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { subjectId } = await params;
  const s = getSubject(subjectId);
  if (!s) return {};
  return {
    title: s.title,
    description: s.description,
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { subjectId } = await params;
  const subject = getSubject(subjectId);
  if (!subject) notFound();
  const chapters = getChaptersBySubject(subjectId);
  const lessonCount = getSubjectStats(subjectId).publishedLessonCount;

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: "Subjects", href: "/subjects/" },
          { label: subject.title },
        ]}
      />
      <header
        className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${subject.color} p-8 md:p-10 text-white shadow-elevated mb-8`}
      >
        <div className="max-w-2xl relative">
          <div className="text-xs uppercase tracking-wider opacity-80 mb-2">
            Subject
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
            {subject.title}
          </h1>
          <p className="mt-3 text-white/90">{subject.description}</p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs">
            <span className="rounded-full bg-white/15 px-2.5 py-1">
              {chapters.length} chapters
            </span>
            <span className="rounded-full bg-white/15 px-2.5 py-1">
              {lessonCount} lessons
            </span>
          </div>
        </div>
      </header>

      {lessonCount === 0 || chapters.length === 0 ? (
        <ComingSoon
          description="Chapters for this subject are being prepared. Meanwhile, explore the available subjects."
        />
      ) : (
        <div>
          <h2 className="font-display text-xl font-semibold mb-4">Chapters</h2>
          <ol className="space-y-3">
            {chapters.map((c, i) => (
              <li key={c.id}>
                <Link
                  href={`/subjects/${subject.id}/chapters/${c.id}/`}
                  className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-5 hover:border-primary/40 hover:shadow-soft transition-all"
                >
                  <div className="w-10 h-10 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-display font-semibold">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-semibold tracking-tight">
                        {c.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm text-muted-fg line-clamp-2">
                      {c.description}
                    </p>
                    {c.estimatedMinutes && (
                      <div className="mt-2 inline-flex items-center gap-1 text-xs text-muted">
                        <Clock className="w-3 h-3" />
                        ~{c.estimatedMinutes} min
                      </div>
                    )}
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-primary shrink-0 mt-2" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
