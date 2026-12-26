import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getGrammar, getKanji, getVocab } from "@/lib/content";
import type { SearchEntry } from "@/lib/search";
import SearchBrowser from "@/components/SearchBrowser";

export default async function SearchPage({ params, searchParams }: LevelParams & { searchParams: Promise<{ q?: string }> }) {
  const level = await requireLevel(params);
  const [{ q }, vocab, kanji, grammar] = await Promise.all([searchParams, getVocab(level.name), getKanji(level.name), getGrammar(level.name)]);
  const entries: SearchEntry[] = [
    ...vocab.map((v) => ({ kind: "vocab" as const, id: v.id, title: v.lemma, sub: `${v.reading} · ${v.romaji}`, meaning: v.meaningVi, keys: [v.reading, v.romaji, v.meaningVi] })),
    ...kanji.map((k) => ({ kind: "kanji" as const, id: k.id, title: k.char, sub: [k.onyomi, k.kunyomi].filter(Boolean).join(" · "), meaning: `${k.hanViet} · ${k.meaningVi}`, keys: [...`${k.onyomi}、${k.kunyomi}`.split(/[、,・\s]+/), k.hanViet, k.meaningVi] })),
    ...grammar.map((g) => ({ kind: "grammar" as const, id: g.id, title: g.pattern, sub: "", meaning: g.meaningVi, keys: [g.meaningVi] })),
    ...vocab.filter((v) => v.exampleJa).map((v) => ({ kind: "example" as const, id: v.id, title: v.exampleJa, sub: "", meaning: v.exampleVi, keys: [v.exampleVi] })),
    ...grammar.flatMap((g) => g.examples.map((e) => ({ kind: "example" as const, id: g.id, title: e.ja, sub: e.kana, meaning: e.vi, keys: [e.kana, e.vi] }))),
  ];
  return (
    <>
      <h1 className="sr-only">Tìm kiếm {level.name}</h1>
      <SearchBrowser key={`${level.id}:${q ?? ""}`} entries={entries} initialQuery={q ?? ""} />
    </>
  );
}
