#!/usr/bin/env node
// Scans content/lessons/**/*.ts and content/quizzes/**/*.ts,
// discovers each file's typed export, and generates:
//   content/generated/lesson-registry.ts
//   content/generated/quiz-registry.ts
//   content/generated/content-manifest.ts
//
// Deterministic output — sorted by relative path.
// No runtime fs access; everything becomes static ES imports.

import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const LESSON_DIR = path.join(root, "content", "lessons");
const QUIZ_DIR = path.join(root, "content", "quizzes");
const OUT_DIR = path.join(root, "content", "generated");
const TEMPLATES_DIR = path.join(root, "content", "templates");

const HEADER = `// AUTO-GENERATED — DO NOT EDIT.
// Run \`npm run generate:content\` to regenerate.
// Source: scripts/generate-content-registry.mjs

`;

async function walk(dir) {
  let out = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      // Skip templates & generated folders defensively.
      if (full === TEMPLATES_DIR || full === OUT_DIR) continue;
      out = out.concat(await walk(full));
    } else if (
      e.isFile() &&
      e.name.endsWith(".ts") &&
      !e.name.endsWith(".d.ts") &&
      e.name !== "index.ts"
    ) {
      out.push(full);
    }
  }
  return out;
}

// Find the first `export const <name>: <TypeAnnotation> = {` matching
// the requested type name (Lesson | Quiz).
function findTypedExport(source, typeName) {
  const re = new RegExp(
    `export\\s+const\\s+([a-zA-Z_$][\\w$]*)\\s*:\\s*${typeName}\\b`,
    "g",
  );
  const names = [];
  let m;
  while ((m = re.exec(source)) !== null) names.push(m[1]);
  return names;
}

function toPosix(p) {
  return p.split(path.sep).join("/");
}

async function buildRegistry({ dir, typeName, arrayName, outFile }) {
  const files = (await walk(dir)).sort();
  const imports = [];
  const items = [];
  const seen = new Map(); // exportName -> file
  const problems = [];

  for (const file of files) {
    const src = await fs.readFile(file, "utf8");
    const names = findTypedExport(src, typeName);
    if (names.length === 0) {
      problems.push(`  ${path.relative(root, file)} has no \`export const X: ${typeName}\``);
      continue;
    }
    if (names.length > 1) {
      problems.push(
        `  ${path.relative(root, file)} exports multiple ${typeName} values: ${names.join(", ")} (expected exactly one)`,
      );
      continue;
    }
    const name = names[0];
    if (seen.has(name)) {
      problems.push(
        `  duplicate export name \`${name}\` in ${path.relative(root, file)} and ${path.relative(root, seen.get(name))}`,
      );
      continue;
    }
    seen.set(name, file);
    const rel = toPosix(path.relative(OUT_DIR, file)).replace(/\.ts$/, "");
    imports.push(`import { ${name} } from "${rel}";`);
    items.push(name);
  }

  if (problems.length) {
    throw new Error(
      `Content registry generation failed for ${typeName}:\n${problems.join("\n")}`,
    );
  }

  const body = `${HEADER}import type { ${typeName} } from "../types";
${imports.join("\n")}

export const ${arrayName}: ${typeName}[] = [
  ${items.join(",\n  ")}
];
`;
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.writeFile(outFile, body);
  return { count: items.length };
}

async function buildManifest(lessonCount, quizCount) {
  const body = `${HEADER}// Discovery metadata for tooling / debugging only.
export const contentManifest = {
  generatedBy: "scripts/generate-content-registry.mjs",
  lessonCount: ${lessonCount},
  quizCount: ${quizCount},
} as const;
`;
  await fs.writeFile(path.join(OUT_DIR, "content-manifest.ts"), body);
}

async function main() {
  const lessons = await buildRegistry({
    dir: LESSON_DIR,
    typeName: "Lesson",
    arrayName: "generatedLessons",
    outFile: path.join(OUT_DIR, "lesson-registry.ts"),
  });
  const quizzes = await buildRegistry({
    dir: QUIZ_DIR,
    typeName: "Quiz",
    arrayName: "generatedQuizzes",
    outFile: path.join(OUT_DIR, "quiz-registry.ts"),
  });
  await buildManifest(lessons.count, quizzes.count);
  console.log(
    `[content] generated registries: ${lessons.count} lesson(s), ${quizzes.count} quiz(zes)`,
  );
}

main().catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
