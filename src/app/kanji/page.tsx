import { getKanji } from "@/lib/content";
import KanjiBrowser from "@/components/KanjiBrowser";

export default async function KanjiPage() {
  const kanji = await getKanji();
  return (
    <>
      <h1>Kanji N5</h1>
      <p className="lead">Chọn một chữ để xem âm đọc, Hán Việt, số nét và nghe phát âm.</p>
      <KanjiBrowser kanji={kanji} />
    </>
  );
}
