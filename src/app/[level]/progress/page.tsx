import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getKanji, getVocab } from "@/lib/content";
import ProgressView from "@/components/ProgressView";

export default async function ProgressPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  const [vocab, kanji] = await Promise.all([getVocab(level.name), getKanji(level.name)]);
  return (
    <>
      <h1>Tiến độ {level.name}</h1>
      <p className="lead">Tổng hợp từ thẻ từ vựng và đánh dấu kanji của bạn.</p>
      <ProgressView key={level.id} vocabIds={vocab.map((v) => v.id)} kanjiIds={kanji.map((k) => k.id)} />
    </>
  );
}
