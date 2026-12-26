import { test } from "node:test";
import assert from "node:assert/strict";
import { SESSION_TTL_SECONDS, createSessionToken, safeNextPath, sign, verify } from "../src/lib/session.ts";

const SECRET = "x".repeat(40);
const NOW = 1_800_000_000;

test("token hợp lệ được chấp nhận", () => {
  const token = createSessionToken("u-admin", SECRET, NOW);
  assert.deepEqual(verify(token, SECRET, NOW + 10), { uid: "u-admin", exp: NOW + SESSION_TTL_SECONDS });
});

test("token hết hạn bị từ chối", () => {
  const token = createSessionToken("u-admin", SECRET, NOW);
  assert.equal(verify(token, SECRET, NOW + SESSION_TTL_SECONDS), null);
});

test("sai khóa bị từ chối", () => {
  const token = createSessionToken("u-admin", SECRET, NOW);
  assert.equal(verify(token, "y".repeat(40), NOW), null);
});

test("sửa nội dung token (đổi uid) làm chữ ký sai", () => {
  const token = createSessionToken("u-learner", SECRET, NOW);
  const [, mac] = token.split(".");
  const forged = Buffer.from(JSON.stringify({ uid: "u-admin", exp: NOW + 999 })).toString("base64url");
  assert.equal(verify(`${forged}.${mac}`, SECRET, NOW), null);
});

test("token sai định dạng bị từ chối, không ném lỗi", () => {
  for (const t of ["", "abc", "a.b.c", ".", "a.", ".b", "%%%.%%%"]) assert.equal(verify(t, SECRET, NOW), null, t);
});

test("payload thiếu trường hoặc sai kiểu bị từ chối dù chữ ký đúng", () => {
  assert.equal(verify(sign({ uid: 1, exp: NOW + 5 } as never, SECRET), SECRET, NOW), null);
  assert.equal(verify(sign({ uid: "a" } as never, SECRET), SECRET, NOW), null);
});

test("safeNextPath chỉ cho đường dẫn nội bộ", () => {
  assert.equal(safeNextPath("/admin"), "/admin");
  assert.equal(safeNextPath("/vocab?x=1"), "/vocab?x=1");
  for (const bad of ["//evil.com", "https://evil.com", "/\\evil.com", "evil", "", null, undefined, 5, "/a\nb"]) {
    assert.equal(safeNextPath(bad), "/n5", String(bad));
  }
});
