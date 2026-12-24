import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { strokeFile } from "../src/lib/strokes.ts";
import { HIRAGANA, KATAKANA, KANJI } from "../src/data/datasample.js";

const count = (char: string) =>
  (readFileSync(new URL(`../public/kanjivg/${strokeFile(char)}`, import.meta.url), "utf8").match(/<path /g) ?? []).length;

test("mọi kana đều có tệp nét", () => {
  for (const c of [...HIRAGANA.flat(), ...KATAKANA.flat()].filter(Boolean)) assert.ok(count(c) > 0, c);
});

test("số nét của kanji khớp dữ liệu nét", () => {
  for (const k of KANJI) assert.equal(count(k.char), k.strokes, k.char);
});
