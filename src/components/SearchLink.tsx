"use client";

import Link from "next/link";
import { useLevel } from "@/lib/useLevel";

export default function SearchLink() {
  const level = useLevel();
  return (
    <Link href={`/${level.id}/search`} className="btn icon-btn" aria-label="Tìm kiếm" title="Tìm kiếm">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />
      </svg>
    </Link>
  );
}
