import { getKanji, getVocab } from "@/lib/content";
import KanjiBrowser from "@/components/KanjiBrowser";

export default async function KanjiPage() {
  const [kanji, vocab] = await Promise.all([getKanji(), getVocab()]);
  return (
    <>
      {/* Wireframe không có tiêu đề lớn; vẫn giữ h1 cho trình đọc màn hình. */}
      <h1 className="sr-only">Kanji N5</h1>
      <KanjiBrowser kanji={kanji} vocab={vocab} />
    </>
  );
}
