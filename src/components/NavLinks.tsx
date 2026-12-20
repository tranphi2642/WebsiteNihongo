"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Trang chủ" },
  { href: "/kana", label: "Bảng kana" },
  { href: "/vocab", label: "Từ vựng" },
];

// Cần client component vì usePathname chỉ dùng được ở client; aria-current giúp đọc màn hình và để tô sáng mục hiện tại.
export default function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Điều hướng chính">
      {LINKS.map((l) => {
        const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
        return (
          <Link key={l.href} href={l.href} aria-current={active ? "page" : undefined}>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
