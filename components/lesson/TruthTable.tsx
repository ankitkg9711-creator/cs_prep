"use client";

import { MathInline } from "./Math";

export function TruthTable({
  variables,
  expressions,
  rows,
  caption,
}: {
  variables: string[];
  expressions: { label: string; latex: string }[];
  rows: (0 | 1)[][];
  caption?: string;
}) {
  return (
    <figure className="my-5 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm tabular-nums">
        <caption className="sr-only">{caption ?? "Truth table"}</caption>
        <thead className="bg-surface-2">
          <tr>
            {variables.map((v) => (
              <th key={v} scope="col" className="px-3 py-2 text-center font-semibold">
                <MathInline expression={v} />
              </th>
            ))}
            {expressions.map((e) => (
              <th key={e.label} scope="col" className="px-3 py-2 text-center font-semibold border-l border-border">
                <MathInline expression={e.latex} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-border">
              {r.map((v, j) => (
                <td
                  key={j}
                  className={
                    "px-3 py-1.5 text-center " +
                    (j >= variables.length ? "border-l border-border font-medium" : "")
                  }
                >
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {caption && (
        <figcaption className="px-3 py-2 text-xs text-muted-fg bg-surface-2 border-t border-border">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
