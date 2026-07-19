"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import type { InlineContent, Quiz, RichText } from "@/content/types";
import { recordQuizAttempt } from "@/lib/progress";
import { cn } from "@/lib/cn";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { MathInline } from "@/components/lesson/Math";

export function QuizRenderer({ quiz }: { quiz: Quiz }) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const totalCount = quiz.questions.length;
  const correctCount = useMemo(
    () =>
      quiz.questions.filter((q) => answers[q.id] === q.correctIndex).length,
    [quiz.questions, answers],
  );
  const scorePct = submitted ? Math.round((correctCount / totalCount) * 100) : 0;
  const passed = submitted && scorePct >= quiz.passPercentage;
  const answeredCount = Object.keys(answers).length;

  const submit = () => {
    setSubmitted(true);
    recordQuizAttempt({
      quizId: quiz.id,
      attemptedAt: new Date().toISOString(),
      score: correctCount / totalCount,
      correctCount,
      totalCount,
      answers,
    });
  };
  const reset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-6 rounded-2xl border border-border bg-surface p-5">
        <div className="flex items-center justify-between gap-4 mb-3">
          <div>
            <h1 className="font-display text-xl font-semibold">{quiz.title}</h1>
            <p className="text-sm text-muted-fg mt-1">{quiz.description}</p>
          </div>
          <div className="text-right text-xs text-muted-fg shrink-0">
            <div>{totalCount} questions</div>
            <div>Pass ≥ {quiz.passPercentage}%</div>
          </div>
        </div>
        <ProgressBar value={submitted ? correctCount / totalCount : answeredCount / totalCount} />
        <div className="mt-2 text-xs text-muted-fg">
          {submitted
            ? `Score: ${correctCount} / ${totalCount} (${scorePct}%)`
            : `${answeredCount} of ${totalCount} answered`}
        </div>
      </div>

      <ol className="space-y-5">
        {quiz.questions.map((q, qi) => {
          const chosen = answers[q.id];
          return (
            <li key={q.id} className="rounded-2xl border border-border bg-surface p-5">
              <div className="text-xs text-muted mb-1">Question {qi + 1}</div>
              <div className="font-medium mb-3">{renderRichText(q.prompt)}</div>
              <ul className="space-y-2">
                {q.choices.map((c, ci) => {
                  const isChosen = chosen === ci;
                  const isCorrect = ci === q.correctIndex;
                  const showResult = submitted;
                  return (
                    <li key={ci}>
                      <label
                        className={cn(
                          "flex items-start gap-3 rounded-xl border p-3 cursor-pointer text-sm transition-colors",
                          !submitted && "hover:bg-surface-2",
                          !showResult && isChosen && "border-primary bg-primary/5",
                          showResult && isCorrect && "border-success bg-success/5",
                          showResult && isChosen && !isCorrect && "border-danger bg-danger/5",
                          !showResult && !isChosen && "border-border",
                          showResult && !isCorrect && !isChosen && "border-border opacity-70",
                        )}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={isChosen}
                          disabled={submitted}
                          onChange={() => setAnswers({ ...answers, [q.id]: ci })}
                          className="mt-0.5"
                        />
                        <span className="flex-1">{renderRichText(c)}</span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                        )}
                        {showResult && isChosen && !isCorrect && (
                          <XCircle className="w-4 h-4 text-danger shrink-0" />
                        )}
                      </label>
                    </li>
                  );
                })}
              </ul>
              {submitted && (
                <div className="mt-3 rounded-lg bg-surface-2 p-3 text-xs text-muted-fg">
                  <span className="font-semibold text-foreground">Explanation. </span>
                  {renderRichText(q.explanation)}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={submit}
            disabled={answeredCount < totalCount}
            className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-fg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit answers
          </button>
        ) : (
          <>
            <div
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium",
                passed
                  ? "bg-success/10 text-success"
                  : "bg-warning/15 text-warning",
              )}
            >
              {passed ? "Passed" : "Keep practising — try again"}
            </div>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 text-sm hover:bg-surface-2"
            >
              <RotateCcw className="w-4 h-4" /> Retake
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function renderRichText(content: RichText): React.ReactNode {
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
      return <span key={index}>{renderRichText(node.children)}</span>;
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

function withInlineMath(text: string): React.ReactNode {
  if (!text.includes("$")) return text;
  const parts = text.split(/(\$[^$]+\$)/g);
  return parts.map((part, index) => {
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return <MathInline key={index} expression={part.slice(1, -1)} />;
    }
    return <span key={index}>{part}</span>;
  });
}
