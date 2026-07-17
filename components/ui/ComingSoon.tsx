import Link from "next/link";
import { Clock } from "lucide-react";

export function ComingSoon({
  title = "Coming soon",
  description = "This section is being prepared. Structured lessons and quizzes will appear here.",
  backHref = "/subjects/",
  backLabel = "Back to subjects",
}: {
  title?: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-10 text-center shadow-soft">
      <div className="mx-auto mb-3 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
        <Clock className="w-5 h-5" />
      </div>
      <h2 className="font-display text-xl font-semibold">{title}</h2>
      <p className="mt-1 text-sm text-muted-fg max-w-md mx-auto">{description}</p>
      <div className="mt-6">
        <Link
          href={backHref}
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm text-primary-fg font-medium hover:opacity-90"
        >
          {backLabel}
        </Link>
      </div>
    </div>
  );
}
