"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { subjectCategories } from "@/content/subject-categories";
import { getChapterLandingHref, getCurriculumItemHref, getCurriculumItemsForChapter, getSubject, getSubjectChapters } from "@/lib/curriculum";
import { getSubjectStats } from "@/lib/content-stats";
import { cn } from "@/lib/cn";
import {
  ArrowLeft,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FileText,
  Home,
  LayoutDashboard,
  ListChecks,
  Repeat,
  ClipboardCheck,
} from "lucide-react";

const primaryLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/subjects/", label: "Subjects", icon: BookOpen },
  { href: "/syllabus/", label: "Syllabus", icon: ListChecks },
  { href: "/dashboard/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/revision/", label: "Revision", icon: Repeat },
];

export function Sidebar() {
  const pathname = usePathname() ?? "/";
  const subjectMatch = pathname.match(/^\/subjects\/([^/]+)/);
  const activeSubjectId = subjectMatch?.[1];
  const activeSubject = activeSubjectId ? getSubject(activeSubjectId) : undefined;

  return (
    <aside className="sidebar-scrollbar hidden lg:block w-64 shrink-0 border-r border-border bg-surface/40 sticky top-14 self-start h-[calc(100dvh-3.5rem)] overflow-y-auto overflow-x-hidden">
      <nav aria-label="Sidebar" className="p-4 pb-6">
        {activeSubject ? (
          <SubjectSidebar subjectId={activeSubject.id} pathname={pathname} />
        ) : (
          <DefaultSidebar pathname={pathname} />
        )}
      </nav>
    </aside>
  );
}

function DefaultSidebar({ pathname }: { pathname: string }) {
  return (
    <div className="space-y-6">
      <ul className="space-y-0.5">
        {primaryLinks.map((l) => {
          const Icon = l.icon;
          const active =
            pathname === l.href ||
            (l.href !== "/" && pathname.startsWith(l.href));
          return (
            <li key={l.href}>
              <Link
                href={l.href}
                className={cn(
                  "flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors",
                  active
                    ? "bg-primary/10 text-primary font-medium"
                    : "text-foreground/80 hover:bg-surface-2",
                )}
              >
                <Icon className="w-4 h-4" />
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div>
        <h3 className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
          Categories
        </h3>
        <CategoryAccordion pathname={pathname} />
        <Link
          href="/subjects/"
          className="block mt-3 px-3 py-1.5 text-xs text-primary hover:underline"
        >
          View all subjects
        </Link>
      </div>
    </div>
  );
}

function CategoryAccordion({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState<string | null>(subjectCategories[0]?.id ?? null);
  return (
    <ul className="space-y-0.5">
      {subjectCategories.map((cat) => {
        const isOpen = open === cat.id;
        return (
          <li key={cat.id}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : cat.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm text-foreground/85 hover:bg-surface-2"
            >
              {isOpen ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              <span className="flex-1 text-left truncate">{cat.name}</span>
              <span className="text-[10px] text-muted">{cat.subjects.length}</span>
            </button>
            {isOpen && (
              <ul className="mt-0.5 ml-4 border-l border-border pl-2 space-y-0.5">
                {cat.subjects.map((s) => {
                  const href = `/subjects/${s.id}/`;
                  const active = pathname.startsWith(href);
                  const stats = getSubjectStats(s.id);
                  return (
                    <li key={s.id}>
                      <Link
                        href={href}
                        title={s.title}
                        className={cn(
                          "flex items-center justify-between gap-2 px-2 py-1 rounded-md text-[13px] transition-colors",
                          active
                            ? "bg-primary/10 text-primary font-medium border-l-2 border-primary"
                            : "text-foreground/75 hover:bg-surface-2",
                        )}
                      >
                        <span className="min-w-0 truncate">{s.title}</span>
                        <span className="shrink-0 tabular-nums text-xs text-muted-fg">
                          {stats.publishedLessonCount}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}

function SubjectSidebar({
  subjectId,
  pathname,
}: {
  subjectId: string;
  pathname: string;
}) {
  const subject = getSubject(subjectId)!;
  const chapters = getSubjectChapters(subjectId);

  return (
    <div className="space-y-4">
      <Link
        href="/subjects/"
        className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-muted-fg hover:text-foreground hover:bg-surface-2 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        All subjects
      </Link>

      <div className="px-2">
        <div className="text-[10px] uppercase tracking-wider text-muted font-semibold mb-1">
          Subject
        </div>
        <h2 className="font-display font-semibold text-sm leading-tight">
          {subject.title}
        </h2>
        <div className="mt-1.5 text-xs text-muted-fg">
          {getSubjectStats(subject.id).publishedLessonCount} published lessons
        </div>
      </div>

      <div className="border-t border-border pt-3">
        <h3 className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
          Chapters
        </h3>
        {chapters.length === 0 ? (
          <p className="px-3 text-xs text-muted-fg">No chapters yet.</p>
        ) : (
          <ul className="space-y-1">
            {chapters.map((c, idx) => {
              const chapterBaseHref = `/subjects/${subjectId}/chapters/${c.id}/`;
              const chapterHref = getChapterLandingHref(subjectId, c.id);
              const isActiveChapter = pathname.startsWith(chapterBaseHref);
              const items = getCurriculumItemsForChapter(subjectId, c.id);
              return (
                <li key={c.id}>
                  <Link
                    href={chapterHref}
                    title={c.title}
                    className={cn(
                      "flex items-start gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
                      isActiveChapter
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-foreground/80 hover:bg-surface-2",
                    )}
                  >
                    <span className="text-[10px] mt-1 tabular-nums text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 truncate">{c.title}</span>
                  </Link>
                  {isActiveChapter && items.length > 0 && (
                    <ul className="mt-1 ml-4 border-l border-border pl-2 space-y-0.5">
                      {items.map((item) => {
                        const itemHref = getCurriculumItemHref(item);
                        const isActiveItem = pathname === itemHref;
                        return (
                          <li key={`${item.type}-${item.id}`}>
                            <Link
                              href={itemHref}
                              title={item.title}
                              className={cn(
                                "flex items-center gap-2 px-2 py-1 rounded-md text-[13px] transition-colors",
                                isActiveItem
                                  ? "text-primary font-medium bg-primary/5"
                                  : "text-muted-fg hover:text-foreground hover:bg-surface-2",
                              )}
                            >
                              {item.type === "lesson" ? <FileText className="w-3 h-3 shrink-0" /> : <ClipboardCheck className="w-3 h-3 shrink-0" />}
                              <span className="truncate">{item.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
