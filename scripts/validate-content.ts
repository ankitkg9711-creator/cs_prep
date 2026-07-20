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
import type { InlineContent, Lesson, LessonBlock, Quiz, QuizQuestion, RichText } from "../content/types";

type Issue = { where: string; message: string };
const issues: Issue[] = [];
const warn: Issue[] = [];

const err = (where: string, message: string) => issues.push({ where, message });
const wrn = (where: string, message: string) => warn.push({ where, message });

function validateSiblingOrders<T extends { id: string; order: number }>(
  records: T[],
  group: (record: T) => string,
  kind: string,
) {
  const seen = new Map<string, T>();
  for (const record of records) {
    if (!Number.isInteger(record.order) || record.order < 0)
      err(`${kind}:${record.id}`, `order must be a non-negative integer (got ${record.order})`);
    const key = `${group(record)}/${record.order}`;
    const clash = seen.get(key);
    if (clash) err(`${kind}:${record.id}`, `duplicate sibling order ${record.order} shared with \`${clash.id}\``);
    seen.set(key, record);
  }
}

// ---------- Taxonomy indexes ----------
const subjectIds = new Set(subjects.map((s) => s.id));
const chapterIndex = new Map<string, (typeof chapters)[number]>();
for (const c of chapters) chapterIndex.set(`${c.subjectId}/${c.id}`, c);
const topicIndex = new Map<string, (typeof topics)[number]>();
for (const t of topics) topicIndex.set(`${t.subjectId}/${t.chapterId}/${t.id}`, t);

validateSiblingOrders(subjects, () => "root", "subject");
validateSiblingOrders(chapters, (chapter) => chapter.subjectId, "chapter");
validateSiblingOrders(topics, (topic) => `${topic.subjectId}/${topic.chapterId}`, "topic");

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

function validateRichText(content: RichText | undefined, where: string) {
  if (content === undefined) {
    err(where, "missing text");
    return;
  }
  if (typeof content === "string") {
    if (!content.trim()) err(where, "empty text");
    scanInlineMath(content, where);
    return;
  }
  if (content.length === 0) {
    err(where, "empty rich text");
    return;
  }
  content.forEach((node, i) => validateInlineNode(node, `${where} inline#${i}`));
}

function validateInlineNode(node: InlineContent, where: string) {
  if (typeof node === "string") {
    scanInlineMath(node, where);
    return;
  }
  switch (node.type) {
    case "text":
      scanInlineMath(node.text, where);
      return;
    case "math":
      validateLatex(node.latex, where);
      return;
    case "bold":
    case "italic":
    case "highlight":
      validateRichText(node.children, where);
      return;
    case "code":
      if (!node.text) err(where, "inline code is empty");
      return;
    case "lesson-link":
      if (!lessonIds.has(node.lessonId))
        err(where, `lesson-link references unknown lesson \`${node.lessonId}\``);
      validateRichText(node.children, where);
      return;
    case "external-link":
      if (!/^https?:\/\//.test(node.href))
        err(where, `external-link href must start with http:// or https://`);
      validateRichText(node.children, where);
      return;
    default: {
      const _exhaustive: never = node;
      err(where, `unknown inline node type: ${(_exhaustive as { type: string }).type}`);
    }
  }
}

// ---------- Block validators ----------
function validateBlock(block: LessonBlock, where: string) {
  switch (block.type) {
    case "paragraph":
      validateRichText(block.text, where);
      return;
    case "heading":
      if (!block.text.trim()) err(where, "empty heading");
      return;
    case "list":
      if (!block.items.length) err(where, "empty list");
      block.items.forEach((it, i) => validateRichText(it, `${where} item#${i}`));
      return;
    case "definition":
      if (!block.term || !block.definition) err(where, "definition missing term or body");
      validateRichText(block.definition, where);
      return;
    case "callout":
      validateRichText(block.text, where);
      return;
    case "highlight":
      validateRichText(block.text, where);
      return;
    case "keyPoints":
    case "summary":
      if (!block.points.length) err(where, `${block.type} block has no points`);
      block.points.forEach((p, i) => validateRichText(p, `${where} point#${i}`));
      return;
    case "steps":
      if (!block.steps.length) err(where, "steps block has no steps");
      block.steps.forEach((step, i) => validateRichText(step.text, `${where} step#${i}`));
      return;
    case "comparison":
      if (block.rows.some((r) => r.length !== block.columns.length))
        err(where, "comparison row/column mismatch");
      block.rows.forEach((row, ri) =>
        row.forEach((cell, ci) => validateRichText(cell, `${where} r${ri}c${ci}`)),
      );
      return;
    case "worked-example":
      if (!block.title || !block.problem) err(where, "worked-example missing title/problem");
      validateRichText(block.problem, `${where} problem`);
      block.steps.forEach((step, i) => validateRichText(step.text, `${where} step#${i}`));
      if (block.finalAnswer) validateRichText(block.finalAnswer, `${where} finalAnswer`);
      return;
    case "common-mistakes":
      if (!block.items.length) err(where, "common-mistakes has no items");
      block.items.forEach((item, i) => {
        validateRichText(item.mistake, `${where} item#${i} mistake`);
        validateRichText(item.correction, `${where} item#${i} correction`);
      });
      return;
    case "exam-pattern":
      if (!block.exam || !block.note) err(where, "exam-pattern missing exam/note");
      validateRichText(block.note, where);
      return;
    case "practice-question": {
      if (!block.prompt) err(where, "practice-question missing prompt");
      if ((block.questionType ?? "mcq") !== "mcq")
        err(where, "practice-question supports only single-select mcq");
      validateRichText(block.prompt, `${where} prompt`);
      const ids = new Set<string>();
      for (const o of block.options) {
        if (ids.has(o.id)) err(where, `duplicate option id \`${o.id}\``);
        ids.add(o.id);
        validateRichText(o.text, `${where} option:${o.id}`);
      }
      const correct = Array.isArray(block.correctAnswer)
        ? block.correctAnswer
        : [block.correctAnswer];
      if (!correct.length) err(where, "practice-question has no correct answer");
      if (correct.length !== 1) err(where, "practice-question must have exactly one correct answer");
      for (const c of correct) {
        if (!ids.has(c)) err(where, `correct answer \`${c}\` not among options`);
      }
      if (block.explanation) validateRichText(block.explanation, `${where} explanation`);
      return;
    }
    case "flashcards":
      if (!block.cards.length) err(where, "flashcards block has no cards");
      block.cards.forEach((card, i) => {
        validateRichText(card.front, `${where} card#${i} front`);
        validateRichText(card.back, `${where} card#${i} back`);
      });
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
      if (block.type === "formula" && block.description)
        validateRichText(block.description, `${where} description`);
      return;
    case "table":
      if (block.rows.some((r) => r.length !== block.headers.length))
        err(where, "table row/header length mismatch");
      block.rows.forEach((r, ri) =>
        r.forEach((c, ci) => validateRichText(c, `${where} r${ri}c${ci}`)),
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
      block.data.groups?.forEach((group, gi) => {
        if (!group.cells.length) err(where, `karnaugh-map group#${gi} has no cells`);
        const seen = new Set<string>();
        for (const cell of group.cells) {
          const key = `${cell.row}:${cell.col}`;
          if (seen.has(key)) err(where, `karnaugh-map group#${gi} repeats cell ${key}`);
          seen.add(key);
          if (cell.row < 0 || cell.row >= rows)
            err(where, `karnaugh-map group#${gi} row ${cell.row} out of bounds`);
          if (cell.col < 0 || cell.col >= cols)
            err(where, `karnaugh-map group#${gi} col ${cell.col} out of bounds`);
        }
        if (group.cells.length > 0 && (group.cells.length & (group.cells.length - 1)) !== 0)
          err(where, `karnaugh-map group#${gi} size must be a power of two`);
      });
      return;
    }
    case "number-system-conversion":
      if (!block.input || !block.result) err(where, "number-system-conversion missing values");
      block.steps.forEach((step, i) => validateRichText(step, `${where} step#${i}`));
      return;
    case "binary-arithmetic":
      if (!block.operands.length || !block.result)
        err(where, "binary-arithmetic missing operands or result");
      block.steps?.forEach((step, i) => validateRichText(step, `${where} step#${i}`));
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
}

// Lesson order is chapter-wide (not global and not topic-local).
validateSiblingOrders(generatedLessons, (lesson) => `${lesson.subjectId}/${lesson.chapterId}`, "lesson");

// ---------- Quiz validation ----------
function validateQuestion(q: QuizQuestion, w: string) {
  validateRichText(q.prompt, `${w} prompt`);
  if (q.choices.length < 2) err(w, "quiz question needs at least 2 choices");
  const dupe = new Set<string>();
  q.choices.forEach((c, i) => {
    const key = typeof c === "string" ? c : JSON.stringify(c);
    if (dupe.has(key)) err(w, `duplicate choice text at #${i}`);
    dupe.add(key);
    validateRichText(c, `${w} choice#${i}`);
  });
  const type = q.questionType ?? "mcq";
  if (type !== "mcq") err(w, "only single-select mcq questions are supported");
  if (q.correctIndex < 0 || q.correctIndex >= q.choices.length)
    err(w, `correctIndex ${q.correctIndex} out of range`);
  validateRichText(q.explanation, `${w} explanation`);
}

for (const q of generatedQuizzes) {
  const w = `quiz:${q.id}`;
  const visibility = q.visibility ?? "published";
  if (!subjectIds.has(q.subjectId)) err(w, `unknown subjectId \`${q.subjectId}\``);
  if (q.chapterId) {
    const ck = `${q.subjectId}/${q.chapterId}`;
    if (!chapterIndex.has(ck)) err(w, `unknown chapter \`${q.chapterId}\``);
  }
  if (q.topicId) {
    if (!q.chapterId) err(w, "topic quiz requires chapterId");
    else if (!topicIndex.has(`${q.subjectId}/${q.chapterId}/${q.topicId}`))
      err(w, `unknown topic \`${q.topicId}\` in chapter \`${q.chapterId}\``);
  }
  if (q.passPercentage < 0 || q.passPercentage > 100)
    err(w, `passPercentage must be 0–100 (got ${q.passPercentage})`);
  if (q.timeLimitSeconds !== undefined && q.timeLimitSeconds < 0)
    err(w, "timeLimitSeconds cannot be negative");
  if (q.questions.length === 0 && visibility === "published")
    err(w, "published quiz has no questions");
  const qIds = new Set<string>();
  q.questions.forEach((qq, i) => {
    if (qIds.has(qq.id)) err(w, `duplicate question id \`${qq.id}\``);
    qIds.add(qq.id);
    validateQuestion(qq, `${w} q#${i}(${qq.id})`);
  });
}

// A topic has at most one final quiz, just as a chapter has at most one final quiz.
{
  const seen = new Map<string, Quiz>();
  for (const q of generatedQuizzes) {
    if (!q.chapterId || !q.topicId) continue;
    const key = `${q.subjectId}/${q.chapterId}/${q.topicId}`;
    const clash = seen.get(key);
    if (clash) err(`quiz:${q.id}`, `topic quiz conflicts with \`${clash.id}\``);
    seen.set(key, q);
  }
}

// A chapter has at most one chapter quiz. This keeps the canonical position
// after the final lesson unambiguous.
{
  const seen = new Map<string, Quiz>();
  for (const q of generatedQuizzes) {
    if (!q.chapterId || q.topicId) continue;
    const key = `${q.subjectId}/${q.chapterId}`;
    const clash = seen.get(key);
    if (clash) err(`quiz:${q.id}`, `chapter quiz conflicts with \`${clash.id}\``);
    seen.set(key, q);
  }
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
