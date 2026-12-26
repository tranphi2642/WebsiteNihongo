import { test } from "node:test";
import assert from "node:assert/strict";
import { LEVELS, findLevel, levelFromPath, switchLevelPath } from "../src/lib/levels.ts";

test("levels: nhận đúng cấp từ đường dẫn", () => {
  assert.equal(levelFromPath("/n5/grammar")?.name, "N5");
  assert.equal(levelFromPath("/n4")?.name, "N4");
  assert.equal(levelFromPath("/kana"), undefined);
  assert.equal(levelFromPath("/"), undefined);
  assert.equal(findLevel("N5"), undefined);
});

test("levels: đổi cấp vẫn ở lại mục đang học", () => {
  const n4 = findLevel("n4")!;
  assert.equal(switchLevelPath("/n5/grammar", n4), "/n4/grammar");
  assert.equal(switchLevelPath("/n5", n4), "/n4");
  assert.equal(switchLevelPath("/kana", n4), "/kana");
});

test("levels: hiện chỉ N5 mở", () => {
  assert.deepEqual(LEVELS.filter((l) => l.open).map((l) => l.id), ["n5"]);
});
