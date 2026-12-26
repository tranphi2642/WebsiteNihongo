"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LEVEL, switchLevelPath, type Level } from "@/lib/levels";
import StateCard from "./StateCard";

export default function LevelLocked({ level }: { level: Level }) {
  const pathname = usePathname();
  return (
    <StateCard icon={level.name} title={`${level.name} đang soạn`}>
      <p>Cấp này chưa có nội dung. Tiến độ {DEFAULT_LEVEL.name} của bạn vẫn được giữ.</p>
      <Link href={switchLevelPath(pathname, DEFAULT_LEVEL)} className="btn primary">Về {DEFAULT_LEVEL.name}</Link>
    </StateCard>
  );
}
