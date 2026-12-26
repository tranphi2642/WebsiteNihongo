// Tìm kiếm trên dữ liệu mẫu, thuần hàm. Gõ kana, kanji, romaji hoặc tiếng Việt (có hoặc không dấu).
export type SearchKind = "vocab" | "kanji" | "grammar" | "example";
export type SearchEntry = {
  kind: SearchKind;
  id: string; // id của mục gốc, dùng để mở đúng mục và tra trạng thái đã học
  title: string;
  sub: string;
  meaning: string;
  keys: string[];
};

// Bỏ dấu tiếng Việt nhưng giữ dakuten của kana (chỉ tách dấu trên chữ Latin), đổi katakana sang hiragana.
export function normalizeText(s: string): string {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u00c0-\u024f\u1e00-\u1eff]/g, (c) => c.normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
    .replace(/đ/g, "d")
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[.\-～〜]/g, "")
    .trim();
}

export function search(entries: SearchEntry[], query: string): SearchEntry[] {
  const q = normalizeText(query);
  if (!q) return [];
  const score = (e: SearchEntry) => {
    const keys = [e.title, ...e.keys].map(normalizeText);
    return keys.includes(q) ? 0 : keys.some((k) => k.startsWith(q)) ? 1 : keys.some((k) => k.includes(q)) ? 2 : -1;
  };
  return entries.map((e) => ({ e, s: score(e) })).filter((x) => x.s >= 0).sort((a, b) => a.s - b.s).map((x) => x.e);
}
