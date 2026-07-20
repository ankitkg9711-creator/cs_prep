"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ListTree } from "lucide-react";
import type { Lesson } from "@/content/types";
import type { CurriculumItem } from "@/lib/curriculum";
import { getCurriculumItemHref } from "@/lib/curriculum";
import { useLessonHeadings } from "./LessonRenderer";

export function LessonRightRail({
  lesson,
  prev,
  next,
}: {
  lesson: Lesson;
  prev?: CurriculumItem;
  next?: CurriculumItem;
}) {
  const headings = useLessonHeadings(lesson);

  return (
    <aside
      aria-label="On this page"
      className="hidden xl:block sticky top-20 self-start max-h-[calc(100dvh-6rem)] overflow-y-auto text-sm"
    >
      <div className="rounded-xl border border-border bg-surface/50 p-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted mb-3">
          <ListTree className="w-3.5 h-3.5" /> On this page
        </div>
        {headings.length === 0 ? (
          <p className="text-xs text-muted-fg">No sections.</p>
        ) : (
          <ul className="space-y-1">
            {headings.map((h) => (
              <li key={h.id} className={h.level === 3 ? "pl-3" : ""}>
                <a
                  href={`#${h.id}`}
                  className="block py-0.5 text-muted-fg hover:text-foreground transition-colors truncate"
                >
                  {h.text}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      {(prev || next) && (
        <div className="mt-4 rounded-xl border border-border bg-surface/50 p-4 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-1">
            Continue
          </div>
          {prev && (
            <Link
              href={getCurriculumItemHref(prev)}
              className="flex items-center gap-2 text-xs text-muted-fg hover:text-foreground"
            >
              <ArrowLeft className="w-3 h-3 shrink-0" />
              <span className="truncate">{prev.title}</span>
            </Link>
          )}
          {next && (
            <Link
              href={getCurriculumItemHref(next)}
              className="flex items-center gap-2 text-xs text-muted-fg hover:text-foreground"
            >
              <span className="truncate">{next.title}</span>
              <ArrowRight className="w-3 h-3 shrink-0 ml-auto" />
            </Link>
          )}
        </div>
      )}
    </aside>
  );
}
