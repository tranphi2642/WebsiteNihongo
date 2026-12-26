"use client";

import Link from "next/link";
import { useLevel } from "@/lib/useLevel";

// Link vào một mục học của cấp đang xem. section "" là trang chủ của cấp.
export default function LevelLink({ section, className, children }: { section: string; className?: string; children: React.ReactNode }) {
  const level = useLevel();
  return <Link href={`/${level.id}${section}`} className={className}>{children}</Link>;
}
