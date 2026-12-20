import { SAMPLE_USERS } from "@/data/datasample.js";
import { isRole, type Role } from "@/lib/permissions";

export type AppUser = { id: string; email: string; displayName: string; role: Role };

// Nguồn người dùng duy nhất. Hiện đọc datasample.js; khi nối Supabase sẽ đọc auth.users + user_roles ở đây.
function toUser(u: { id: string; email: string; displayName: string; role: string }): AppUser | null {
  return isRole(u.role) ? { id: u.id, email: u.email, displayName: u.displayName, role: u.role } : null;
}

export async function listUsers(): Promise<AppUser[]> {
  return SAMPLE_USERS.map(toUser).filter((u): u is AppUser => u !== null);
}

export async function getUserById(id: string): Promise<AppUser | null> {
  const found = SAMPLE_USERS.find((u) => u.id === id);
  return found ? toUser(found) : null;
}
