import { requireLevel, type ItemParams, type LevelParams } from "@/lib/level-route";
import { getGrammar } from "@/lib/content";
import GrammarBrowser from "@/components/GrammarBrowser";

export default async function GrammarPage({ params, searchParams }: LevelParams & ItemParams) {
  const level = await requireLevel(params);
  const { item } = await searchParams;
  const grammar = await getGrammar(level.name);
  return (
    <>
      {/* Giống trang Kanji: wireframe không có tiêu đề lớn, vẫn giữ h1 cho trình đọc màn hình. */}
      <h1 className="sr-only">Ngữ pháp {level.name}</h1>
      <GrammarBrowser key={`${level.id}:${item ?? ""}`} item={item} grammar={grammar} />
    </>
  );
}
