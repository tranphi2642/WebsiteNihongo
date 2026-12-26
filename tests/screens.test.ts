import { test } from "node:test";
import assert from "node:assert/strict";
import { addRating, formatDuration, newSession } from "../src/lib/review-session.ts";
import { makeKanaQuiz } from "../src/lib/kana-quiz.ts";
import { duplicateDoc, emptyDoc, mainKind, makeData, makeNode } from "../src/lib/mindmap.ts";
import { normalizeText, search, type SearchEntry } from "../src/lib/search.ts";
import { pickId } from "../src/lib/pick.ts";

test("phiên ôn: mỗi từ chỉ tính mới hoặc ôn lại một lần", () => {
  let s = addRating(newSession(0), "a", 1, true);
  s = addRating(s, "a", 3, false);
  s = addRating(s, "b", 3, false);
  assert.deepEqual([s.learned, s.reviewed, s.forgotten], [["a"], ["b"], ["a"]]);
  assert.deepEqual(s.ratings, { 1: 1, 2: 0, 3: 2, 4: 0 });
  assert.equal(formatDuration(65_000), "1:05");
});

test("kiểm tra kana: đúng một hàng, 4 lựa chọn khác nhau, có đáp án", () => {
  const kana = ["a", "i", "u", "ka", "ki"].map((r, i) => ({ script: "hiragana" as const, char: "あいうかき"[i], romaji: r, rowGroup: i < 3 ? "a" : "k", col: 0 }));
  const quiz = makeKanaQuiz(kana, "hiragana", "i");
  assert.deepEqual(quiz.map((q) => q.answer).sort(), ["a", "i", "u"]);
  for (const q of quiz) {
    assert.equal(new Set(q.options).size, 4);
    assert.ok(q.options.includes(q.answer));
  }
});

test("mindmap: loại chính và nhân bản", () => {
  const doc = { ...emptyDoc(), title: "A", nodes: [makeNode(makeData("note", "x"), { x: 0, y: 0 }), makeNode(makeData("kanji", "子"), { x: 1, y: 1 })] };
  assert.equal(mainKind(doc), "kanji");
  assert.equal(mainKind(emptyDoc()), "note");
  const copy = duplicateDoc(doc);
  assert.notEqual(copy.id, doc.id);
  assert.equal(copy.title, "A (bản sao)");
});

test("tìm kiếm: bỏ dấu tiếng Việt, giữ dakuten, katakana khớp hiragana", () => {
  assert.equal(normalizeText("Đi Học"), "di hoc");
  assert.equal(normalizeText("ガク"), "がく");
  assert.notEqual(normalizeText("が"), normalizeText("か"));
  const e = (title: string, keys: string[]): SearchEntry => ({ kind: "vocab", id: title, title, sub: "", meaning: "", keys });
  const entries = [e("中学校", ["ちゅうがっこう"]), e("学校", ["がっこう", "gakkou", "trường học"])];
  assert.deepEqual(search(entries, "がっこう").map((x) => x.title), ["学校", "中学校"]);
  assert.equal(search(entries, "truong").length, 1);
  assert.equal(search(entries, " ").length, 0);
});

test("pickId: khớp id hoặc chữ, không thấy thì lấy mục đầu", () => {
  const items = [{ id: "1", t: "a" }, { id: "2", t: "b" }];
  assert.equal(pickId(items, "b", (x) => x.t), "2");
  assert.equal(pickId(items, "2", (x) => x.t), "2");
  assert.equal(pickId(items, "z", (x) => x.t), "1");
});
