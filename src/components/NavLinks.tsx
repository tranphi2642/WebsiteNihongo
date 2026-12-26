"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLevel } from "@/lib/useLevel";

type NavItem = { section: string; label: string; shared?: boolean };

// Cần client component vì usePathname chỉ dùng được ở client; aria-current giúp đọc màn hình và để tô sáng mục hiện tại.
export default function NavLinks({ links }: { links: NavItem[] }) {
  const pathname = usePathname();
  const level = useLevel();
  return (
    <nav aria-label="Điều hướng chính">
      {links.map((l) => {
        const href = l.shared ? l.section : `/${level.id}${l.section}`;
        // Trang chủ (section rỗng) phải khớp chính xác, nếu không mọi trang của cấp đều sáng nó.
        const active = l.section === "" ? pathname === href : pathname.startsWith(href);
        return (
          <Link key={l.section} href={href} aria-current={active ? "page" : undefined}>
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
