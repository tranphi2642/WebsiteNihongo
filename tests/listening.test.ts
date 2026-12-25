import { test } from "node:test";
import assert from "node:assert/strict";
import { isDictationCorrect, segments, toJa, toKana } from "../src/lib/listening.ts";
import { LISTENING } from "../src/data/datasample.js";

test("furigana: một chuỗi sinh ra bản gốc và bản kana", () => {
  const t = "{駅|えき}はどこですか。";
  assert.deepEqual(segments(t)[0], { base: "駅", ruby: "えき" });
  assert.equal(toJa(t), "駅はどこですか。");
  assert.equal(toKana(t), "えきはどこですか。");
});

test("chép chính tả: bỏ qua dấu câu, nhận cả kanji và kana", () => {
  const t = "すみません、{駅|えき}はどこですか。";
  assert.ok(isDictationCorrect("すみません 駅はどこですか", t));
  assert.ok(isDictationCorrect("すみません、えきはどこですか。", t));
  assert.ok(!isDictationCorrect("えきはどこですか", t));
  assert.ok(!isDictationCorrect("。", t));
});

test("bài nghe: id duy nhất, furigana đúng cú pháp, câu hỏi hợp lệ", () => {
  assert.equal(new Set(LISTENING.map((l) => l.id)).size, LISTENING.length);
  for (const l of LISTENING) {
    for (const line of l.lines) {
      assert.ok(line.speaker && line.vi, l.id);
      assert.doesNotMatch(toKana(line.text), /[{}|\p{Script=Han}]/u, `${l.id}: ${line.text}`);
    }
    for (const q of l.questions) {
      assert.equal(new Set(q.options).size, 4, l.id);
      assert.ok(q.options.includes(q.answer) && q.explain, l.id);
    }
  }
});
