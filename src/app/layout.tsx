import type { Metadata } from "next";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import LevelLink from "@/components/LevelLink";
import LevelSwitcher from "@/components/LevelSwitcher";
import { getGrammar, getKanji, getListening, getVocab } from "@/lib/content";
import { LEVELS } from "@/lib/levels";
import { signOut } from "@/app/login/actions";
import { getCurrentUser } from "@/lib/auth";
import { ROLE_LABEL, can } from "@/lib/permissions";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nihongo",
  description: "Học tiếng Nhật từ cơ bản: bảng kana, từ vựng, kanji và ngữ pháp. Không liên kết với kỳ thi JLPT.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  // Menu chỉ là gợi ý giao diện; quyền thật vẫn được kiểm tra lại ở từng trang.
  const links = [
    { section: "", label: "Trang chủ" },
    { section: "/kana", label: "Kana và phát âm", shared: true },
    { section: "/vocab", label: "Từ vựng" },
    { section: "/kanji", label: "Kanji" },
    { section: "/grammar", label: "Ngữ pháp" },
    { section: "/listening", label: "Nghe" },
    { section: "/mindmap", label: "Mindmap" },
    { section: "/mock-test", label: "Luyện thi" },
  ];
  // Tóm tắt nội dung mỗi cấp đã mở, đếm từ dữ liệu thật để không phải sửa tay khi thêm bài.
  const summaries = Object.fromEntries(await Promise.all(LEVELS.filter((l) => l.open).map(async (l) => {
    const [kanji, grammar, vocab, listening] = await Promise.all([getKanji(l.name), getGrammar(l.name), getVocab(l.name), getListening(l.name)]);
    return [l.id, `${kanji.length} kanji · ${grammar.length} mẫu ngữ pháp · ${vocab.length} từ · ${listening.length} bài nghe (bản nháp)`];
  })));
  // Các mục theo vai trò nằm ở khu người dùng (bên phải), không chen vào thanh điều hướng học tập của wireframe.
  const extra = [
    ...(user && can(user.role, "content.read_premium") ? [{ href: "/premium", label: "Premium" }] : []),
    ...(user && can(user.role, "content.write") ? [{ href: "/editor", label: "Biên tập" }] : []),
    ...(user && can(user.role, "users.manage") ? [{ href: "/admin", label: "Quản trị" }] : []),
  ];
  return (
    <html lang="vi">
      <body>
        <header className="topbar">
          <div className="brand-group">
            <LevelLink section="" className="brand">日本語</LevelLink>
            <LevelSwitcher summaries={summaries} />
          </div>
          <NavLinks links={links} />
          <div className="usermenu">
            <LevelLink section="/progress" className="cta-sm">Tiến độ</LevelLink>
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
