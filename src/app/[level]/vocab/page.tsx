import { requireLevel, type ItemParams, type LevelParams } from "@/lib/level-route";
import { getVocab } from "@/lib/content";
import Flashcards from "@/components/Flashcards";
import VocabTable from "@/components/VocabTable";

export default async function VocabPage({ params, searchParams }: LevelParams & ItemParams) {
  const level = await requireLevel(params);
  const { item } = await searchParams;
  const vocab = await getVocab(level.name);
  return (
    <>
      <Flashcards key={`${level.id}:${item ?? ""}`} item={item} vocab={vocab} />
      {/* Bảng tra cứu không có trong wireframe nên gập lại, vẫn mở được khi cần. */}
      <details className="datatable">
        <summary>Danh sách {vocab.length} từ</summary>
        <VocabTable vocab={vocab} />
      </details>
    </>
  );
}
