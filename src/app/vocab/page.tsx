import { getVocab } from "@/lib/content";
import Flashcards from "@/components/Flashcards";

export const revalidate = 3600;

export default async function VocabPage() {
  const vocab = await getVocab();
  return (
    <>
      <h1>Thẻ từ vựng N5</h1>
      <p className="lead">Lật thẻ, tự đánh giá mức nhớ. Từ khó sẽ quay lại sớm hơn.</p>
      <Flashcards vocab={vocab} />
    </>
  );
}
