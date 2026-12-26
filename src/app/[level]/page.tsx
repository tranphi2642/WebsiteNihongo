import { requireLevel, type LevelParams } from "@/lib/level-route";
import HomeDashboard from "@/components/HomeDashboard";
import { getCurrentUser } from "@/lib/auth";
import { getGrammar, getKana, getKanji, getListening, getVocab } from "@/lib/content";

export default async function Home({ params }: LevelParams) {
  const { name: level } = await requireLevel(params);
  const [user, kana, vocab, kanji, grammar, listening] = await Promise.all([getCurrentUser(), getKana(), getVocab(level), getKanji(level), getGrammar(level), getListening(level)]);
  return (
    <HomeDashboard
      name={user?.displayName ?? null}
      kanaCount={kana.length}
      ids={{ vocab: vocab.map((x) => x.id), kanji: kanji.map((x) => x.id), grammar: grammar.map((x) => x.id), listening: listening.map((x) => x.id) }}
    />
  );
}
