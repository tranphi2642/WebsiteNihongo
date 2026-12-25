// Phần thuần hàm của trang Luyện nghe. Một chuỗi duy nhất "{漢字|かんじ}" sinh ra bản gốc, bản kana và furigana.
export type Segment = { base: string; ruby?: string };

export function segments(text: string): Segment[] {
  return text
    .split(/(\{[^|{}]+\|[^|{}]+\})/)
    .filter(Boolean)
    .map((part) => {
      const m = part.match(/^\{([^|]+)\|([^}]+)\}$/);
      return m ? { base: m[1], ruby: m[2] } : { base: part };
    });
}

export const toJa = (text: string) => segments(text).map((s) => s.base).join("");
export const toKana = (text: string) => segments(text).map((s) => s.ruby ?? s.base).join("");

// Chép chính tả: bỏ qua khoảng trắng và dấu câu; chấp nhận bản có kanji hoặc bản toàn kana.
const normalize = (s: string) => s.normalize("NFKC").replace(/[\s\p{P}]/gu, "");
export function isDictationCorrect(input: string, text: string): boolean {
  const typed = normalize(input);
  return typed !== "" && (typed === normalize(toJa(text)) || typed === normalize(toKana(text)));
}
