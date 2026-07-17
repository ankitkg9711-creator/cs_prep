export function ProgressBar({ value, className = "" }: { value: number; className?: string }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct)}
      className={`h-1.5 w-full rounded-full bg-surface-2 overflow-hidden ${className}`}
    >
      <div
        className="h-full bg-gradient-to-r from-primary to-accent transition-all"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
