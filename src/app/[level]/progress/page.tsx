import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getGrammar, getKanji, getListening, getVocab } from "@/lib/content";
import ProgressView from "@/components/ProgressView";

export default async function ProgressPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  const [vocab, kanji, grammar, listening] = await Promise.all([getVocab(level.name), getKanji(level.name), getGrammar(level.name), getListening(level.name)]);
  return (
    <>
      <h1>Tiến độ {level.name}</h1>
      <p className="lead">Tổng hợp từ thẻ từ vựng, kanji, ngữ pháp và bài nghe của bạn.</p>
      <ProgressView key={level.id} ids={{ vocab: vocab.map((x) => x.id), kanji: kanji.map((x) => x.id), grammar: grammar.map((x) => x.id), listening: listening.map((x) => x.id) }} />
    </>
  );
}
