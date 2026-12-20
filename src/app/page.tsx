import Link from "next/link";
import { getKana, getVocab } from "@/lib/content";

export default async function Home() {
  const [kana, vocab] = await Promise.all([getKana(), getVocab()]);
  return (
    <>
      <section className="hero">
        <h1>Học tiếng Nhật N5</h1>
        <p className="lead">Bắt đầu từ bảng chữ cái, rồi ôn từ vựng bằng thẻ lặp lại ngắt quãng.</p>
        <div className="row">
          <Link href="/kana" className="btn primary">Học bảng kana</Link>
          <Link href="/vocab" className="btn">Ôn từ vựng</Link>
        </div>
      </section>
      <div className="home-links">
        <Link href="/kana"><strong>Bảng kana</strong><br />{kana.length} ký tự hiragana và katakana, bấm để nghe mẫu.</Link>
        <Link href="/vocab"><strong>Thẻ từ vựng</strong><br />{vocab.length} từ N5 kèm câu ví dụ, có danh sách tra cứu.</Link>
      </div>
    </>
  );
}
