"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useHydrated } from "@/hooks/useHydrated";

export function MermaidDiagram({
  definition,
  caption,
}: {
  definition: string;
  caption?: string;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);
  const hydrated = useHydrated();

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        const isDark = document.documentElement.classList.contains("dark");
        mermaid.initialize({
          startOnLoad: false,
          theme: isDark ? "dark" : "default",
          securityLevel: "strict",
          fontFamily: "inherit",
        });
        const { svg } = await mermaid.render(`m-${id}`, definition);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          setError(null);
        }
      } catch (e) {
        if (!cancelled) setError((e as Error).message);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [definition, id, hydrated]);

  return (
    <figure className="my-5 rounded-xl border border-border bg-surface p-4">
      {error ? (
        <pre className="text-xs text-danger overflow-x-auto">{error}</pre>
      ) : (
        <div
          ref={ref}
          className="[&_svg]:mx-auto [&_svg]:max-w-full [&_svg]:h-auto"
          role="img"
          aria-label={caption ?? "Diagram"}
        >
          {!hydrated && <div className="text-xs text-muted-fg">Rendering diagram…</div>}
        </div>
      )}
      {caption && (
        <figcaption className="mt-3 text-center text-xs text-muted-fg">{caption}</figcaption>
      )}
    </figure>
  );
}
