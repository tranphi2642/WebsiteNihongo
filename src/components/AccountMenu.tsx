"use client";

import Link from "next/link";
import { signOut } from "@/app/login/actions";
import { useLevel } from "@/lib/useLevel";

const PANEL_ID = "account-panel";
type Item = { href: string; label: string };

// Gom mọi mục cá nhân vào một nút để thanh điều hướng học không bị đẩy mất.
// Dùng Popover API giống bảng chọn cấp độ: trình duyệt lo Esc, bấm ra ngoài và trả focus.
export default function AccountMenu({ name, role, links }: { name: string | null; role: string | null; links: Item[] }) {
  const level = useLevel();
  const close = () => document.getElementById(PANEL_ID)?.hidePopover();
  const items = [{ href: `/${level.id}/progress`, label: "Tiến độ" }, ...links];

  return (
    <>
      <button type="button" className="account-btn" popoverTarget={PANEL_ID}>
        <span className="account-name">{name ?? "Menu"}</span> ▾
      </button>
      <div id={PANEL_ID} popover="auto" className="panel account-panel">
        {name && <div className="account-head"><b>{name}</b> <span className="badge">{role}</span></div>}
        {items.map((l) => <Link key={l.href} href={l.href} onClick={close}>{l.label}</Link>)}
        {name && <form action={signOut}><button type="submit">Đăng xuất</button></form>}
      </div>
    </>
  );
}
