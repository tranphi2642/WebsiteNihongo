import type { Kanji } from "../data/kanji.ts";
import type { Vocab } from "../data/vocab.ts";

export type QuizKind = "reading" | "meaning" | "word";
export type Quiz = { question: string; answer: string; options: string[] };

export const readingOf = (k: Kanji) => k.kunyomi || k.onyomi;

function shuffle<T>(list: T[], random: () => number): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Câu trắc nghiệm 4 lựa chọn sinh từ dữ liệu sẵn có. Trả null khi chữ chưa có từ ví dụ (kiểu "word").
export function makeQuiz(kind: QuizKind, target: Kanji, kanji: Kanji[], vocab: Vocab[], random: () => number = Math.random): Quiz | null {
  let question: string, answer: string | undefined, pool: string[];
  if (kind === "word") {
    question = `Từ nào có chữ ${target.char}?`;
    answer = vocab.find((v) => v.lemma.includes(target.char))?.lemma;
    pool = vocab.filter((v) => !v.lemma.includes(target.char)).map((v) => v.lemma);
  } else {
    const value = kind === "reading" ? readingOf : (k: Kanji) => k.meaningVi;
    question = kind === "reading" ? `Chữ ${target.char} đọc là gì?` : `Chữ ${target.char} nghĩa là gì?`;
    answer = value(target);
    // Không lấy đáp án đúng khác của chính chữ này làm phương án nhiễu.
    const own = new Set([target.onyomi, target.kunyomi, target.meaningVi]);
    pool = kanji.map(value).filter((x) => !own.has(x));
  }
  if (!answer) return null;
  const wrong = shuffle([...new Set(pool)].filter((x) => x !== answer), random).slice(0, 3);
  return { question, answer, options: shuffle([answer, ...wrong], random) };
}
