#!/usr/bin/env node
/**
 * Build a compact gene-picker search index from existing trio JSON.
 * Copies segment `function` and `homologNote` strings only. Does not invent text.
 */
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const trioDir = path.join(root, "public/data/trios");
const outFile = path.join(root, "public/data/function-search.json");

function takeRows(rows, chunks) {
  if (!Array.isArray(rows)) return;
  for (const row of rows) {
    if (!row || typeof row !== "object") continue;
    if (typeof row.function === "string" && row.function) chunks.push(row.function);
    if (typeof row.homologNote === "string" && row.homologNote) chunks.push(row.homologNote);
  }
}

function trioSearchText(trio) {
  const chunks = [];
  takeRows(trio?.segments, chunks);
  const byPriority = trio?.segmentsByPriority;
  if (byPriority && typeof byPriority === "object") {
    for (const rows of Object.values(byPriority)) takeRows(rows, chunks);
  }
  return chunks.join("\n");
}

const names = (await readdir(trioDir)).filter((name) => name.endsWith(".json")).sort();
const index = {};
for (const name of names) {
  const trioId = name.slice(0, -".json".length);
  const trio = JSON.parse(await readFile(path.join(trioDir, name), "utf8"));
  const text = trioSearchText(trio);
  if (text) index[trioId] = text;
}

await writeFile(outFile, `${JSON.stringify(index)}\n`);
console.log(`Wrote ${Object.keys(index).length} trio search rows to public/data/function-search.json`);
