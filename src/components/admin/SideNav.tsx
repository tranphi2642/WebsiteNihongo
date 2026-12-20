"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin/dashboard", label: "Tổng quan" },
  { href: "/admin/dashboard/users", label: "Người dùng" },
  { href: "/admin/dashboard/content", label: "Nội dung" },
  { href: "/admin/dashboard/activity", label: "Hoạt động học", sim: true },
];

export default function SideNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Mục thống kê" className="side">
      <ul>
        {ITEMS.map((i) => {
          const active = pathname === i.href;
          return (
            <li key={i.href}>
              <Link href={i.href} aria-current={active ? "page" : undefined}>
                {i.label} {i.sim && <span className="badge sim">Mô phỏng</span>}
              </Link>
            </li>
          );
        })}
        {/* Chưa có dữ liệu thu phí: hiện mờ, không phải liên kết. */}
        <li><span className="side-disabled" aria-disabled="true">Gói và doanh thu <span className="badge later">Sau</span></span></li>
      </ul>
    </nav>
  );
}
