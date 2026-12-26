import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getGrammar, getKanji, getMindmapTemplates, getVocab } from "@/lib/content";
import { makeData } from "@/lib/mindmap";
import MindmapEditor from "@/components/mindmap/MindmapEditor";

export default async function MindmapPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  const [vocab, kanji, grammar, templates] = await Promise.all([getVocab(level.name), getKanji(level.name), getGrammar(level.name), getMindmapTemplates(level.name)]);
  const choices = {
    vocab: vocab.map((v) => makeData("vocab", v.lemma, v.reading, v.meaningVi)),
    kanji: kanji.map((k) => makeData("kanji", k.char, k.hanViet, k.meaningVi)),
    grammar: grammar.map((g) => makeData("grammar", g.pattern, "", g.meaningVi)),
  };
  return (
    <>
      <h1 className="sr-only">Mindmap {level.name}</h1>
      <MindmapEditor key={level.id} choices={choices} templates={templates} />
    </>
  );
}
