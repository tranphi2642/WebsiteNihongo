import type { Metadata } from "next";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import { signOut } from "@/app/login/actions";
import { getCurrentUser } from "@/lib/auth";
import { ROLE_LABEL, can } from "@/lib/permissions";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nihongo N5",
  description: "Học tiếng Nhật từ cơ bản: bảng kana và thẻ từ vựng N5. Không liên kết với kỳ thi JLPT.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  // Menu chỉ là gợi ý giao diện; quyền thật vẫn được kiểm tra lại ở từng trang.
  const links = [
    { href: "/", label: "Trang chủ" },
    { href: "/kana", label: "Bảng kana" },
    { href: "/vocab", label: "Từ vựng" },
    { href: "/kanji", label: "Kanji" },
    { href: "/grammar", label: "Ngữ pháp" },
    { href: "/progress", label: "Tiến độ" },
    ...(user && can(user.role, "content.read_premium") ? [{ href: "/premium", label: "Premium" }] : []),
    ...(user && can(user.role, "content.write") ? [{ href: "/editor", label: "Biên tập" }] : []),
    ...(user && can(user.role, "users.manage") ? [{ href: "/admin", label: "Quản trị" }] : []),
  ];
  return (
    <html lang="vi">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">Nihongo N5</Link>
          <NavLinks links={links} />
          <div className="usermenu">
            {user ? (
              <>
                <span>{user.displayName} <span className="badge">{ROLE_LABEL[user.role]}</span></span>
                <form action={signOut}><button type="submit">Đăng xuất</button></form>
              </>
            ) : (
              <Link href="/login" className="btn">Đăng nhập</Link>
            )}
          </div>
        </header>
        <main>{children}</main>
        <footer className="footer">Nội dung tự biên soạn. Không liên kết với kỳ thi JLPT.</footer>
      </body>
    </html>
  );
}
