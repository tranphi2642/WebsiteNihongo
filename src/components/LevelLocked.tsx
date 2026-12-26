"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEFAULT_LEVEL, switchLevelPath, type Level } from "@/lib/levels";

export default function LevelLocked({ level }: { level: Level }) {
  const pathname = usePathname();
  return (
    <div className="panel level-locked">
      <span className="badge">{level.name}</span>
      <h1>{level.name} đang soạn</h1>
      <p>Cấp này chưa có nội dung. Tiến độ {DEFAULT_LEVEL.name} của bạn vẫn được giữ.</p>
      <Link href={switchLevelPath(pathname, DEFAULT_LEVEL)} className="btn primary">Về {DEFAULT_LEVEL.name}</Link>
    </div>
  );
}
