"use client";

import Link from "next/link";
import { useMemo } from "react";
import { RotateCcw, Trash2 } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { useHydrated } from "@/hooks/useHydrated";
import { resetAllProgress, bestQuizScore } from "@/lib/progress";
import { lessons } from "@/content/lessons";
import { quizzes } from "@/content/quizzes";
import { subjects } from "@/content/subjects";
import { getSubjectStats } from "@/lib/content-stats";
import { Card, CardTitle } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge } from "@/components/ui/Badge";

export default function DashboardPage() {
  const hydrated = useHydrated();
  const { state } = useProgress();

  const completed = Object.keys(state.lessons).length;
  const total = lessons.length;
  const overall = total ? completed / total : 0;

  const perSubject = useMemo(() => {
    return subjects.map((s) => {
      const subjLessons = lessons.filter((l) => l.subjectId === s.id);
      const done = subjLessons.filter((l) => state.lessons[l.id]).length;
      const stats = getSubjectStats(s.id);
      return {
        subject: s,
        done,
        total: stats.publishedLessonCount,
        pct: stats.publishedLessonCount ? done / stats.publishedLessonCount : 0,
      };
    });
  }, [state.lessons]);

  const recentAttempts = useMemo(() => {
    const all = Object.values(state.quizzes).flat();
    return all
      .sort((a, b) => (a.attemptedAt < b.attemptedAt ? 1 : -1))
      .slice(0, 5);
  }, [state.quizzes]);

  const lastLesson = state.lastVisited && lessons.find((l) => l.id === state.lastVisited?.lessonId);

  return (
    <div suppressHydrationWarning>
      <Breadcrumbs items={[{ label: "Dashboard" }]} />
      <div className="flex items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">
            Your dashboard
          </h1>
          <p className="mt-2 text-muted-fg">
            Progress lives on this device only — no accounts, no servers.
          </p>
        </div>
        {hydrated && completed > 0 && (
          <button
            type="button"
            onClick={() => {
              if (confirm("Reset all progress on this device?")) {
                resetAllProgress();
              }
            }}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs text-muted-fg hover:text-danger hover:border-danger/40"
          >
            <Trash2 className="w-3.5 h-3.5" /> Reset progress
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="rounded-2xl border border-border p-6 text-sm text-muted-fg">
          Loading your progress…
        </div>
      ) : (
        <div className="space-y-8">
          <Card>
            <div className="flex items-center justify-between gap-4 mb-3">
              <CardTitle>Overall progress</CardTitle>
              <span className="text-sm text-muted-fg">
                {completed} of {total} lessons
              </span>
            </div>
            <ProgressBar value={overall} />
            {lastLesson && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl bg-surface-2 p-3">
                <div className="min-w-0">
                  <div className="text-xs text-muted mb-0.5">Continue where you left off</div>
                  <div className="font-medium truncate">{lastLesson.title}</div>
                </div>
                <Link
                  href={`/subjects/${lastLesson.subjectId}/chapters/${lastLesson.chapterId}/lessons/${lastLesson.id}/`}
                  className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-fg hover:opacity-90 shrink-0"
                >
                  <RotateCcw className="w-3 h-3" /> Resume
                </Link>
              </div>
            )}
          </Card>

          <section>
            <h2 className="font-display text-lg font-semibold mb-3">By subject</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {perSubject.map((row) => (
                <Card key={row.subject.id}>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <Link
                      href={`/subjects/${row.subject.id}/`}
                      className="font-medium hover:text-primary truncate"
                    >
                      {row.subject.title}
                    </Link>
                    <span className="text-xs text-muted-fg shrink-0">
                      {row.done}/{row.total}
                    </span>
                  </div>
                  <ProgressBar value={row.pct} />
                </Card>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold mb-3">Recent quiz attempts</h2>
            {recentAttempts.length === 0 ? (
              <EmptyState
                title="No quiz attempts yet"
                description="Complete a chapter and take its quiz to see results here."
              />
            ) : (
              <ul className="space-y-2">
                {recentAttempts.map((a, i) => {
                  const q = quizzes.find((q) => q.id === a.quizId);
                  return (
                    <li key={i}>
                      <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-surface p-4">
                        <div className="min-w-0">
                          <div className="font-medium truncate">
                            {q?.title ?? a.quizId}
                          </div>
                          <div className="text-xs text-muted-fg">
                            {new Date(a.attemptedAt).toLocaleString()}
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-display font-semibold">
                            {Math.round(a.score * 100)}%
                          </div>
                          <div className="text-xs text-muted-fg">
                            {a.correctCount}/{a.totalCount}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold mb-3">Best quiz scores</h2>
            {quizzes.length === 0 ? null : (
              <div className="grid sm:grid-cols-2 gap-3">
                {quizzes.map((q) => {
                  const best = bestQuizScore(state, q.id);
                  return (
                    <Card key={q.id} className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-medium truncate">{q.title}</div>
                        <div className="text-xs text-muted-fg">
                          Pass ≥ {q.passPercentage}%
                        </div>
                      </div>
                      {best === null ? (
                        <Badge variant="muted">Not attempted</Badge>
                      ) : (
                        <Badge variant={best * 100 >= q.passPercentage ? "success" : "warning"}>
                          {Math.round(best * 100)}%
                        </Badge>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
