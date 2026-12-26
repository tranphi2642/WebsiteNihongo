"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sampleLoginEnabled } from "@/lib/auth";
import { HOME_PATH, SESSION_COOKIE, SESSION_TTL_SECONDS, createSessionToken, getSessionSecret, safeNextPath } from "@/lib/session";
import { getUserById } from "@/lib/users";

// Server action là endpoint POST ai cũng gọi được: kiểm tra lại mọi đầu vào ở đây, không tin form.
export async function signIn(formData: FormData): Promise<void> {
  if (!sampleLoginEnabled()) redirect("/login");
  const userId = formData.get("userId");
  const user = typeof userId === "string" ? await getUserById(userId) : null;
  if (!user) redirect("/login?error=1");
  (await cookies()).set(SESSION_COOKIE, createSessionToken(user.id, getSessionSecret()), {
    httpOnly: true, // JavaScript phía trình duyệt không đọc được, giảm thiệt hại nếu có XSS
    sameSite: "lax", // chặn gửi kèm cookie từ form của trang khác (CSRF)
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  redirect(safeNextPath(formData.get("next")));
}

export async function signOut(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect(HOME_PATH);
}
