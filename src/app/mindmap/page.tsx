import { getGrammar, getKanji, getMindmapTemplates, getVocab } from "@/lib/content";
import { makeData } from "@/lib/mindmap";
import MindmapEditor from "@/components/mindmap/MindmapEditor";

export default async function MindmapPage() {
  const [vocab, kanji, grammar, templates] = await Promise.all([getVocab(), getKanji(), getGrammar(), getMindmapTemplates()]);
  const choices = {
    vocab: vocab.map((v) => makeData("vocab", v.lemma, v.reading, v.meaningVi)),
    kanji: kanji.map((k) => makeData("kanji", k.char, k.hanViet, k.meaningVi)),
    grammar: grammar.map((g) => makeData("grammar", g.pattern, "", g.meaningVi)),
  };
  return (
    <>
      <h1 className="sr-only">Mindmap N5</h1>
      <MindmapEditor choices={choices} templates={templates} />
    </>
  );
}
