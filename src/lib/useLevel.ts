"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_LEVEL, levelFromPath, type Level } from "@/lib/levels";

// Cấp đang xem lấy từ URL; trang dùng chung (vd /kana) coi như cấp mặc định.
export function useLevel(): Level {
  return levelFromPath(usePathname()) ?? DEFAULT_LEVEL;
}
