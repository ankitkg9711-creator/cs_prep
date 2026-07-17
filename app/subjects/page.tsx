import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, Layers } from "lucide-react";
import { subjectCategories } from "@/content/subject-categories";
import { getCategoryStats, getSubjectStats } from "@/lib/content-stats";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const metadata: Metadata = {
  title: "Subjects",
  description:
    "The complete DSSSB TGT Computer Science subject catalogue — 41 subjects across 7 categories.",
};

export default function SubjectsPage() {
  const totalSubjects = subjectCategories.reduce((n, c) => n + c.subjects.length, 0);

  return (
    <div>
      <Breadcrumbs items={[{ label: "Subjects" }]} />
      <header className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
          Subject catalogue
        </h1>
        <p className="mt-2 text-muted-fg max-w-2xl">
          {totalSubjects} subjects grouped into {subjectCategories.length} focused
          categories that cover the full DSSSB TGT Computer Science syllabus.
        </p>
      </header>

      <div className="space-y-10">
        {subjectCategories.map((cat) => {
          const categoryStats = getCategoryStats(cat.subjects.map((s) => s.id));
          return (
          <section key={cat.id} aria-labelledby={`cat-${cat.id}`}>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2
                  id={`cat-${cat.id}`}
                  className="font-display text-xl md:text-2xl font-semibold tracking-tight"
                >
                  {cat.name}
                </h2>
                <p className="mt-1 text-sm text-muted-fg max-w-3xl">
                  {cat.description}
                </p>
              </div>
              <span className="text-xs text-muted">
                {cat.subjects.length} subject{cat.subjects.length === 1 ? "" : "s"} · {categoryStats.publishedLessonCount} lesson{categoryStats.publishedLessonCount === 1 ? "" : "s"}
              </span>
            </div>

            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {cat.subjects.map((s) => {
                const lessonCount = getSubjectStats(s.id).publishedLessonCount;
                return (
                  <li key={s.id}>
                    <Link
                      href={`/subjects/${s.id}/`}
                      aria-label={`${s.title}, ${lessonCount} published lesson${lessonCount === 1 ? "" : "s"}`}
                      className="group h-full flex flex-col rounded-xl border border-border bg-surface p-4 hover:border-primary/40 hover:shadow-soft transition-all"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          className={`w-9 h-9 rounded-lg bg-gradient-to-br ${s.color} text-white flex items-center justify-center shadow-soft shrink-0`}
                          aria-hidden
                        >
                          <BookOpen className="w-4 h-4" />
                        </div>
                        <span
                          className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-2 text-muted-fg px-2.5 py-1 text-[11px] font-medium"
                          aria-label={`${lessonCount} lesson${lessonCount === 1 ? "" : "s"}`}
                        >
                          <Layers className="w-3 h-3" aria-hidden />
                          {lessonCount} lesson{lessonCount === 1 ? "" : "s"}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-[15px] font-semibold tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-muted-fg">
                        {s.description}
                      </p>
                      <span className="mt-auto pt-3 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        Open →
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
        })}
      </div>
    </div>
  );
}
