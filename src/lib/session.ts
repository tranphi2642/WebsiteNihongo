import { createHmac, timingSafeEqual } from "node:crypto";
import { DEFAULT_LEVEL } from "./levels.ts";

// Phiên đăng nhập là cookie ký HMAC chỉ chứa id người dùng và hạn dùng. Vai trò KHÔNG nằm trong cookie:
// mỗi request tra lại từ nguồn người dùng, nên đổi vai trò hoặc khóa tài khoản có hiệu lực ngay.
// Khi chuyển sang Supabase Auth, file này được thay bằng phiên của Supabase.

export const SESSION_COOKIE = "session";
export const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60;

export type SessionPayload = { uid: string; exp: number };

// Trỏ thẳng trang chủ của cấp: đi qua "/" thì server action không đổi địa chỉ, menu mất mục đang chọn.
export const HOME_PATH = `/${DEFAULT_LEVEL.id}`;

const DEV_SECRET = "dev-only-secret-khong-dung-o-production-0123456789";

export function getSessionSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 32) return secret;
  // Production mà thiếu khóa thì dừng, thay vì lặng lẽ dùng khóa đoán được.
  if (process.env.NODE_ENV === "production") throw new Error("Thiếu SESSION_SECRET (tối thiểu 32 ký tự)");
  return DEV_SECRET;
}

function mac(body: string, secret: string): Buffer {
  return createHmac("sha256", secret).update(body).digest();
}

export function sign(payload: SessionPayload, secret: string): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  return `${body}.${mac(body, secret).toString("base64url")}`;
}

export function verify(token: string, secret: string, nowSeconds = Math.floor(Date.now() / 1000)): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2 || !parts[0] || !parts[1]) return null;
  const [body, given] = parts;
  const expected = mac(body, secret);
  const actual = Buffer.from(given, "base64url");
  // So sánh hằng thời gian để không lộ chữ ký qua thời gian phản hồi.
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return null;
  try {
    const data = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    if (typeof data?.uid !== "string" || typeof data?.exp !== "number" || data.exp <= nowSeconds) return null;
    return { uid: data.uid, exp: data.exp };
  } catch {
    return null;
  }
}

export function createSessionToken(uid: string, secret: string, nowSeconds = Math.floor(Date.now() / 1000)): string {
  return sign({ uid, exp: nowSeconds + SESSION_TTL_SECONDS }, secret);
}

// Chỉ nhận đường dẫn nội bộ cho tham số ?next=, chặn open redirect (//evil.com, /\evil.com, https://...).
export function safeNextPath(next: unknown): string {
  if (typeof next !== "string") return HOME_PATH;
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return HOME_PATH;
  if (/[\u0000-\u001f\u007f]/.test(next)) return HOME_PATH;
  return next;
}
