import type { Metadata } from "next";
import Link from "next/link";
import NavLinks from "@/components/NavLinks";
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
          <NavLinks />
        </header>
        <main>{children}</main>
        <footer className="footer">Nội dung tự biên soạn. Không liên kết với kỳ thi JLPT.</footer>
      </body>
    </html>
  );
}
