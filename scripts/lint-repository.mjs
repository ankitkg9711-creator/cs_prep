#!/usr/bin/env node
// Lightweight non-interactive repository lint for this static Next.js app.
// This intentionally avoids `next lint`, which prompts for ESLint setup in CI.

import { promises as fs } from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];
const warnings = [];

async function read(file) {
  return fs.readFile(path.join(root, file), "utf8");
}

async function exists(file) {
  try {
    await fs.access(path.join(root, file));
    return true;
  } catch {
    return false;
  }
}

function fail(where, message) {
  errors.push(`${where}: ${message}`);
}

function warn(where, message) {
  warnings.push(`${where}: ${message}`);
}

const packageJson = JSON.parse(await read("package.json"));
const workflow = await read(".github/workflows/nextjs.yml");
const nextConfig = await read("next.config.mjs");

if (!await exists("package-lock.json")) {
  fail("package-lock.json", "npm is the authoritative package manager, so package-lock.json is required");
}

if (await exists("bun.lock")) {
  warn("bun.lock", "present but not used by CI; npm/package-lock.json is authoritative");
}

if (packageJson.scripts.start === "next start") {
  warn("package.json", "`next start` is not used for GitHub Pages static export");
}

if (packageJson.scripts.build !== "next build") {
  fail("package.json", "`build` should run `next build` so the prebuild lifecycle is honored");
}

for (const script of ["generate:content", "validate:content", "typecheck", "lint", "test", "verify:static-export"]) {
  if (!packageJson.scripts[script]) fail("package.json", `missing script ${script}`);
}

if (!nextConfig.includes('?? "/cs_prep"')) {
  fail("next.config.mjs", "default basePath must be /cs_prep for this repository");
}

if (!nextConfig.includes("output: \"export\"")) {
  fail("next.config.mjs", "must remain a static export");
}

for (const required of ["contents: read", "pages: write", "id-token: write", "npm ci", "npm run build", "actions/upload-pages-artifact@v3", "actions/deploy-pages@v4", "github-pages"]) {
  if (!workflow.includes(required)) fail(".github/workflows/nextjs.yml", `missing ${required}`);
}

if (workflow.includes("npx --no-install next build")) {
  fail(".github/workflows/nextjs.yml", "must not bypass package.json build lifecycle with npx --no-install next build");
}

if (workflow.includes("npm install")) {
  fail(".github/workflows/nextjs.yml", "CI must use npm ci for deterministic installs");
}

const publicAssetFiles = await fs.readdir(path.join(root, "public")).catch(() => []);
if (!publicAssetFiles.includes("favicon.ico")) {
  fail("public", "favicon.ico is missing");
}

for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length > 0) {
  console.error(`Repository lint failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`repository lint OK (${warnings.length} warning(s))`);
