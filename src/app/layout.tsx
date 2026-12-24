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
    { href: "/kana", label: "Kana và phát âm" },
    { href: "/vocab", label: "Từ vựng" },
    { href: "/kanji", label: "Kanji" },
    { href: "/grammar", label: "Ngữ pháp" },
    { href: "/listening", label: "Nghe" },
    { href: "/mindmap", label: "Mindmap" },
    { href: "/mock-test", label: "Luyện thi" },
  ];
  // Các mục theo vai trò nằm ở khu người dùng (bên phải), không chen vào thanh điều hướng học tập của wireframe.
  const extra = [
    { href: "/progress", label: "Tiến độ" },
    ...(user && can(user.role, "content.read_premium") ? [{ href: "/premium", label: "Premium" }] : []),
    ...(user && can(user.role, "content.write") ? [{ href: "/editor", label: "Biên tập" }] : []),
    ...(user && can(user.role, "users.manage") ? [{ href: "/admin", label: "Quản trị" }] : []),
  ];
  return (
    <html lang="vi">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">日本語 <span>N5</span></Link>
          <NavLinks links={links} />
          <div className="usermenu">
            {extra.map((l) => <Link key={l.href} href={l.href} className="cta-sm">{l.label}</Link>)}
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
        <footer className="footer">Nội dung tự biên soạn. Không liên kết với kỳ thi JLPT.
          {" "}Dữ liệu nét chữ: <a href="https://kanjivg.tagaini.net/">KanjiVG</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>).</footer>
      </body>
    </html>
  );
}
