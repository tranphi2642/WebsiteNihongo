import { test } from "node:test";
import assert from "node:assert/strict";
import { barWidths, countByRole, dayLabels, lastValues, parseRange, pctChange, percent } from "../src/lib/stats-calc.ts";
import { SIMULATED_ACTIVITY, VOCAB } from "../src/data/datasample.js";

test("parseRange chỉ nhận 7, 30, 90; còn lại về 30", () => {
  assert.equal(parseRange("7"), 7);
  assert.equal(parseRange("90"), 90);
  for (const bad of [undefined, null, "", "0", "365", "7; drop", "abc", "-7", "30.5", 7]) assert.equal(parseRange(bad), 30, String(bad));
});

test("countByRole đếm đủ cả vai trò chưa có ai", () => {
  const r = countByRole([{ role: "learner" }, { role: "learner" }, { role: "admin" }, { role: "hacker" }]);
  assert.deepEqual(r, [
    { role: "learner", count: 2 }, { role: "premium", count: 0 }, { role: "editor", count: 0 }, { role: "admin", count: 1 },
  ]);
});

test("pctChange làm tròn và không chia cho 0", () => {
  assert.equal(pctChange(128, 114), 12);
  assert.equal(pctChange(50, 100), -50);
  assert.equal(pctChange(5, 0), null);
  assert.equal(pctChange(0, 0), null);
});

test("lastValues lấy n phần tử cuối, không sửa mảng gốc, n lớn hơn độ dài thì lấy hết", () => {
  const a = [1, 2, 3, 4, 5];
  assert.deepEqual(lastValues(a, 2), [4, 5]);
  assert.deepEqual(lastValues(a, 99), [1, 2, 3, 4, 5]);
  assert.deepEqual(a, [1, 2, 3, 4, 5]);
});

test("dayLabels: n nhãn, kết thúc ở hôm nay theo UTC+7, qua đầu tháng và đầu năm", () => {
  const now = new Date("2026-12-21T05:00:00Z"); // 12:00 ngày 21/12 theo UTC+7
  assert.deepEqual(dayLabels(3, now), ["19/12", "20/12", "21/12"]);
  const lateUtc = new Date("2026-12-20T20:00:00Z"); // đã sang 21/12 theo UTC+7
  assert.equal(dayLabels(1, lateUtc)[0], "21/12");
  assert.deepEqual(dayLabels(3, new Date("2027-01-01T05:00:00Z")), ["30/12", "31/12", "01/01"]);
  assert.equal(dayLabels(90, now).length, 90);
});

test("percent làm tròn", () => assert.equal(percent(0.184), "18%"));

test("barWidths nằm trong 0..100, tất cả bằng 0 không gây NaN", () => {
  assert.deepEqual(barWidths([92, 20, 0]), [100, 22, 0]);
  assert.deepEqual(barWidths([0, 0]), [0, 0]);
  assert.deepEqual(barWidths([]), []);
});

test("dữ liệu mô phỏng: đủ 90 ngày, số dương, id từ hay quên khớp từ vựng", () => {
  assert.equal(SIMULATED_ACTIVITY.dailyReviews.length, 90);
  assert.ok(SIMULATED_ACTIVITY.dailyReviews.every((n: number) => Number.isInteger(n) && n > 0));
  const ids = new Set(VOCAB.map((v: { id: string }) => v.id));
  for (const t of SIMULATED_ACTIVITY.topForgotten) {
    assert.ok(ids.has(t.vocabId), t.vocabId);
    assert.ok(t.forgetRate >= 0 && t.forgetRate <= 1);
  }
});
