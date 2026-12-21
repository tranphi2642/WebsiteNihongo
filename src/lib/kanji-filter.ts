import type { Kanji } from "@/data/kanji";

// Hàm thuần để test được: lọc theo chữ, âm On/Kun, nghĩa Việt hoặc Hán Việt (không phân biệt hoa thường, không phân biệt dấu).
const fold = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();

export function filterKanji(list: Kanji[], query: string): Kanji[] {
  const q = fold(query.trim());
  if (!q) return list;
  return list.filter((k) =>
    [k.char, k.onyomi, k.kunyomi, k.meaningVi, k.hanViet].some((f) => fold(f).includes(q)),
  );
}
