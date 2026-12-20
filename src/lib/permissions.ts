import { ROLE_PERMISSIONS, ROLES } from "../data/datasample.js";

export type Role = "learner" | "premium" | "editor" | "admin";
export type Permission =
  | "content.read_premium"
  | "content.write"
  | "content.review"
  | "content.publish"
  | "users.manage";

export const ROLE_LABEL: Record<Role, string> = {
  learner: "Học viên",
  premium: "Premium",
  editor: "Biên tập/duyệt",
  admin: "Quản trị",
};

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as string[]).includes(value);
}

export function permissionsOf(role: Role): Permission[] {
  return (ROLE_PERMISSIONS[role] ?? []) as Permission[];
}

// Mặc định từ chối: vai trò lạ hoặc thiếu quyền đều trả false.
export function can(role: string | null | undefined, permission: Permission): boolean {
  if (!isRole(role)) return false;
  return permissionsOf(role).includes(permission);
}
