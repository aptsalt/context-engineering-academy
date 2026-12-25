// Measures how many tokens two trimming steps remove from one tool result.
// Run: npm run measure            (prints the table)
//      npm run measure -- --write (also updates results.json, used by the lesson)
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { countTokens } from "gpt-tokenizer/encoding/o200k_base";

const here = (name) => new URL(name, import.meta.url);

export function measure() {
  const { orders } = JSON.parse(readFileSync(here("orders.fixture.json"), "utf8"));
  const pick = ({ id, status, total_cents, created_at }) => ({ id, status, total_cents, created_at });

  const variants = [
    ["Raw tool result (all 50 orders, all fields)", { orders }],
    ["Keep only 4 fields", { orders: orders.map(pick) }],
    ["Keep 4 fields, first 5 orders plus a total count", { total: orders.length, orders: orders.slice(0, 5).map(pick) }],
  ];

  const raw = countTokens(JSON.stringify(variants[0][1]));
  return variants.map(([label, value]) => {
    const tokens = countTokens(JSON.stringify(value));
    return { label, tokens, percentOfRaw: Math.round((tokens / raw) * 1000) / 10 };
  });
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const rows = measure();
  for (const row of rows) console.log(`${String(row.tokens).padStart(6)} tokens  ${String(row.percentOfRaw).padStart(5)}%  ${row.label}`);
  if (process.argv.includes("--write")) writeFileSync(here("results.json"), JSON.stringify(rows, null, 2) + "\n");
}
