import { test } from "node:test";
import assert from "node:assert/strict";
import { levelSkills, overallPercent } from "../src/lib/progress.ts";

const ids = { vocab: ["v1", "v2"], kanji: ["k1"], grammar: ["g1"], listening: ["l1"] };

test("tính đủ bốn kỹ năng và bỏ qua id của cấp khác", () => {
  const skills = levelSkills(ids, { boxes: { v1: 3, v2: 1 }, kanji: ["k1", "khac"], grammar: ["g1"], listened: [] });
  assert.deepEqual(skills.map((s) => [s.key, s.done, s.total]), [["vocab", 1, 2], ["kanji", 1, 1], ["grammar", 1, 1], ["listening", 0, 1]]);
  assert.equal(overallPercent(skills), 60);
});
