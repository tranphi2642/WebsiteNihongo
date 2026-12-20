import { test } from "node:test";
import assert from "node:assert/strict";
import { can, isRole, permissionsOf } from "../src/lib/permissions.ts";
import { ROLES, ROLE_PERMISSIONS, SAMPLE_USERS } from "../src/data/datasample.js";

test("learner không có quyền đặc biệt nào", () => {
  assert.equal(can("learner", "content.read_premium"), false);
  assert.equal(can("learner", "content.write"), false);
  assert.equal(can("learner", "users.manage"), false);
});

test("premium chỉ đọc được nội dung premium", () => {
  assert.equal(can("premium", "content.read_premium"), true);
  assert.equal(can("premium", "content.write"), false);
});

test("editor soạn và duyệt nhưng không xuất bản, không quản lý người dùng", () => {
  assert.equal(can("editor", "content.write"), true);
  assert.equal(can("editor", "content.review"), true);
  assert.equal(can("editor", "content.publish"), false);
  assert.equal(can("editor", "users.manage"), false);
});

test("admin có đủ quyền", () => {
  for (const p of ["content.read_premium", "content.write", "content.review", "content.publish", "users.manage"] as const) {
    assert.equal(can("admin", p), true);
  }
});

test("mặc định từ chối với vai trò lạ, rỗng hoặc thiếu", () => {
  assert.equal(can("superuser", "users.manage"), false);
  assert.equal(can("", "users.manage"), false);
  assert.equal(can(null, "users.manage"), false);
  assert.equal(can(undefined, "users.manage"), false);
  assert.equal(can("__proto__", "users.manage"), false);
  assert.equal(isRole("constructor"), false);
});

test("dữ liệu mẫu nhất quán: mọi vai trò có bảng quyền, mọi người dùng có vai trò hợp lệ, id duy nhất", () => {
  for (const r of ROLES) assert.ok(Array.isArray(ROLE_PERMISSIONS[r]), r);
  for (const u of SAMPLE_USERS) assert.ok(isRole(u.role), u.id);
  assert.equal(new Set(SAMPLE_USERS.map((u) => u.id)).size, SAMPLE_USERS.length);
  assert.equal(permissionsOf("learner").length, 0);
});
