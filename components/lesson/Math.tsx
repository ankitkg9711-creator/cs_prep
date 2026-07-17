"use client";

import { InlineMath, BlockMath } from "react-katex";
import "katex/dist/katex.min.css";

export function MathInline({ expression }: { expression: string }) {
  try {
    return <InlineMath math={expression} />;
  } catch {
    return (
      <code className="text-danger" aria-label={`Invalid formula: ${expression}`}>
        {expression}
      </code>
    );
  }
}

export function MathBlock({
  expression,
  label,
}: {
  expression: string;
  label?: string;
}) {
  return (
    <div
      className="my-5 overflow-x-auto rounded-xl border border-border bg-surface px-4 py-4 text-center"
      role="figure"
      aria-label={label ?? `Equation: ${expression}`}
    >
      <div className="katex-block-scaler">
        <BlockMath math={expression} />
      </div>
      {label && (
        <div className="mt-2 text-xs text-muted-fg">{label}</div>
      )}
    </div>
  );
}
