import Link from "next/link";
import { getGrammar, getKana, getKanji, getVocab } from "@/lib/content";

export default async function Home() {
  const [kana, vocab, kanji, grammar] = await Promise.all([getKana(), getVocab(), getKanji(), getGrammar()]);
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
        <Link href="/kanji"><strong>Kanji</strong><br />{kanji.length} chữ N5, xem âm đọc, Hán Việt, nghe phát âm.</Link>
        <Link href="/grammar"><strong>Ngữ pháp</strong><br />{grammar.length} mẫu câu cơ bản kèm ví dụ để nghe.</Link>
        <Link href="/progress"><strong>Tiến độ</strong><br />Chuỗi ngày học và số mục đã thuộc.</Link>
      </div>
    </>
  );
}
