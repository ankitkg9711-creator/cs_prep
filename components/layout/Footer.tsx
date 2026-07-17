import Link from "next/link";
import { Logo } from "./Logo";
import { subjects } from "@/content/subjects";

export function Footer() {
  const year = new Date().getFullYear();
  const featured = subjects.slice(0, 4);

  return (
    <footer className="mt-16 border-t border-border bg-surface/40">
      <div className="container py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-muted-fg max-w-sm">
              A focused, exam-ready learning platform for DSSSB TGT Computer
              Science — structured lessons, targeted revision, and honest
              progress tracking.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
              Learn
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/subjects/" className="text-foreground/80 hover:text-primary">
                  All subjects
                </Link>
              </li>
              <li>
                <Link href="/syllabus/" className="text-foreground/80 hover:text-primary">
                  Full syllabus
                </Link>
              </li>
              <li>
                <Link href="/revision/" className="text-foreground/80 hover:text-primary">
                  Revision
                </Link>
              </li>
              <li>
                <Link href="/dashboard/" className="text-foreground/80 hover:text-primary">
                  Your dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">
              Subjects
            </h3>
            <ul className="space-y-2 text-sm">
              {featured.map((s) => (
                <li key={s.id}>
                  <Link
                    href={`/subjects/${s.id}/`}
                    className="text-foreground/80 hover:text-primary"
                  >
                    {s.shortTitle ?? s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-fg">
          <span>© {year} DSSSB TGT CS. An independent study platform.</span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-success" />
            All systems operational
          </span>
        </div>
      </div>
    </footer>
  );
}
