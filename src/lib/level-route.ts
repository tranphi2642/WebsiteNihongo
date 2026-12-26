import { notFound } from "next/navigation";
import { findLevel, type Level } from "@/lib/levels";

export type LevelParams = { params: Promise<{ level: string }> };
export type ItemParams = { searchParams: Promise<{ item?: string }> };

// Trang và layout chạy song song nên trang nào cũng tự kiểm tra, không dựa vào layout.
export async function requireLevel(params: LevelParams["params"]): Promise<Level> {
  return findLevel((await params).level) ?? notFound();
}
