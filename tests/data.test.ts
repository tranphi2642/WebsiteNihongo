import { test } from "node:test";
import assert from "node:assert/strict";
import { HIRAGANA, KATAKANA, KANA } from "../src/data/kana.ts";
import { VOCAB } from "../src/data/vocab.ts";

test("kana: đủ 46 ký tự mỗi bộ, không trùng", () => {
  const hira = KANA.filter((k) => k.script === "hiragana");
  const kata = KANA.filter((k) => k.script === "katakana");
  assert.equal(hira.length, 46);
  assert.equal(kata.length, 46);
  assert.equal(new Set(KANA.map((k) => k.script + k.char)).size, 92);
});

test("kana: hiragana và katakana cùng vị trí ô, cùng cách đọc", () => {
  assert.equal(HIRAGANA.length, KATAKANA.length);
  HIRAGANA.forEach((row, r) => {
    row.forEach((c, i) => assert.equal(c === "", KATAKANA[r][i] === ""));
  });
  const hiraRomaji = KANA.filter((k) => k.script === "hiragana").map((k) => k.romaji);
  const kataRomaji = KANA.filter((k) => k.script === "katakana").map((k) => k.romaji);
  assert.deepEqual(hiraRomaji, kataRomaji);
});

test("vocab: id duy nhất và đủ trường bắt buộc", () => {
  assert.equal(new Set(VOCAB.map((v) => v.id)).size, VOCAB.length);
  for (const v of VOCAB) {
    for (const [key, value] of Object.entries(v)) {
      assert.ok(value.trim().length > 0, `${v.id}.${key} đang trống`);
    }
  }
});
