import { getKana } from "@/lib/content";
import KanaBoard from "@/components/KanaBoard";

// Trang server lấy dữ liệu, bảng tương tác (nghe mẫu, đổi bộ chữ) là client component.
export const revalidate = 3600;

export default async function KanaPage() {
  const kana = await getKana();
  return (
    <>
      <h1>Bảng kana</h1>
      <p className="lead">Bấm vào một ký tự để nghe phát âm mẫu.</p>
      <KanaBoard kana={kana} />
    </>
  );
}
