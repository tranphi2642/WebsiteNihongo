import { getGrammar } from "@/lib/content";
import GrammarBrowser from "@/components/GrammarBrowser";

export default async function GrammarPage() {
  const grammar = await getGrammar();
  return (
    <>
      {/* Giống trang Kanji: wireframe không có tiêu đề lớn, vẫn giữ h1 cho trình đọc màn hình. */}
      <h1 className="sr-only">Ngữ pháp N5</h1>
      <GrammarBrowser grammar={grammar} />
    </>
  );
}
