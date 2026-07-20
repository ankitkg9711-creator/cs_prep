import Link from "next/link";
import type { Metadata } from "next";
import {
  getChapterLessons,
  getChapterLandingHref,
  getCurriculumItemsForChapter,
  getOrderedSubjects,
  getSubjectChapters,
} from "@/lib/curriculum";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Full syllabus",
  description:
    "The complete DSSSB TGT Computer Science syllabus, subject by subject and chapter by chapter.",
};

export default function SyllabusPage() {
  return (
    <div>
      <Breadcrumbs items={[{ label: "Syllabus" }]} />
      <header className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
          Full syllabus
        </h1>
        <p className="mt-2 text-muted-fg max-w-2xl">
          Every subject and chapter in one place. Click through to any chapter
          that has content ready.
        </p>
      </header>

      <div className="space-y-8">
        {getOrderedSubjects().map((s) => {
          const chapters = getSubjectChapters(s.id);
          return (
            <section key={s.id}>
              <div className="flex items-center justify-between gap-3 mb-3">
                <h2 className="font-display text-xl font-semibold flex items-center gap-2">
                  <span
                    className={`inline-block w-2 h-6 rounded-full bg-gradient-to-b ${s.color}`}
                  />
                  {s.title}
                </h2>
                <Link
                  href={`/subjects/${s.id}/`}
                  className="text-xs text-primary hover:underline"
                >
                  Open subject →
                </Link>
              </div>
              {chapters.length === 0 ? (
                <div className="rounded-xl border border-dashed border-border p-4 text-sm text-muted-fg">
                  Chapters coming soon.
                </div>
              ) : (
                <ol className="grid sm:grid-cols-2 gap-2">
                  {chapters.map((c, i) => {
                    const lessons = getChapterLessons(s.id, c.id);
                    const items = getCurriculumItemsForChapter(s.id, c.id);
                    const disabled = items.length === 0;
                    const inner = (
                      <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 h-full">
                        <div className="w-7 h-7 shrink-0 rounded-md bg-surface-2 text-xs font-semibold flex items-center justify-center">
                          {i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-medium truncate">{c.title}</span>
                            {disabled && <Badge variant="muted">Soon</Badge>}
                          </div>
                          <div className="text-xs text-muted-fg line-clamp-1 mt-0.5">
                            {c.description}
                          </div>
                          {lessons.length > 0 && (
                            <div className="text-[11px] text-muted mt-1">
                              {lessons.length} lesson{lessons.length === 1 ? "" : "s"}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                    return (
                      <li key={c.id}>
                        {disabled ? (
                          <div className="opacity-70 cursor-not-allowed">{inner}</div>
                        ) : (
                          <Link
                            href={getChapterLandingHref(s.id, c.id)}
                            className="block hover:opacity-95"
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
