import HomeDashboard from "@/components/HomeDashboard";
import { getCurrentUser } from "@/lib/auth";
import { getGrammar, getKana, getKanji, getVocab } from "@/lib/content";

export default async function Home() {
  const [user, kana, vocab, kanji, grammar] = await Promise.all([getCurrentUser(), getKana(), getVocab(), getKanji(), getGrammar()]);
  return (
    <HomeDashboard
      name={user?.displayName ?? null}
      counts={{ kana: kana.length, vocab: vocab.length, kanji: kanji.length, grammar: grammar.length }}
      vocabIds={vocab.map((x) => x.id)}
      kanjiIds={kanji.map((x) => x.id)}
    />
  );
}
