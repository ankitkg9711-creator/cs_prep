import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto text-center py-16">
      <div className="font-display text-6xl font-semibold">404</div>
      <h1 className="mt-3 font-display text-xl font-semibold">Page not found</h1>
      <p className="mt-1 text-sm text-muted-fg">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-6 flex justify-center gap-2">
        <Link
          href="/"
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-fg hover:opacity-90"
        >
          Go home
        </Link>
        <Link
          href="/subjects/"
          className="inline-flex items-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium hover:bg-surface-2"
        >
          Browse subjects
        </Link>
      </div>
    </div>
  );
}
