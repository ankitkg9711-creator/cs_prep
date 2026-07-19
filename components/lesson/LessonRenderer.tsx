"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Copy } from "lucide-react";
import type { InlineContent, Lesson, LessonBlock, RichText } from "@/content/types";
import { getLesson } from "@/content/lessons";
import { markLessonComplete, readProgress, toggleBookmark } from "@/lib/progress";
import { cn } from "@/lib/cn";
import { MathBlock, MathInline } from "./Math";
import { TruthTable } from "./TruthTable";
import { LogicCircuit } from "./LogicCircuit";
import { MermaidDiagram } from "./Mermaid";

/**
 * Widths:
 *  - reading paragraphs constrained to max-w-[880px] for legibility
 *  - tables / diagrams / code / interactives take full min-w-0 fluid width
 */
export function LessonRenderer({ lesson }: { lesson: Lesson }) {
  const [completed, setCompleted] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);

  useEffect(() => {
    const s = readProgress();
    setCompleted(!!s.lessons[lesson.id]);
    setBookmarked(s.bookmarks.includes(lesson.id));
  }, [lesson.id]);

  const onComplete = () => { markLessonComplete(lesson.id); setCompleted(true); };
  const onBookmark = () => {
    const s = toggleBookmark(lesson.id);
    setBookmarked(s.bookmarks.includes(lesson.id));
  };

  return (
    <article className="min-w-0 w-full">
      {/* Action bar */}
      <div className="flex flex-wrap items-center gap-2 mb-6">
        <button
          type="button"
          onClick={onBookmark}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs transition-colors",
            bookmarked
              ? "border-accent/50 bg-accent/10 text-accent"
              : "border-border hover:bg-surface-2",
          )}
          aria-pressed={bookmarked}
        >
          {bookmarked ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
          {bookmarked ? "Bookmarked" : "Bookmark"}
        </button>
        <button
          type="button"
          onClick={onComplete}
          disabled={completed}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs transition-colors",
            completed ? "bg-success/10 text-success" : "bg-primary text-primary-fg hover:opacity-90",
          )}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          {completed ? "Completed" : "Mark as complete"}
        </button>
      </div>

      {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
        <section className="mb-8 rounded-xl border border-primary/20 bg-primary/5 p-4">
          <div className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">
            Learning objectives
          </div>
          <ul className="list-disc pl-5 text-sm space-y-1 text-foreground">
            {lesson.learningObjectives.map((o, i) => <li key={i}>{o}</li>)}
          </ul>
        </section>
      )}

      <div className="prose-lesson">
        {lesson.blocks.map((b, i) => <Block key={i} block={b} />)}
      </div>
    </article>
  );
}

function Block({ block }: { block: LessonBlock }) {
  switch (block.type) {
    case "heading": {
      const Tag = (`h${block.level}`) as "h2" | "h3" | "h4";
      const id = block.id ?? slugify(block.text);
      return <Tag id={id}>{block.text}</Tag>;
    }
    case "paragraph":
      return <p className="max-w-[72ch]">{renderRichText(block.text)}</p>;
    case "list":
      return block.style === "number" ? (
        <ol className="list-decimal pl-6 space-y-1 my-4 max-w-[72ch]">
          {block.items.map((i, k) => <li key={k}>{renderRichText(i)}</li>)}
        </ol>
      ) : (
        <ul className="list-disc pl-6 space-y-1 my-4 max-w-[72ch]">
          {block.items.map((i, k) => <li key={k}>{renderRichText(i)}</li>)}
        </ul>
      );
    case "callout": {
      const tone = {
        info: "border-primary/30 bg-primary/5",
        tip: "border-success/30 bg-success/5",
        warning: "border-warning/40 bg-warning/10",
        exam: "border-accent/30 bg-accent/5",
      }[block.variant];
      return (
        <div className={cn("my-5 rounded-xl border p-4 max-w-[80ch]", tone)}>
          {block.title && <div className="font-semibold mb-1">{block.title}</div>}
          <div className="text-sm">{renderRichText(block.text)}</div>
        </div>
      );
    }
    case "highlight":
      return (
        <div className="my-5 max-w-[80ch] rounded-xl border border-warning/40 bg-warning/10 p-4">
          {block.title && <div className="font-semibold mb-1">{block.title}</div>}
          <div className="text-sm">{renderRichText(block.text)}</div>
        </div>
      );
    case "code":
      return (
        <pre className="my-5 rounded-xl bg-surface-2 border border-border p-4 overflow-x-auto text-xs font-mono leading-6">
          <code>{block.code}</code>
        </pre>
      );
    case "definition":
      return (
        <div className="my-5 rounded-xl border border-border bg-surface p-4 max-w-[80ch]">
          <div className="font-semibold">{block.term}</div>
          <div className="mt-1 text-sm text-muted-fg">{renderRichText(block.definition)}</div>
        </div>
      );
    case "table":
      return (
        <div className="my-5 overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-sm">
            {block.caption && <caption className="sr-only">{block.caption}</caption>}
            <thead className="bg-surface-2">
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="text-left px-3 py-2 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i} className="border-t border-border">
                  {r.map((c, j) => (
                    <td key={j} className={cn("px-3 align-top", block.dense ? "py-1" : "py-2")}>
                      {renderRichText(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "keyPoints":
      return (
        <div className="my-5 rounded-xl border border-border bg-surface-2/50 p-4 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted mb-2">Key points</div>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {block.points.map((p, i) => <li key={i}>{renderRichText(p)}</li>)}
          </ul>
        </div>
      );
    case "math-inline":
      return <MathInline expression={block.latex} />;
    case "math-block":
      return (
        <div className="group relative">
          <MathBlock expression={block.latex} label={block.label} />
          <CopyLatex latex={block.latex} />
        </div>
      );
    case "truth-table":
      return <TruthTable {...block} />;
    case "mermaid":
      return <MermaidDiagram definition={block.definition} caption={block.caption} />;
    case "logic-circuit":
      return <LogicCircuit data={block.data} />;
    case "summary":
      return (
        <div className="my-6 rounded-xl border border-primary/30 bg-primary/5 p-5 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            {block.title ?? "Summary"}
          </div>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {block.points.map((p, i) => <li key={i}>{renderRichText(p)}</li>)}
          </ul>
        </div>
      );
    case "steps":
      return (
        <ol className="my-5 space-y-3 max-w-[80ch]">
          {block.title && <div className="font-semibold">{block.title}</div>}
          {block.steps.map((s, i) => (
            <li key={i} className="rounded-lg border border-border bg-surface p-3">
              <div className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-primary-fg text-xs font-semibold">
                  {i + 1}
                </span>
                <div>
                  {s.title && <div className="font-medium">{s.title}</div>}
                  <div className="text-sm text-muted-fg">{renderRichText(s.text)}</div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      );
    case "comparison":
      return (
        <div className="my-5 overflow-x-auto rounded-xl border border-border">
          {block.title && <div className="px-3 py-2 font-semibold bg-surface-2 border-b border-border">{block.title}</div>}
          <table className="w-full text-sm">
            <thead className="bg-surface-2">
              <tr>{block.columns.map((c, i) => <th key={i} className="text-left px-3 py-2 font-semibold">{c}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((r, i) => (
                <tr key={i} className="border-t border-border">
                  {r.map((c, j) => <td key={j} className="px-3 py-2 align-top">{renderRichText(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "worked-example":
      return (
        <section className="my-6 rounded-xl border border-accent/30 bg-accent/5 p-5 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase tracking-wider text-accent mb-1">Worked example</div>
          <h3 className="font-display font-semibold mb-2">{block.title}</h3>
          <p className="text-sm mb-3">{renderRichText(block.problem)}</p>
          <ol className="space-y-2 list-decimal pl-5">
            {block.steps.map((s, i) => (
              <li key={i}>
                {s.title && <div className="font-medium text-sm">{s.title}</div>}
                <div className="text-sm text-muted-fg">{renderRichText(s.text)}</div>
              </li>
            ))}
          </ol>
          {block.finalAnswer && (
            <div className="mt-3 rounded-md bg-success/10 border border-success/30 p-3 text-sm">
              <span className="font-semibold text-success">Answer: </span>
              {renderRichText(block.finalAnswer)}
            </div>
          )}
        </section>
      );
    case "common-mistakes":
      return (
        <div className="my-5 rounded-xl border border-warning/40 bg-warning/5 p-4 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase tracking-wider text-warning mb-2">Common mistakes</div>
          <ul className="space-y-2">
            {block.items.map((it, i) => (
              <li key={i} className="text-sm">
                <div><span className="font-medium">Issue: </span>{renderRichText(it.mistake)}</div>
                <div className="text-muted-fg"><span className="font-medium text-success">Fix: </span>{renderRichText(it.correction)}</div>
              </li>
            ))}
          </ul>
        </div>
      );
    case "exam-pattern":
      return (
        <div className="my-5 rounded-xl border border-primary/30 bg-primary/5 p-4 max-w-[80ch]">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            <span>{block.exam}</span>
            {block.frequency && <span className="rounded-full bg-primary/20 px-2 py-0.5 text-[10px] normal-case">{block.frequency}</span>}
          </div>
          <p className="text-sm">{renderRichText(block.note)}</p>
        </div>
      );
    case "practice-question":
      return <PracticeQuestion block={block} />;
    case "flashcards":
      return <Flashcards block={block} />;
    case "formula":
      return (
        <div className="my-5 rounded-xl border border-border bg-surface p-4 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase text-muted mb-1">Formula — {block.name}</div>
          <MathBlock expression={block.latex} />
          {block.description && <p className="text-sm text-muted-fg mt-2">{renderRichText(block.description)}</p>}
        </div>
      );
    case "image": {
      const src = block.src.startsWith("/") ? withBasePath(block.src) : block.src;
      return (
        <figure className="my-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={block.alt} width={block.width} height={block.height} className="mx-auto max-w-full h-auto rounded-xl border border-border" />
          {block.caption && <figcaption className="mt-2 text-center text-xs text-muted-fg">{block.caption}</figcaption>}
        </figure>
      );
    }
    case "karnaugh-map":
      return <KarnaughMap block={block} />;
    case "number-system-conversion":
      return (
        <div className="my-5 rounded-xl border border-border bg-surface p-4 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase text-muted mb-1">
            Convert {block.from} → {block.to}
          </div>
          <div className="font-mono text-sm mb-2">Input: <span className="text-primary">{block.input}</span></div>
          <ol className="list-decimal pl-5 space-y-1 text-sm">
            {block.steps.map((s, i) => <li key={i} className="font-mono">{renderRichText(s)}</li>)}
          </ol>
          <div className="mt-2 font-mono text-sm">Result: <span className="text-success">{block.result}</span></div>
        </div>
      );
    case "binary-arithmetic":
      return (
        <div className="my-5 rounded-xl border border-border bg-surface p-4 max-w-[80ch]">
          <div className="text-xs font-semibold uppercase text-muted mb-1">Binary {block.operation}</div>
          <div className="font-mono text-sm whitespace-pre">
            {block.operands.join(`\n${block.operation === "add" ? "+ " : block.operation === "subtract" ? "- " : block.operation === "multiply" ? "× " : "÷ "}`)}
            {`\n= ${block.result}`}
          </div>
          {block.steps && (
            <ol className="mt-2 list-decimal pl-5 space-y-1 text-sm">
              {block.steps.map((s, i) => <li key={i} className="font-mono">{renderRichText(s)}</li>)}
            </ol>
          )}
        </div>
      );
  }
}

function withBasePath(p: string): string {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return `${base}${p}`;
}

function PracticeQuestion({ block }: { block: Extract<LessonBlock, { type: "practice-question" }> }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(false);
  const correct = Array.isArray(block.correctAnswer) ? block.correctAnswer : [block.correctAnswer];
  const isCorrect =
    picked.length === correct.length && picked.every((p) => correct.includes(p));

  const toggle = (id: string) => {
    if (revealed) return;
    setPicked([id]);
  };

  return (
    <div className="my-6 rounded-xl border border-border bg-surface p-4 max-w-[80ch]">
      <div className="text-xs font-semibold uppercase text-muted mb-2">Practice question</div>
      <p className="font-medium mb-3">{renderRichText(block.prompt)}</p>
      <div className="space-y-2">
        {block.options.map((o) => {
          const isPicked = picked.includes(o.id);
          const isCorrectOpt = correct.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => toggle(o.id)}
              className={cn(
                "w-full text-left rounded-md border px-3 py-2 text-sm transition-colors",
                revealed && isCorrectOpt && "border-success/50 bg-success/10",
                revealed && isPicked && !isCorrectOpt && "border-danger/50 bg-danger/10",
                !revealed && isPicked && "border-primary/50 bg-primary/10",
                !revealed && !isPicked && "border-border hover:bg-surface-2",
              )}
              aria-pressed={isPicked}
            >
              {renderRichText(o.text)}
            </button>
          );
        })}
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setRevealed(true)}
          disabled={picked.length === 0 || revealed}
          className="rounded-md bg-primary text-primary-fg px-3 py-1.5 text-xs font-medium disabled:opacity-50"
        >
          Check
        </button>
        <button
          type="button"
          onClick={() => { setPicked([]); setRevealed(false); }}
          className="rounded-md border border-border px-3 py-1.5 text-xs"
        >
          Reset
        </button>
      </div>
      {revealed && (
        <div className={cn("mt-3 rounded-md p-3 text-sm", isCorrect ? "bg-success/10 text-success" : "bg-danger/10 text-danger")}>
          {isCorrect ? "Correct!" : "Not quite — review the explanation below."}
          {block.explanation && (
            <div className="mt-1 text-foreground">{renderRichText(block.explanation)}</div>
          )}
        </div>
      )}
    </div>
  );
}

function CopyLatex({ latex }: { latex: string }) {
  return (
    <button
      type="button"
      onClick={() => { navigator.clipboard?.writeText(latex); }}
      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 focus:opacity-100 inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 text-[10px] text-muted-fg hover:text-foreground"
      aria-label="Copy LaTeX source"
    >
      <Copy className="w-3 h-3" /> LaTeX
    </button>
  );
}

function Flashcards({ block }: { block: Extract<LessonBlock, { type: "flashcards" }> }) {
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});

  return (
    <section className="my-5 max-w-[80ch]" aria-label={block.title ?? "Flashcards"}>
      {block.title && <h3 className="font-display font-semibold mb-3">{block.title}</h3>}
      <div className="grid gap-3 sm:grid-cols-2">
        {block.cards.map((card, index) => {
          const isRevealed = !!revealed[index];
          return (
            <article key={index} className="rounded-xl border border-border bg-surface p-4">
              <div className="text-xs uppercase text-muted mb-1">Front</div>
              <div className="text-sm mb-3 font-medium">{renderRichText(card.front)}</div>
              <button
                type="button"
                className="rounded-md border border-border px-3 py-1.5 text-xs hover:bg-surface-2"
                aria-expanded={isRevealed}
                onClick={() => setRevealed((current) => ({ ...current, [index]: !isRevealed }))}
              >
                {isRevealed ? "Hide answer" : "Reveal answer"}
              </button>
              <div className={cn("mt-3 border-t border-border pt-3 print:block", !isRevealed && "hidden print:block")}>
                <div className="text-xs uppercase text-muted mb-1">Back</div>
                <div className="text-sm text-muted-fg">{renderRichText(card.back)}</div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function KarnaughMap({ block }: { block: Extract<LessonBlock, { type: "karnaugh-map" }> }) {
  const { data } = block;
  const rowCount = data.cells.length;
  const colCount = data.cells[0]?.length ?? 0;
  const groupCells = new Map<string, { label: string; index: number }[]>();

  data.groups?.forEach((group, groupIndex) => {
    group.cells.forEach((cell) => {
      const key = `${cell.row}:${cell.col}`;
      const existing = groupCells.get(key) ?? [];
      existing.push({ label: group.label ?? `G${groupIndex + 1}`, index: groupIndex });
      groupCells.set(key, existing);
    });
  });

  return (
    <figure className="my-5 overflow-x-auto rounded-xl border border-border">
      <table className="text-sm mx-auto border-collapse">
        <caption className="sr-only">{data.caption ?? "Karnaugh map"}</caption>
        <thead className="bg-surface-2">
          <tr>
            <th className="px-3 py-2 text-xs text-muted">
              {data.variables.slice(0, Math.max(1, Math.floor(data.variables.length / 2))).join("")}
              {" / "}
              {data.variables.slice(Math.max(1, Math.floor(data.variables.length / 2))).join("")}
            </th>
            {data.colLabels.map((label) => (
              <th key={label} className="px-3 py-2 font-mono">{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.cells.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-border">
              <th className="px-3 py-2 font-mono bg-surface-2">{data.rowLabels[rowIndex]}</th>
              {row.map((value, colIndex) => {
                const groups = groupCells.get(`${rowIndex}:${colIndex}`) ?? [];
                return (
                  <td
                    key={colIndex}
                    className="relative min-w-12 px-4 py-3 text-center font-mono border-l border-border"
                  >
                    <span>{value}</span>
                    {groups.length > 0 && (
                      <span className="absolute inset-1 rounded-md border-2 border-primary/70 pointer-events-none" />
                    )}
                    {groups.map((group, i) => (
                      <span
                        key={`${group.label}-${i}`}
                        className="absolute bottom-0.5 right-1 text-[9px] leading-none text-primary font-sans"
                      >
                        {group.label}
                      </span>
                    ))}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {data.groups && data.groups.length > 0 && (
        <div className="px-3 py-2 text-xs text-muted-fg bg-surface-2 border-t border-border">
          Groups: {data.groups.map((group, index) => group.label ?? `G${index + 1}`).join(", ")}
        </div>
      )}
      {data.caption && (
        <figcaption className="px-3 py-2 text-xs text-muted-fg bg-surface-2 border-t border-border">
          {data.caption}
        </figcaption>
      )}
      <div className="sr-only">
        {rowCount} rows by {colCount} columns.
      </div>
    </figure>
  );
}

function renderRichText(content: RichText | undefined): React.ReactNode {
  if (content === undefined) return null;
  if (typeof content === "string") return withInlineMath(content);
  return content.map((node, index) => renderInlineNode(node, index));
}

function renderInlineNode(node: InlineContent, index: number): React.ReactNode {
  if (typeof node === "string") return <span key={index}>{withInlineMath(node)}</span>;

  switch (node.type) {
    case "text":
      return <span key={index}>{withInlineMath(node.text)}</span>;
    case "math":
      return <MathInline key={index} expression={node.latex} />;
    case "bold":
      return <strong key={index}>{renderRichText(node.children)}</strong>;
    case "italic":
      return <em key={index}>{renderRichText(node.children)}</em>;
    case "code":
      return (
        <code key={index} className="rounded bg-surface-2 px-1 py-0.5 font-mono text-[0.92em]">
          {node.text}
        </code>
      );
    case "highlight":
      return (
        <mark key={index} className="rounded bg-warning/20 px-1 text-foreground">
          {renderRichText(node.children)}
        </mark>
      );
    case "lesson-link":
      const lesson = getLesson(node.lessonId);
      return (
        <Link
          key={index}
          href={
            lesson
              ? `/subjects/${lesson.subjectId}/chapters/${lesson.chapterId}/lessons/${lesson.id}/`
              : `/search/?q=${encodeURIComponent(node.lessonId)}`
          }
          className="text-primary underline-offset-2 hover:underline"
        >
          {renderRichText(node.children)}
        </Link>
      );
    case "external-link":
      return (
        <a
          key={index}
          href={node.href}
          rel="noopener noreferrer"
          target="_blank"
          className="text-primary underline-offset-2 hover:underline"
        >
          {renderRichText(node.children)}
        </a>
      );
  }
}

// Very small `$...$` inline-math splitter so authors can inline formulas in text.
function withInlineMath(text: string): React.ReactNode {
  if (!text.includes("$")) return text;
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((p, i) => {
    if (p.startsWith("$") && p.endsWith("$") && p.length > 2) {
      return <MathInline key={i} expression={p.slice(1, -1)} />;
    }
    return <span key={i}>{p}</span>;
  });
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Helper to compute on-this-page headings from a lesson.
export function useLessonHeadings(lesson: Lesson) {
  return useMemo(
    () =>
      lesson.blocks
        .filter((b): b is Extract<LessonBlock, { type: "heading" }> => b.type === "heading")
        .filter((b) => b.level === 2 || b.level === 3)
        .map((b) => ({
          id: b.id ?? slugify(b.text),
          text: b.text,
          level: b.level,
        })),
    [lesson],
  );
}
