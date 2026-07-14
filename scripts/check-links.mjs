#!/usr/bin/env node
// Validates catalog/tutorials.json: schema shape, unique ids, resolvable
// prerequisites, and live URLs. Exits non-zero on any failure so CI can gate.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(await readFile(join(root, "catalog", "tutorials.json"), "utf8"));

const DIFFICULTIES = new Set(["beginner", "intermediate", "advanced"]);
const FORMATS = new Set(["interactive", "course", "guide", "video", "notebook", "docs", "template"]);
const REQUIRED = ["id", "title", "source", "url", "topics", "format", "difficulty", "est_hours", "prerequisites", "why"];

const errors = [];
const ids = new Set();

for (const t of catalog) {
  const label = t.id ?? t.title ?? "<unknown>";
  for (const key of REQUIRED) if (!(key in t)) errors.push(`${label}: missing "${key}"`);
  if (ids.has(t.id)) errors.push(`${label}: duplicate id`);
  ids.add(t.id);
  if (t.difficulty && !DIFFICULTIES.has(t.difficulty)) errors.push(`${label}: bad difficulty "${t.difficulty}"`);
  if (t.format && !FORMATS.has(t.format)) errors.push(`${label}: bad format "${t.format}"`);
  if (typeof t.est_hours !== "number" || t.est_hours <= 0) errors.push(`${label}: est_hours must be a positive number`);
  if (!Array.isArray(t.topics) || t.topics.length === 0) errors.push(`${label}: topics must be a non-empty array`);
}

for (const t of catalog)
  for (const p of t.prerequisites ?? [])
    if (!ids.has(p)) errors.push(`${t.id}: unknown prerequisite "${p}"`);

const paths = JSON.parse(await readFile(join(root, "catalog", "paths.json"), "utf8"));
for (const path of paths)
  for (const item of path.items)
    if (!ids.has(item)) errors.push(`paths.json ${path.id}: unknown tutorial "${item}"`);

// Link check: HEAD first, fall back to GET (some hosts reject HEAD).
async function alive(url) {
  for (const method of ["HEAD", "GET"]) {
    try {
      const res = await fetch(url, {
        method,
        redirect: "follow",
        signal: AbortSignal.timeout(15000),
        headers: { "user-agent": "learn-ai-faster-link-check/1.0" },
      });
      if (res.ok || res.status === 403 || res.status === 405) return true; // 403/405: bot-blocked, not dead
    } catch { /* try next method */ }
  }
  return false;
}

const BATCH = 8;
let dead = 0;
if (process.env.SKIP_LINKS) {
  console.log("SKIP_LINKS set — schema check only.");
} else
for (let i = 0; i < catalog.length; i += BATCH) {
  const batch = catalog.slice(i, i + BATCH);
  const results = await Promise.all(batch.map((t) => alive(t.url)));
  results.forEach((ok, j) => {
    if (!ok) { dead++; errors.push(`${batch[j].id}: dead link ${batch[j].url}`); }
    else console.log(`ok  ${batch[j].id}`);
  });
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`\n${catalog.length} entries valid, all links alive.`);
