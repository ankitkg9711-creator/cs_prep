import { Inbox } from "lucide-react";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-10 text-center">
      <div className="mx-auto mb-3 w-10 h-10 rounded-full bg-surface-2 flex items-center justify-center text-muted">
        <Inbox className="w-5 h-5" />
      </div>
      <h3 className="font-display font-semibold">{title}</h3>
      {description && <p className="mt-1 text-sm text-muted-fg">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
