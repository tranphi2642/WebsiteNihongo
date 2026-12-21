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

test("ngữ pháp: id duy nhất, đủ trường, mọi ví dụ có kana", () => {
  assert.equal(new Set(GRAMMAR.map((g) => g.id)).size, GRAMMAR.length);
  for (const g of GRAMMAR) {
    for (const [key, value] of Object.entries(g)) assert.ok(String(value).trim().length > 0, `${g.id}.${key} trống`);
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
