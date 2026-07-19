#!/usr/bin/env node
// Verifies that the Next.js static export is suitable for GitHub Pages.

import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const outDir = path.join(root, "out");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/cs_prep";
const errors = [];

function fail(message) {
  errors.push(message);
}

async function exists(file) {
  try {
    await fs.access(path.join(root, file));
    return true;
  } catch {
    return false;
  }
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true }).catch(() => []);
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (entry.isFile()) files.push(full);
  }
  return files;
}

function routeFile(route) {
  const clean = route.replace(/^\/+|\/+$/g, "");
  return clean ? path.join(outDir, clean, "index.html") : path.join(outDir, "index.html");
}

async function readContentObjects(kind) {
  const base = path.join(root, "content", kind);
  const files = (await walk(base)).filter(
    (file) => file.endsWith(".ts") && !file.endsWith("index.ts") && !file.includes(`${path.sep}templates${path.sep}`),
  );
  const objects = [];
  for (const file of files) {
    const source = await fs.readFile(file, "utf8");
    const id = source.match(/\bid:\s*"([^"]+)"/)?.[1];
    const subjectId = source.match(/\bsubjectId:\s*"([^"]+)"/)?.[1];
    const chapterId = source.match(/\bchapterId:\s*"([^"]+)"/)?.[1];
    const visibility = source.match(/\bvisibility:\s*"([^"]+)"/)?.[1] ?? "published";
    if (id && subjectId) objects.push({ id, subjectId, chapterId, visibility, file });
  }
  return objects;
}

if (!await exists("out")) fail("out/ does not exist");
if (!await exists("out/index.html")) fail("out/index.html is missing");
if (!await exists("out/_next/static")) fail("out/_next/static is missing");

const subjects = [
  ...(await fs.readFile(path.join(root, "content/subject-categories.ts"), "utf8")).matchAll(
    /\{\s*id:\s*"([^"]+)",\s*name:\s*"[^"]+",\s*status:/g,
  ),
].map((m) => m[1]);
for (const subjectId of subjects.slice(0, 3)) {
  const file = routeFile(`/subjects/${subjectId}/`);
  if (!await fs.access(file).then(() => true).catch(() => false)) {
    fail(`generated subject route missing: ${path.relative(root, file)}`);
  }
}

const lessons = (await readContentObjects("lessons")).filter((item) => item.visibility === "published");
for (const lesson of lessons) {
  const file = routeFile(`/subjects/${lesson.subjectId}/chapters/${lesson.chapterId}/lessons/${lesson.id}/`);
  if (!await fs.access(file).then(() => true).catch(() => false)) {
    fail(`generated lesson route missing: ${path.relative(root, file)}`);
  }
}

const quizzes = (await readContentObjects("quizzes")).filter((item) => item.visibility === "published" && item.chapterId);
for (const quiz of quizzes) {
  const file = routeFile(`/subjects/${quiz.subjectId}/chapters/${quiz.chapterId}/quizzes/${quiz.id}/`);
  if (!await fs.access(file).then(() => true).catch(() => false)) {
    fail(`generated quiz route missing: ${path.relative(root, file)}`);
  }
}

const baseSegment = basePath.replace(/^\/+|\/+$/g, "");
const rootRelativeHrefOrSrc = baseSegment
  ? new RegExp(`(?:href|src)=["']/(?!${baseSegment}(?:/|["'])|#)`)
  : null;
const rootRelativeNextAsset = /(?:href|src)=["']\/_next\//;
const exportFiles = (await walk(outDir)).filter((file) => /\.(html|css|json|txt|xml)$/.test(file));
for (const file of exportFiles) {
  const rel = path.relative(root, file);
  const text = await fs.readFile(file, "utf8");
  if (text.includes("/dsssb-cs-learning")) fail(`${rel} references old /dsssb-cs-learning base path`);
  if (rootRelativeHrefOrSrc?.test(text)) {
    fail(`${rel} contains root-relative href/src without ${basePath}`);
  }
  if (basePath && rootRelativeNextAsset.test(text)) fail(`${rel} references /_next without ${basePath}`);
}

if (errors.length > 0) {
  console.error(`Static export verification failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`static export OK for ${basePath}: ${lessons.length} lesson route(s), ${quizzes.length} quiz route(s)`);
