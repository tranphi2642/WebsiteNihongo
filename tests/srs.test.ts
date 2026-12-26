import { test } from "node:test";
import assert from "node:assert/strict";
import { buildQueue, nextBox, ratingHint, reinsertPosition, review } from "../src/lib/srs.ts";

test("nextBox: Quên về 0, Khó giữ tối thiểu 1, Tốt +1, Dễ +2, trần là 5", () => {
  assert.equal(nextBox(3, 1), 0);
  assert.equal(nextBox(0, 2), 1);
  assert.equal(nextBox(2, 2), 2);
  assert.equal(nextBox(2, 3), 3);
  assert.equal(nextBox(5, 3), 5);
  assert.equal(nextBox(4, 4), 5);
});

test("reinsertPosition: Quên sau 2 thẻ, Khó sau 5 thẻ, đã thuộc thì rời lượt", () => {
  assert.equal(reinsertPosition(1, 10, 0), 2);
  assert.equal(reinsertPosition(1, 1, 0), 1);
  assert.equal(reinsertPosition(2, 10, 1), 5);
  assert.equal(reinsertPosition(3, 10, 3), null);
  assert.equal(reinsertPosition(4, 10, 2), 8);
});

test("buildQueue: bỏ thẻ đã thuộc, hộp thấp trước, giữ thứ tự gốc khi bằng hộp", () => {
  assert.deepEqual(buildQueue(["a", "b", "c", "d"], { a: 3, b: 1 }), ["c", "d", "b"]);
});

test("review: Quên đưa thẻ đầu về sau 2 thẻ và đặt hộp 0", () => {
  const r = review(["a", "b", "c", "d"], { a: 2 }, 1);
  assert.deepEqual(r.queue, ["b", "c", "a", "d"]);
  assert.equal(r.boxes.a, 0);
});

test("review: Dễ ở hộp 1 lên hộp 3 và rời lượt ôn", () => {
  const r = review(["a", "b", "c"], { a: 1 }, 4);
  assert.deepEqual(r.queue, ["b", "c"]);
  assert.equal(r.boxes.a, 3);
});

test("review: hàng đợi rỗng không đổi", () => {
  const r = review([], {}, 3);
  assert.deepEqual(r.queue, []);
});

test("review: không sửa đối tượng đầu vào", () => {
  const queue = ["a", "b"];
  const boxes = { a: 0 };
  review(queue, boxes, 3);
  assert.deepEqual(queue, ["a", "b"]);
  assert.deepEqual(boxes, { a: 0 });
});

test("ratingHint: khớp vị trí chèn lại của review", () => {
  assert.equal(ratingHint(1, 11, 0), "sau 2 thẻ");
  assert.equal(ratingHint(3, 11, 2), "xong lượt này");
  assert.equal(ratingHint(1, 1, 0), "gặp lại ngay");
});

import { withoutIds } from "../src/lib/srs.ts";

test("withoutIds: chỉ xoá tiến độ của nhóm thẻ được chọn", () => {
  assert.deepEqual(withoutIds({ "n5-001": 3, "n4-001": 2 }, ["n5-001"]), { "n4-001": 2 });
});
