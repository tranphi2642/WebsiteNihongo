import { getVocab } from "@/lib/content";
import Flashcards from "@/components/Flashcards";
import VocabTable from "@/components/VocabTable";

export default async function VocabPage() {
  const vocab = await getVocab();
  return (
    <>
      <Flashcards vocab={vocab} />
      {/* Bảng tra cứu không có trong wireframe nên gập lại, vẫn mở được khi cần. */}
      <details className="datatable">
        <summary>Danh sách {vocab.length} từ</summary>
        <VocabTable vocab={vocab} />
      </details>
    </>
  );
}
