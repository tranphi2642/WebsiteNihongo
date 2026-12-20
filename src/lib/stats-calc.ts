import { ROLES } from "../data/datasample.js";

// Các phép tính thuần cho dashboard (không phụ thuộc React hay nguồn dữ liệu) để test được.

export type RangeDays = 7 | 30 | 90;
export const RANGES: RangeDays[] = [7, 30, 90];

// Tham số URL là đầu vào không tin cậy: chỉ nhận đúng 3 giá trị, còn lại về mặc định 30.
export function parseRange(value: unknown): RangeDays {
  const n = typeof value === "string" ? Number(value) : NaN;
  return (RANGES as number[]).includes(n) ? (n as RangeDays) : 30;
}

export function countByRole(users: { role: string }[]): { role: string; count: number }[] {
  return (ROLES as string[]).map((role) => ({ role, count: users.filter((u) => u.role === role).length }));
}

// Phần trăm thay đổi so với kỳ trước; null khi kỳ trước bằng 0 (không chia cho 0).
export function pctChange(current: number, previous: number): number | null {
  if (!previous) return null;
  return Math.round(((current - previous) / previous) * 100);
}

export function lastValues<T>(series: T[], n: number): T[] {
  return n >= series.length ? [...series] : series.slice(series.length - n);
}

// Nhãn dd/mm cho n ngày kết thúc ở hôm nay, theo múi giờ (mặc định UTC+7).
export function dayLabels(n: number, now: Date, offsetMinutes = 420): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getTime() + offsetMinutes * 60_000 - i * 86_400_000);
    out.push(`${String(d.getUTCDate()).padStart(2, "0")}/${String(d.getUTCMonth() + 1).padStart(2, "0")}`);
  }
  return out;
}

export function percent(rate: number): string {
  return `${Math.round(rate * 100)}%`;
}

// Tỷ lệ độ rộng thanh so với giá trị lớn nhất; luôn nằm trong 0..100.
export function barWidths(values: number[]): number[] {
  const max = Math.max(0, ...values);
  return values.map((v) => (max === 0 ? 0 : Math.max(0, Math.min(100, Math.round((v / max) * 100)))));
}
