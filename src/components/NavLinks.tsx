"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";


// Cần client component vì usePathname chỉ dùng được ở client; aria-current giúp đọc màn hình và để tô sáng mục hiện tại.
export default function NavLinks({ links }: { links: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Điều hướng chính">
      {links.map((l) => {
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
