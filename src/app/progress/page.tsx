import { getKanji, getVocab } from "@/lib/content";
import ProgressView from "@/components/ProgressView";

export default async function ProgressPage() {
  const [vocab, kanji] = await Promise.all([getVocab(), getKanji()]);
  return (
    <>
      <h1>Tiến độ học</h1>
      <p className="lead">Tổng hợp từ thẻ từ vựng và đánh dấu kanji của bạn.</p>
      <ProgressView vocabIds={vocab.map((v) => v.id)} kanjiIds={kanji.map((k) => k.id)} />
    </>
  );
}
