import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { measure } from "./trim-tool-output.mjs";

test("the numbers shown in the lesson match a fresh computation", () => {
  const committed = JSON.parse(readFileSync(new URL("results.json", import.meta.url), "utf8"));
  assert.deepEqual(measure(), committed);
});

test("each trimming step removes tokens", () => {
  const [raw, fields, truncated] = measure();
  assert.ok(raw.tokens > fields.tokens && fields.tokens > truncated.tokens);
});
