#!/usr/bin/env node
// Build-time content validation. Runs after registry generation.
// Usage: node scripts/validate-content.mjs
//
// Uses `tsx` to import the TypeScript content graph directly.

import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const result = spawnSync(
  "node",
  [
    "--import",
    "tsx",
    path.join(__dirname, "validate-content.ts"),
  ],
  { stdio: "inherit", cwd: root },
);

process.exit(result.status ?? 1);
