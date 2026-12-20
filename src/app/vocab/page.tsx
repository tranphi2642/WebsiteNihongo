import { getVocab } from "@/lib/content";
import Flashcards from "@/components/Flashcards";
import VocabTable from "@/components/VocabTable";

export default async function VocabPage() {
  const vocab = await getVocab();
  return (
    <>
      <h1>Từ vựng N5</h1>
      <p className="lead">Lật thẻ, tự đánh giá mức nhớ. Từ khó sẽ quay lại sớm hơn.</p>
      <Flashcards vocab={vocab} />
      <h2 className="section-title">Danh sách {vocab.length} từ</h2>
      <VocabTable vocab={vocab} />
    </>
  );
}
