import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getKanji, getVocab } from "@/lib/content";
import KanjiBrowser from "@/components/KanjiBrowser";

export default async function KanjiPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  const [kanji, vocab] = await Promise.all([getKanji(level.name), getVocab(level.name)]);
  return (
    <>
      {/* Wireframe không có tiêu đề lớn; vẫn giữ h1 cho trình đọc màn hình. */}
      <h1 className="sr-only">Kanji {level.name}</h1>
      <KanjiBrowser key={level.id} kanji={kanji} vocab={vocab} />
    </>
  );
}
