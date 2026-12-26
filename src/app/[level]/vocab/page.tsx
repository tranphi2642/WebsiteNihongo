import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getVocab } from "@/lib/content";
import Flashcards from "@/components/Flashcards";
import VocabTable from "@/components/VocabTable";

export default async function VocabPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  const vocab = await getVocab(level.name);
  return (
    <>
      <Flashcards key={level.id} vocab={vocab} />
      {/* Bảng tra cứu không có trong wireframe nên gập lại, vẫn mở được khi cần. */}
      <details className="datatable">
        <summary>Danh sách {vocab.length} từ</summary>
        <VocabTable vocab={vocab} />
      </details>
    </>
  );
}
