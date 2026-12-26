import { getKana } from "@/lib/content";
import KanaQuiz from "@/components/KanaQuiz";

export default async function KanaQuizPage({ searchParams }: { searchParams: Promise<{ script?: string; item?: string }> }) {
  const [{ script, item }, kana] = await Promise.all([searchParams, getKana()]);
  return <KanaQuiz kana={kana} script={script === "katakana" ? "katakana" : "hiragana"} romaji={kana.some((k) => k.romaji === item) ? item! : "a"} />;
}
