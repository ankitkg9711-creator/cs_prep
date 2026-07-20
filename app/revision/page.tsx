"use client";

import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { useHydrated } from "@/hooks/useHydrated";
import type { Lesson } from "@/content/types";
import {
  getLessonHref,
  getOrderedLessons,
  getSubject,
} from "@/lib/curriculum";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";

export default function RevisionPage() {
  const hydrated = useHydrated();
  const { state } = useProgress();

  const orderedLessons = getOrderedLessons();
  const bookmarked = orderedLessons.filter((l) => state.bookmarks.includes(l.id));
  const completed = orderedLessons.filter((l) => state.lessons[l.id]);

  return (
    <div suppressHydrationWarning>
      <Breadcrumbs items={[{ label: "Revision" }]} />
      <header className="mb-8">
        <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
          Revision
        </h1>
        <p className="mt-2 text-muted-fg max-w-2xl">
          Bookmarked lessons and completed lessons in one place, ready for a
          quick pre-exam pass.
        </p>
      </header>

      {!hydrated ? (
        <div className="rounded-2xl border border-border p-6 text-sm text-muted-fg">
          Loading…
        </div>
      ) : (
        <div className="space-y-10">
          <section>
            <h2 className="font-display text-lg font-semibold mb-3 flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-accent" /> Bookmarked lessons
            </h2>
            {bookmarked.length === 0 ? (
              <EmptyState
                title="Nothing bookmarked yet"
                description="Bookmark any lesson from its page to build a personal revision list."
                action={
                  <Link
                    href="/subjects/"
                    className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm text-primary-fg font-medium hover:opacity-90"
                  >
                    Browse lessons
                  </Link>
                }
              />
            ) : (
              <LessonList list={bookmarked} />
            )}
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold mb-3">
              Completed lessons
            </h2>
            {completed.length === 0 ? (
              <EmptyState
                title="No completed lessons yet"
                description="Marking a lesson complete will surface it here for revision."
              />
            ) : (
              <LessonList list={completed} />
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function LessonList({ list }: { list: Lesson[] }) {
  return (
    <ul className="space-y-2">
      {list.map((l) => {
        const subject = getSubject(l.subjectId);
        return (
          <li key={l.id}>
            <Link
              href={getLessonHref(l)}
              className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4 hover:border-primary/40"
            >
              <div className="min-w-0">
                <div className="font-medium truncate">{l.title}</div>
                <div className="text-xs text-muted-fg truncate">
                  {subject?.shortTitle ?? subject?.title} · {l.estimatedMinutes} min
                </div>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
