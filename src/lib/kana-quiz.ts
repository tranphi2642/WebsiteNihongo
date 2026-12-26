import type { KanaItem, KanaScript } from "../data/kana.ts";
import type { Question } from "../data/listening.ts";

function shuffle<T>(list: T[], random: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Một câu cho mỗi chữ trong hàng chứa `romaji`; đáp án nhiễu lấy từ cùng bộ chữ.
export function makeKanaQuiz(kana: KanaItem[], script: KanaScript, romaji: string, random: () => number = Math.random): Question[] {
  const set = kana.filter((k) => k.script === script);
  const group = (set.find((k) => k.romaji === romaji) ?? set[0])?.rowGroup;
  return shuffle(set.filter((k) => k.rowGroup === group), random).map((k) => {
    const others = shuffle([...new Set(set.map((x) => x.romaji))].filter((r) => r !== k.romaji), random).slice(0, 3);
    return { question: k.char, options: shuffle([k.romaji, ...others], random), answer: k.romaji, explain: "" };
  });
}
