import { test } from "node:test";
import assert from "node:assert/strict";
import { makeQuiz } from "../src/lib/kanji-quiz.ts";
import { KANJI, VOCAB } from "../src/data/datasample.js";

test("makeQuiz: 4 lựa chọn không trùng, có đúng đáp án, với mọi chữ", () => {
  for (const k of KANJI) {
    for (const kind of ["reading", "meaning"] as const) {
      const q = makeQuiz(kind, k, KANJI, VOCAB)!;
      assert.equal(new Set(q.options).size, 4);
      assert.ok(q.options.includes(q.answer));
    }
  }
});

test("makeQuiz word: đáp án chứa chữ, phương án nhiễu thì không; thiếu từ thì null", () => {
  const gaku = KANJI.find((k) => k.char === "学")!;
  const q = makeQuiz("word", gaku, KANJI, VOCAB)!;
  assert.deepEqual(q.options.filter((o) => o.includes("学")), [q.answer]);
  assert.equal(makeQuiz("word", gaku, KANJI, []), null);
});
