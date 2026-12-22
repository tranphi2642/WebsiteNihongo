import { HIRAGANA, KATAKANA, ROMAJI, ROW_GROUPS } from "./datasample.js";

export type KanaScript = "hiragana" | "katakana";

export type KanaItem = {
  script: KanaScript;
  char: string;
  romaji: string;
  rowGroup: string;
  col: number; // cột trong bảng 50 âm: 0..4 = a, i, u, e, o
};

export { HIRAGANA, KATAKANA };

// Làm phẳng lưới 10x5 thành danh sách; bỏ ô trống nhưng vẫn lấy romaji đúng theo vị trí ô.
function flatten(script: KanaScript, grid: string[][]): KanaItem[] {
  return grid.flatMap((row, r) =>
    row.flatMap((char, c) => (char ? [{ script, char, romaji: ROMAJI[r][c], rowGroup: ROW_GROUPS[r], col: c }] : [])),
  );
}

export const KANA: KanaItem[] = [...flatten("hiragana", HIRAGANA), ...flatten("katakana", KATAKANA)];
