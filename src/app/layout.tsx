import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nihongo N5",
  description: "Học tiếng Nhật từ cơ bản: bảng kana và thẻ từ vựng N5. Không liên kết với kỳ thi JLPT.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>
        <header className="topbar">
          <Link href="/" className="brand">Nihongo N5</Link>
          <nav>
            <Link href="/kana">Bảng kana</Link>
            <Link href="/vocab">Thẻ từ vựng</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer">Nội dung tự biên soạn. Không liên kết với kỳ thi JLPT.</footer>
      </body>
    </html>
  );
}
