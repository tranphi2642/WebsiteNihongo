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

import { KANJI } from "../src/data/kanji.ts";
import { GRAMMAR } from "../src/data/grammar.ts";

test("kanji: 103 chữ, id và ký tự duy nhất, chỉ N5, đều là draft", () => {
  assert.equal(KANJI.length, 103);
  assert.equal(new Set(KANJI.map((k) => k.id)).size, 103);
  assert.equal(new Set(KANJI.map((k) => k.char)).size, 103);
  for (const k of KANJI) {
    assert.equal([...k.char].length, 1, `${k.id} phải đúng 1 ký tự`);
    assert.ok(k.onyomi && k.meaningVi && k.hanViet, `${k.id} thiếu trường`);
    assert.ok(k.strokes >= 1 && k.strokes <= 30, `${k.id} số nét lạ`);
    assert.equal(k.reviewStatus, "draft");
  }
});

test("ngữ pháp: id duy nhất, đủ trường, ví dụ có kana, bài tập hợp lệ", () => {
  assert.equal(new Set(GRAMMAR.map((g) => g.id)).size, GRAMMAR.length);
  for (const g of GRAMMAR) {
    for (const [key, value] of Object.entries(g)) assert.ok(value.length, `${g.id} thiếu ${key}`);
    for (const e of g.examples) assert.ok(e.ja && e.kana && e.vi, `${g.id} ví dụ thiếu trường`);
    for (const q of g.exercises) {
      assert.equal(q.question.split("＿＿").length, 2, `${g.id} phải có đúng 1 chỗ trống`);
      assert.equal(new Set(q.options).size, 4, `${g.id} cần 4 lựa chọn khác nhau`);
      assert.ok(q.options.includes(q.answer), `${g.id} đáp án không nằm trong lựa chọn`);
      assert.ok(q.vi && q.explain, `${g.id} bài tập thiếu nghĩa hoặc giải thích`);
    }
    assert.equal(g.reviewStatus, "draft");
  }
});

import { filterKanji } from "../src/lib/kanji-filter.ts";
import { pickJapaneseVoice } from "../src/lib/speech.ts";

test("lọc kanji: theo chữ, Hán Việt không dấu, âm Kun; rỗng thì trả hết", () => {
  assert.equal(filterKanji(KANJI, "").length, 103);
  assert.ok(filterKanji(KANJI, "日").some((k) => k.char === "日"));
  assert.ok(filterKanji(KANJI, "nhat").some((k) => k.char === "日"));
  assert.ok(filterKanji(KANJI, "ĐẠI").some((k) => k.char === "大"));
  assert.ok(filterKanji(KANJI, "やま").some((k) => k.char === "山"));
  assert.equal(filterKanji(KANJI, "zzzz").length, 0);
});

test("chọn giọng: ưu tiên ja-JP, chấp nhận ja khác, không có thì undefined", () => {
  assert.deepEqual(pickJapaneseVoice([{ lang: "en-US" }, { lang: "ja_JP" }]), { lang: "ja_JP" });
  assert.deepEqual(pickJapaneseVoice([{ lang: "ja" }]), { lang: "ja" });
  assert.equal(pickJapaneseVoice([{ lang: "vi-VN" }]), undefined);
});

import { addDays, computeStreak, countMastered, dayKey, lastDays, percent } from "../src/lib/progress.ts";

test("tiến độ: dayKey theo giờ địa phương, đúng định dạng", () => {
  assert.equal(dayKey(new Date(2026, 11, 5, 23, 59)), "2026-12-05");
  assert.equal(dayKey(addDays(new Date(2026, 11, 31), 1)), "2027-01-01");
});

test("tiến độ: chuỗi ngày giữ khi hôm nay chưa học, ngắt khi bỏ cách ngày", () => {
  const today = new Date(2026, 11, 21);
  assert.equal(computeStreak({}, today), 0);
  assert.equal(computeStreak({ "2026-12-21": 3, "2026-12-20": 1, "2026-12-19": 2 }, today), 3);
  assert.equal(computeStreak({ "2026-12-20": 1, "2026-12-19": 2 }, today), 2); // hôm nay chưa học vẫn giữ chuỗi
  assert.equal(computeStreak({ "2026-12-21": 1, "2026-12-19": 2 }, today), 1); // hôm qua trống: ngắt
  assert.equal(computeStreak({ "2026-12-19": 2 }, today), 0); // bỏ hai ngày: mất chuỗi
});

test("tiến độ: lastDays đủ 14 ngày, mới nhất ở cuối, mức màu đúng", () => {
  const days = lastDays({ "2026-12-21": 12, "2026-12-20": 4 }, new Date(2026, 11, 21), 14);
  assert.equal(days.length, 14);
  assert.equal(days[13].key, "2026-12-21");
  assert.equal(days[13].level, 2);
  assert.equal(days[12].level, 1);
  assert.equal(days[0].level, 0);
});

test("tiến độ: đếm đã thuộc và phần trăm", () => {
  assert.equal(countMastered(["a", "b", "c"], { a: 3, b: 2, c: 5 }), 2);
  assert.equal(percent(1, 3), 33);
  assert.equal(percent(0, 0), 0);
});

import { vocabSummary } from "../src/lib/progress.ts";

test("tóm tắt từ vựng: mới, cần ôn, đã thuộc", () => {
  assert.deepEqual(vocabSummary(["a", "b", "c", "d"], { b: 0, c: 1, d: 3 }), { fresh: 1, due: 2, mastered: 1 });
});

import { buildRows } from "../src/lib/kana-grid.ts";

test("lưới kana: 10 hàng x 5 cột, ô trống đúng chỗ, đủ 46 ký tự", () => {
  for (const script of ["hiragana", "katakana"] as const) {
    const rows = buildRows(KANA, script);
    assert.equal(rows.length, 10);
    assert.ok(rows.every((r) => r.length === 5));
    assert.equal(rows.flat().filter(Boolean).length, 46);
    assert.equal(rows[7][1], null); // hàng ya, cột i
    assert.equal(rows[9][2]?.romaji, "n");
  }
});
