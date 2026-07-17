import { Check, CircleDashed, Hammer, Sparkles } from "lucide-react";
import type { SubjectStatus } from "@/content/types";
import { cn } from "@/lib/cn";

const CONFIG: Record<
  SubjectStatus,
  { label: string; className: string; Icon: React.ComponentType<{ className?: string }>; accessible: string }
> = {
  Active: {
    label: "Active",
    className: "bg-success/10 text-success border-success/30",
    Icon: Sparkles,
    accessible: "Active — content available and being polished",
  },
  "Foundation ready": {
    label: "Foundation ready",
    className: "bg-primary/10 text-primary border-primary/30",
    Icon: Check,
    accessible: "Foundation ready — core lessons published",
  },
  "Content in progress": {
    label: "In progress",
    className: "bg-warning/15 text-warning border-warning/30",
    Icon: Hammer,
    accessible: "Content in progress — being authored",
  },
  Planned: {
    label: "Planned",
    className: "bg-surface-2 text-muted-fg border-border",
    Icon: CircleDashed,
    accessible: "Planned — scheduled for future release",
  },
};

export function StatusBadge({
  status,
  size = "sm",
  className,
}: {
  status: SubjectStatus;
  size?: "xs" | "sm";
  className?: string;
}) {
  const c = CONFIG[status];
  const Icon = c.Icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border font-medium whitespace-nowrap",
        size === "xs" ? "text-[10px] px-1.5 py-0.5" : "text-[11px] px-2 py-0.5",
        c.className,
        className,
      )}
      title={c.accessible}
      aria-label={c.accessible}
    >
      <Icon className="w-3 h-3" aria-hidden />
      {c.label}
    </span>
  );
}

export function isSubjectAccessible(status: SubjectStatus): boolean {
  return status !== "Planned";
}
