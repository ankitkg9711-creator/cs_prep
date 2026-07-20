import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Compass,
  ListChecks,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { quizzes } from "@/content/quizzes";
import { getOrderedLessons, getOrderedSubjects } from "@/lib/curriculum";
import { Card, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function HomePage() {
  const subjects = getOrderedSubjects();
  const availableSubjects = subjects.filter(
    (s) => s.status !== "Planned",
  );
  const totalLessons = getOrderedLessons().length;
  const totalQuizzes = quizzes.length;

  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-surface to-accent/10 p-8 md:p-14 shadow-soft">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
        <div className="relative max-w-3xl">
          <Badge variant="primary">
            <Sparkles className="w-3 h-3" /> CS Prep · Structured exam preparation
          </Badge>
          <h1 className="mt-4 font-display text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1]">
            The clearest way to prepare for{" "}
            <span className="text-primary">DSSSB TGT Computer Science</span>.
          </h1>
          <p className="mt-4 text-base md:text-lg text-muted-fg max-w-2xl">
            Focused lessons, chapter-wise quizzes, revision sheets, and
            client-side progress tracking. Built as a static site — fast,
            private, works offline once loaded.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/subjects/"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-fg hover:opacity-90"
            >
              Browse subjects <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/dashboard/"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-medium hover:bg-surface-2"
            >
              Open dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        {[
          { label: "Subjects", value: subjects.length },
          { label: "Available now", value: availableSubjects.length },
          { label: "Lessons", value: totalLessons },
          { label: "Quizzes", value: totalQuizzes },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <div className="font-display text-3xl font-semibold text-primary">
              {s.value}
            </div>
            <div className="text-xs uppercase tracking-wider text-muted mt-1">
              {s.label}
            </div>
          </Card>
        ))}
      </section>

      {/* Features */}
      <section>
        <SectionHeader
          eyebrow="Why this platform"
          title="Built for serious exam preparation"
          description="Every feature is designed for offline-friendly, distraction-free study."
        />
        <div className="grid md:grid-cols-3 gap-4">
          {[
            {
              icon: Compass,
              title: "Structured syllabus",
              text: "Every topic mapped to a chapter under a subject. Nothing is buried.",
            },
            {
              icon: ListChecks,
              title: "Chapter-wise quizzes",
              text: "Immediate feedback with explanations for every option.",
            },
            {
              icon: BookOpen,
              title: "Focused revision",
              text: "Bookmarks and completions live in your browser — no accounts required.",
            },
            {
              icon: MonitorSmartphone,
              title: "Mobile-first",
              text: "Reads and works beautifully on phones, tablets, and desktops.",
            },
            {
              icon: ShieldCheck,
              title: "Private by default",
              text: "No servers, no tracking. Your progress never leaves your device.",
            },
            {
              icon: Zap,
              title: "Fast on any network",
              text: "Static site optimised for GitHub Pages — instant page loads.",
            },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title}>
                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-3">
                  <Icon className="w-4 h-4" />
                </div>
                <CardTitle>{f.title}</CardTitle>
                <p className="mt-1.5 text-sm text-muted-fg">{f.text}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Subjects preview */}
      <section>
        <SectionHeader
          eyebrow="Start now"
          title="Pick a subject to begin"
          action={
            <Link
              href="/subjects/"
              className="text-sm text-primary hover:underline"
            >
              View all →
            </Link>
          }
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.slice(0, 6).map((s) => (
            <Link
              key={s.id}
              href={`/subjects/${s.id}/`}
              className="group rounded-2xl border border-border bg-surface p-5 hover:border-primary/40 hover:shadow-elevated transition-all"
            >
              <div
                className={`w-10 h-10 rounded-lg bg-gradient-to-br ${s.color} text-white flex items-center justify-center mb-3 shadow-soft`}
                aria-hidden
              >
                <BookOpen className="w-5 h-5" />
              </div>
              <div className="flex items-start gap-2 flex-wrap">
                <CardTitle>{s.shortTitle ?? s.title}</CardTitle>
                <StatusBadge status={s.status} />
              </div>
              <p className="mt-1.5 text-sm text-muted-fg line-clamp-2">
                {s.description}
              </p>
              <div className="mt-4 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Explore →
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between gap-4 mb-5">
      <div>
        {eyebrow && (
          <div className="text-xs uppercase tracking-wider text-primary mb-1 font-medium">
            {eyebrow}
          </div>
        )}
        <h2 className="font-display text-2xl md:text-3xl font-semibold tracking-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-muted-fg max-w-2xl">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
