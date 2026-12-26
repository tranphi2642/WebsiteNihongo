import { test } from "node:test";
import assert from "node:assert/strict";
import { HISTORY_LIMIT, isMindDoc, layoutTree, pushHistory, toSaved } from "../src/lib/mindmap.ts";
import { GRAMMAR, MINDMAP_GRAMMAR_GROUPS, MINDMAP_KANJI_KO } from "../src/data/datasample.js";

test("layoutTree: đủ nút, đủ cạnh, cha nằm giữa các con, không chồng nhau", () => {
  const doc = layoutTree("t", MINDMAP_KANJI_KO);
  assert.equal(doc.nodes.length, 10);
  assert.equal(doc.edges.length, 9);
  assert.equal(new Set(doc.nodes.map((n) => `${n.position.x},${n.position.y}`)).size, doc.nodes.length);
  const [root] = doc.nodes;
  const kids = doc.edges.filter((e) => e.source === root.id).map((e) => doc.nodes.find((n) => n.id === e.target)!.position.y);
  assert.equal(root.position.y, (Math.min(...kids) + Math.max(...kids)) / 2);
});

test("nhóm ngữ pháp: mỗi mẫu xuất hiện đúng một lần", () => {
  assert.deepEqual(MINDMAP_GRAMMAR_GROUPS.flatMap((g) => g.ids).sort(), GRAMMAR.map((g) => g.id).sort());
});

test("lưu và đọc: bỏ trạng thái chọn, từ chối dữ liệu hỏng", () => {
  const doc = layoutTree("t", MINDMAP_KANJI_KO);
  doc.nodes[0].selected = true;
  const saved = JSON.parse(JSON.stringify(toSaved(doc)));
  assert.ok(isMindDoc(saved));
  assert.equal(saved.nodes[0].selected, undefined);
  assert.ok(!isMindDoc({ id: "x", title: "y", nodes: [{}], edges: [] }));
  assert.ok(!isMindDoc(null));
});

test("lịch sử hoàn tác có giới hạn", () => {
  let h: number[] = [];
  for (let i = 0; i <= HISTORY_LIMIT; i++) h = pushHistory(h, i);
  assert.equal(h.length, HISTORY_LIMIT);
  assert.equal(h[0], 1);
});
