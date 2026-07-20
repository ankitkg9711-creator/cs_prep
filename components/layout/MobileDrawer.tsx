"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, ChevronDown, ChevronRight, ClipboardCheck, FileText, X } from "lucide-react";
import { subjectCategories } from "@/content/subject-categories";
import { getChapterLandingHref, getCurriculumItemHref, getCurriculumItemsForChapter, getSubject, getSubjectChapters } from "@/lib/curriculum";
import { getSubjectStats } from "@/lib/content-stats";
import { cn } from "@/lib/cn";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function MobileDrawer({ open, onClose }: Props) {
  const pathname = usePathname() ?? "/";
  const subjectMatch = pathname.match(/^\/subjects\/([^/]+)/);
  const activeSubject = subjectMatch ? getSubject(subjectMatch[1]) : undefined;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
      <div
        className="absolute inset-0 bg-black/50 animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="absolute inset-y-0 left-0 w-80 max-w-[85%] bg-background border-r border-border shadow-elevated flex flex-col animate-slide-up">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <span className="font-display font-semibold truncate">
            {activeSubject ? activeSubject.title : "Navigation"}
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="p-2 rounded-md hover:bg-surface-2 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeSubject ? (
            <SubjectDrawer subjectId={activeSubject.id} pathname={pathname} onClose={onClose} />
          ) : (
            <DefaultDrawer onClose={onClose} pathname={pathname} />
          )}
        </nav>
      </div>
    </div>
  );
}

function DefaultDrawer({
  onClose,
  pathname,
}: {
  onClose: () => void;
  pathname: string;
}) {
  const [openId, setOpenId] = useState<string | null>(subjectCategories[0]?.id ?? null);
  return (
    <>
      <ul className="space-y-1">
        {[
          { href: "/", label: "Home" },
          { href: "/subjects/", label: "Subjects" },
          { href: "/syllabus/", label: "Syllabus" },
          { href: "/dashboard/", label: "Dashboard" },
          { href: "/revision/", label: "Revision" },
        ].map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              onClick={onClose}
              className="block px-3 py-2 rounded-md hover:bg-surface-2 text-sm"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
      <div>
        <h3 className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
          Categories
        </h3>
        <ul className="space-y-0.5">
          {subjectCategories.map((cat) => {
            const isOpen = openId === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : cat.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm hover:bg-surface-2"
                >
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                  <span className="flex-1 text-left truncate">{cat.name}</span>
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
                            onClick={onClose}
                            title={s.title}
                            className={cn(
                              "flex items-center justify-between gap-2 px-2 py-1 rounded-md text-[13px]",
                              active
                                ? "bg-primary/10 text-primary font-medium"
                                : "hover:bg-surface-2",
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
      </div>
    </>
  );
}

function SubjectDrawer({
  subjectId,
  pathname,
  onClose,
}: {
  subjectId: string;
  pathname: string;
  onClose: () => void;
}) {
  const chapters = getSubjectChapters(subjectId);
  return (
    <>
      <Link
        href="/subjects/"
        onClick={onClose}
        className="flex items-center gap-2 px-2 py-1.5 rounded-md text-xs text-muted-fg hover:text-foreground hover:bg-surface-2"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        All subjects
      </Link>
      <div>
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
              const isActive = pathname.startsWith(chapterBaseHref);
              const items = getCurriculumItemsForChapter(subjectId, c.id);
              return (
                <li key={c.id}>
                  <Link
                    href={chapterHref}
                    title={c.title}
                    onClick={onClose}
                    className={cn(
                      "flex items-start gap-2 px-3 py-1.5 rounded-md text-sm",
                      isActive
                        ? "bg-primary/10 text-primary font-medium"
                        : "hover:bg-surface-2",
                    )}
                  >
                    <span className="text-[10px] mt-1 tabular-nums text-muted">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 truncate">{c.title}</span>
                  </Link>
                  {isActive && items.length > 0 && (
                    <ul className="mt-1 ml-4 border-l border-border pl-2 space-y-0.5">
                      {items.map((item) => {
                        const itemHref = getCurriculumItemHref(item);
                        const isActiveItem = pathname === itemHref;
                        return (
                          <li key={`${item.type}-${item.id}`}>
                            <Link
                              href={itemHref}
                              title={item.title}
                              onClick={onClose}
                              className={cn(
                                "flex items-center gap-2 px-2 py-1 rounded-md text-[13px]",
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
    </>
  );
}
