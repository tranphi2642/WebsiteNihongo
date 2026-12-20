import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Học tiếng Nhật N5</h1>
      <p className="lead">Bắt đầu từ bảng chữ cái, rồi ôn từ vựng bằng thẻ lặp lại ngắt quãng.</p>
      <div className="home-links">
        <Link href="/kana"><strong>Bảng kana</strong><br />Hiragana và katakana, bấm để nghe mẫu.</Link>
        <Link href="/vocab"><strong>Thẻ từ vựng</strong><br />Ôn 20 từ N5 đầu tiên.</Link>
      </div>
    </>
  );
}
