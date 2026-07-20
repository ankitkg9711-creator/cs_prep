#!/usr/bin/env node
// Focused tests for the static content-authoring workflow.

import { spawnSync } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const generatedFiles = [
  "content/generated/lesson-registry.ts",
  "content/generated/quiz-registry.ts",
  "content/generated/content-manifest.ts",
];

function run(command, args) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit" });
  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(" ")} failed with exit code ${result.status}: ${result.error?.message ?? "no error message"}`,
    );
  }
}

async function snapshot() {
  return Object.fromEntries(
    await Promise.all(
      generatedFiles.map(async (file) => [file, await fs.readFile(path.join(root, file), "utf8")]),
    ),
  );
}

const before = await snapshot();
run(process.execPath, ["scripts/generate-content-registry.mjs"]);
const afterFirst = await snapshot();
run(process.execPath, ["scripts/generate-content-registry.mjs"]);
const afterSecond = await snapshot();

for (const file of generatedFiles) {
  if (afterFirst[file] !== afterSecond[file]) {
    throw new Error(`${file} is not deterministic across repeated generation`);
  }
  if (!afterSecond[file].includes("AUTO-GENERATED")) {
    throw new Error(`${file} is missing generated-file header`);
  }
}

run(process.execPath, ["scripts/validate-content.mjs"]);
run(process.execPath, ["--import", "tsx", "scripts/test-curriculum.ts"]);

const lessonRegistry = afterSecond["content/generated/lesson-registry.ts"];
const quizRegistry = afterSecond["content/generated/quiz-registry.ts"];
if (!lessonRegistry.includes("generatedLessons")) throw new Error("lesson registry does not export generatedLessons");
if (!quizRegistry.includes("generatedQuizzes")) throw new Error("quiz registry does not export generatedQuizzes");

const changedFromInitial = generatedFiles.filter((file) => before[file] !== afterSecond[file]);
if (changedFromInitial.length > 0) {
  console.warn(`generated files normalized: ${changedFromInitial.join(", ")}`);
}

console.log("content workflow tests OK");
