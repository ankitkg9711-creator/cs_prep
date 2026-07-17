// Content validator. Imports the generated registries + taxonomy and asserts
// every rule listed in the authoring spec. Emits actionable errors.
//
// Do not import from Next.js runtime here — this script runs standalone.

import katex from "katex";
import { subjects } from "../content/subjects";
import { chapters } from "../content/chapters";
import { topics } from "../content/topics";
import { generatedLessons } from "../content/generated/lesson-registry";
import { generatedQuizzes } from "../content/generated/quiz-registry";
import type { Lesson, LessonBlock, Quiz, QuizQuestion } from "../content/types";

type Issue = { where: string; message: string };
const issues: Issue[] = [];
const warn: Issue[] = [];

const err = (where: string, message: string) => issues.push({ where, message });
const wrn = (where: string, message: string) => warn.push({ where, message });

// ---------- Taxonomy indexes ----------
const subjectIds = new Set(subjects.map((s) => s.id));
const chapterIndex = new Map<string, (typeof chapters)[number]>();
for (const c of chapters) chapterIndex.set(`${c.subjectId}/${c.id}`, c);
const topicIndex = new Map<string, (typeof topics)[number]>();
for (const t of topics) topicIndex.set(`${t.subjectId}/${t.chapterId}/${t.id}`, t);

// ---------- Duplicates ----------
const lessonIds = new Set<string>();
const quizIds = new Set<string>();
for (const l of generatedLessons) {
  if (lessonIds.has(l.id)) err(`lesson:${l.id}`, "duplicate lesson id");
  lessonIds.add(l.id);
}
for (const q of generatedQuizzes) {
  if (quizIds.has(q.id)) err(`quiz:${q.id}`, "duplicate quiz id");
  quizIds.add(q.id);
}

// ---------- KaTeX validation ----------
function validateLatex(src: string, where: string) {
  try {
    katex.renderToString(src, { throwOnError: true, strict: false });
  } catch (e) {
    err(where, `invalid KaTeX: ${(e as Error).message.split("\n")[0]}`);
  }
}

function scanInlineMath(text: string, where: string) {
  // paragraphs and list items may embed $...$ inline math
  const parts = text.split(/(\$[^$]+\$)/g);
  parts.forEach((p, i) => {
    if (p.startsWith("$") && p.endsWith("$") && p.length > 2) {
      validateLatex(p.slice(1, -1), `${where} inline#${i}`);
    }
  });
  // detect unmatched single $ (odd count of unescaped $)
  const unescaped = text.replace(/\\\$/g, "");
  const count = (unescaped.match(/\$/g) ?? []).length;
  if (count % 2 !== 0) {
    err(where, "unmatched `$` delimiter in inline math");
  }
}

// ---------- Block validators ----------
function validateBlock(block: LessonBlock, where: string) {
  switch (block.type) {
    case "paragraph":
      if (!block.text.trim()) err(where, "empty paragraph");
      scanInlineMath(block.text, where);
      return;
    case "heading":
      if (!block.text.trim()) err(where, "empty heading");
      return;
    case "list":
      if (!block.items.length) err(where, "empty list");
      block.items.forEach((it, i) => scanInlineMath(it, `${where} item#${i}`));
      return;
    case "definition":
      if (!block.term || !block.definition) err(where, "definition missing term or body");
      scanInlineMath(block.definition, where);
      return;
    case "callout":
      if (!block.text.trim()) err(where, "empty callout");
      scanInlineMath(block.text, where);
      return;
    case "keyPoints":
    case "summary":
      if (!block.points.length) err(where, `${block.type} block has no points`);
      block.points.forEach((p, i) => scanInlineMath(p, `${where} point#${i}`));
      return;
    case "steps":
      if (!block.steps.length) err(where, "steps block has no steps");
      return;
    case "comparison":
      if (block.rows.some((r) => r.length !== block.columns.length))
        err(where, "comparison row/column mismatch");
      return;
    case "worked-example":
      if (!block.title || !block.problem) err(where, "worked-example missing title/problem");
      scanInlineMath(block.problem, where);
      if (block.finalAnswer) scanInlineMath(block.finalAnswer, `${where} finalAnswer`);
      return;
    case "common-mistakes":
      if (!block.items.length) err(where, "common-mistakes has no items");
      return;
    case "exam-pattern":
      if (!block.exam || !block.note) err(where, "exam-pattern missing exam/note");
      return;
    case "practice-question": {
      if (!block.prompt) err(where, "practice-question missing prompt");
      const ids = new Set<string>();
      for (const o of block.options) {
        if (ids.has(o.id)) err(where, `duplicate option id \`${o.id}\``);
        ids.add(o.id);
      }
      const correct = Array.isArray(block.correctAnswer)
        ? block.correctAnswer
        : [block.correctAnswer];
      if (!correct.length) err(where, "practice-question has no correct answer");
      for (const c of correct) {
        if (!ids.has(c)) err(where, `correct answer \`${c}\` not among options`);
      }
      if (block.questionType === "mcq" && correct.length !== 1)
        err(where, "mcq must have exactly one correct answer");
      return;
    }
    case "flashcards":
      if (!block.cards.length) err(where, "flashcards block has no cards");
      return;
    case "code":
      if (!block.code.trim()) err(where, "empty code block");
      return;
    case "image":
      if (!block.src) err(where, "image missing src");
      if (!block.alt || !block.alt.trim()) err(where, "image missing alt text");
      return;
    case "math-inline":
    case "math-block":
    case "formula":
      validateLatex(block.latex, where);
      return;
    case "table":
      if (block.rows.some((r) => r.length !== block.headers.length))
        err(where, "table row/header length mismatch");
      block.rows.forEach((r, ri) =>
        r.forEach((c, ci) => scanInlineMath(c, `${where} r${ri}c${ci}`)),
      );
      block.headers.forEach((h, i) => scanInlineMath(h, `${where} header#${i}`));
      return;
    case "truth-table": {
      const expected = block.variables.length + block.expressions.length;
      block.rows.forEach((r, ri) => {
        if (r.length !== expected)
          err(where, `truth-table row ${ri} has ${r.length} cells (expected ${expected})`);
        r.forEach((v, ci) => {
          if (v !== 0 && v !== 1) err(where, `truth-table r${ri}c${ci} must be 0 or 1`);
        });
      });
      block.expressions.forEach((e, i) => validateLatex(e.latex, `${where} expr#${i}`));
      block.variables.forEach((v, i) => validateLatex(v, `${where} var#${i}`));
      return;
    }
    case "mermaid":
      if (!block.definition.trim()) err(where, "empty mermaid definition");
      return;
    case "logic-circuit": {
      const d = block.data;
      const nodeIds = new Set<string>();
      const check = (id: string) => {
        if (nodeIds.has(id)) err(where, `duplicate logic-circuit node id \`${id}\``);
        nodeIds.add(id);
      };
      d.inputs.forEach((i) => check(i.id));
      d.gates.forEach((g) => check(g.id));
      d.outputs.forEach((o) => check(o.id));
      const allowedGates = new Set(["AND", "OR", "NOT", "NAND", "NOR", "XOR", "XNOR", "BUFFER"]);
      d.gates.forEach((g) => {
        if (!allowedGates.has(g.kind)) err(where, `unsupported gate kind \`${g.kind}\``);
      });
      d.wires.forEach((w, i) => {
        if (!nodeIds.has(w.from)) err(where, `wire#${i} references unknown \`from\`: ${w.from}`);
        if (!nodeIds.has(w.to)) err(where, `wire#${i} references unknown \`to\`: ${w.to}`);
      });
      // Every output should be reached by at least one wire
      d.outputs.forEach((o) => {
        if (!d.wires.some((w) => w.to === o.id))
          wrn(where, `logic-circuit output \`${o.id}\` has no incoming wire`);
      });
      return;
    }
    case "karnaugh-map": {
      const rows = block.data.cells.length;
      const cols = block.data.cells[0]?.length ?? 0;
      if (rows !== block.data.rowLabels.length)
        err(where, "karnaugh-map row count mismatch");
      if (block.data.cells.some((r) => r.length !== cols))
        err(where, "karnaugh-map columns are not rectangular");
      if (cols !== block.data.colLabels.length)
        err(where, "karnaugh-map column count mismatch");
      return;
    }
    case "number-system-conversion":
      if (!block.input || !block.result) err(where, "number-system-conversion missing values");
      return;
    case "binary-arithmetic":
      if (!block.operands.length || !block.result)
        err(where, "binary-arithmetic missing operands or result");
      return;
    default: {
      const _exhaustive: never = block;
      err(where, `unknown block type: ${(_exhaustive as { type: string }).type}`);
    }
  }
}

// ---------- Lesson validation ----------
for (const l of generatedLessons) {
  const w = `lesson:${l.id}`;
  const visibility = l.visibility ?? "published";

  if (!subjectIds.has(l.subjectId)) err(w, `unknown subjectId \`${l.subjectId}\``);
  const chapterKey = `${l.subjectId}/${l.chapterId}`;
  if (!chapterIndex.has(chapterKey))
    err(w, `unknown chapter \`${l.chapterId}\` under subject \`${l.subjectId}\``);
  if (l.topicId) {
    const tk = `${l.subjectId}/${l.chapterId}/${l.topicId}`;
    if (!topicIndex.has(tk))
      err(w, `unknown topic \`${l.topicId}\` in chapter \`${l.chapterId}\``);
  }
  if (!l.title.trim()) err(w, "missing title");
  if (!l.summary.trim() && visibility === "published")
    err(w, "published lesson requires a summary");
  if (l.estimatedMinutes <= 0) err(w, "estimatedMinutes must be > 0");
  if (visibility === "published" && (!l.learningObjectives || l.learningObjectives.length === 0))
    err(w, "published lesson requires at least one learning objective");
  if (visibility === "published" && l.blocks.length === 0)
    err(w, "published lesson has no content blocks");
  if (l.estimatedMinutes > 45)
    wrn(w, `estimatedMinutes=${l.estimatedMinutes} exceeds recommended 10–25 min`);

  l.blocks.forEach((b, i) => validateBlock(b, `${w} block#${i}(${b.type})`));

  // References
  if (l.quizId && !quizIds.has(l.quizId))
    err(w, `quizId \`${l.quizId}\` does not resolve to any quiz`);
  l.quizRefs?.forEach((r, i) => {
    if (r.contentType !== "quiz") err(w, `quizRefs[${i}] must have contentType "quiz"`);
    if (!quizIds.has(r.id)) err(w, `quizRefs[${i}] id \`${r.id}\` not found`);
  });
  l.prerequisites?.forEach((r, i) => {
    if (r.contentType === "lesson" && !lessonIds.has(r.id))
      err(w, `prerequisites[${i}] lesson \`${r.id}\` not found`);
  });
  l.relatedLessonRefs?.forEach((r, i) => {
    if (!lessonIds.has(r.id))
      err(w, `relatedLessonRefs[${i}] lesson \`${r.id}\` not found`);
  });
  if (l.prevLessonId && !lessonIds.has(l.prevLessonId))
    err(w, `prevLessonId \`${l.prevLessonId}\` not found`);
  if (l.nextLessonId && !lessonIds.has(l.nextLessonId))
    err(w, `nextLessonId \`${l.nextLessonId}\` not found`);
}

// Duplicate ordering within (subject, chapter)
{
  const seen = new Map<string, Lesson>();
  for (const l of generatedLessons) {
    const key = `${l.subjectId}/${l.chapterId}/${l.order}`;
    const clash = seen.get(key);
    if (clash) err(`lesson:${l.id}`, `duplicate order ${l.order} shared with \`${clash.id}\``);
    seen.set(key, l);
  }
}

// ---------- Quiz validation ----------
function validateQuestion(q: QuizQuestion, w: string) {
  if (!q.prompt.trim()) err(w, "missing prompt");
  if (q.choices.length < 2) err(w, "quiz question needs at least 2 choices");
  const dupe = new Set<string>();
  q.choices.forEach((c, i) => {
    if (dupe.has(c)) err(w, `duplicate choice text at #${i}`);
    dupe.add(c);
  });
  const type = q.questionType ?? "mcq";
  if (type === "mcq" || type === "true-false") {
    if (q.correctIndex < 0 || q.correctIndex >= q.choices.length)
      err(w, `correctIndex ${q.correctIndex} out of range`);
  }
  if (type === "multi-select") {
    if (!q.correctIndices || q.correctIndices.length === 0)
      err(w, "multi-select requires correctIndices");
    q.correctIndices?.forEach((idx) => {
      if (idx < 0 || idx >= q.choices.length)
        err(w, `correctIndices contains out-of-range ${idx}`);
    });
  }
  if (!q.explanation.trim()) wrn(w, "quiz question missing explanation");
}

for (const q of generatedQuizzes) {
  const w = `quiz:${q.id}`;
  if (!subjectIds.has(q.subjectId)) err(w, `unknown subjectId \`${q.subjectId}\``);
  if (q.chapterId) {
    const ck = `${q.subjectId}/${q.chapterId}`;
    if (!chapterIndex.has(ck)) err(w, `unknown chapter \`${q.chapterId}\``);
  }
  if (q.passPercentage < 0 || q.passPercentage > 100)
    err(w, `passPercentage must be 0–100 (got ${q.passPercentage})`);
  if (q.timeLimitSeconds !== undefined && q.timeLimitSeconds < 0)
    err(w, "timeLimitSeconds cannot be negative");
  if (q.questions.length === 0) err(w, "quiz has no questions");
  const qIds = new Set<string>();
  q.questions.forEach((qq, i) => {
    if (qIds.has(qq.id)) err(w, `duplicate question id \`${qq.id}\``);
    qIds.add(qq.id);
    validateQuestion(qq, `${w} q#${i}(${qq.id})`);
  });
}

// ---------- Report ----------
for (const wn of warn) console.warn(`⚠  ${wn.where}: ${wn.message}`);
if (issues.length === 0) {
  console.log(
    `✅ content OK — ${generatedLessons.length} lesson(s), ${generatedQuizzes.length} quiz(zes), ${warn.length} warning(s)`,
  );
  process.exit(0);
}
console.error(`\n❌ Content validation failed with ${issues.length} error(s):`);
for (const it of issues) console.error(`  • ${it.where}: ${it.message}`);
process.exit(1);
