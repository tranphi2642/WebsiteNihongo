import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { can, type Permission } from "@/lib/permissions";
import { SESSION_COOKIE, getSessionSecret, verify } from "@/lib/session";
import { getUserById, type AppUser } from "@/lib/users";

// Lớp truy cập dữ liệu (Data Access Layer): MỌI trang/action cần đăng nhập đều đi qua đây.
// Middleware chỉ chuyển hướng sớm cho tiện; ranh giới bảo mật thật nằm ở các hàm này
// (OWASP và Next.js đều nói middleware không được là lớp phòng thủ duy nhất).

export async function getCurrentUser(): Promise<AppUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = verify(token, getSessionSecret());
  return session ? getUserById(session.uid) : null;
}

export async function requireUser(nextPath = "/"): Promise<AppUser> {
  const user = await getCurrentUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(nextPath)}`);
  return user;
}

export async function requirePermission(permission: Permission, nextPath = "/"): Promise<AppUser> {
  const user = await requireUser(nextPath);
  if (!can(user.role, permission)) redirect("/forbidden");
  return user;
}

// Đăng nhập thử bằng tài khoản mẫu chỉ bật ở môi trường phát triển, hoặc khi bật cờ rõ ràng.
export function sampleLoginEnabled(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ALLOW_SAMPLE_LOGIN === "true";
}
