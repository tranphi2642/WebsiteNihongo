import { getKana } from "@/lib/content";
import KanaBoard from "@/components/KanaBoard";

// Trang server lấy dữ liệu, bảng tương tác (nghe mẫu, đổi bộ chữ) là client component.
export default async function KanaPage({ searchParams }: { searchParams: Promise<{ script?: string; item?: string }> }) {
  const [{ script, item }, kana] = await Promise.all([searchParams, getKana()]);
  return (
    <>
      <h1>Bảng kana</h1>
      <p className="lead">Chọn một ký tự để xem chi tiết và nghe mẫu.</p>
      <KanaBoard key={`${script}:${item}`} kana={kana} initialScript={script === "katakana" ? "katakana" : "hiragana"} initialRomaji={item} />
    </>
  );
}
