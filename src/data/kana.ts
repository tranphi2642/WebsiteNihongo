// Bảng kana cơ bản (46 ký tự mỗi bộ). Mỗi hàng 5 cột theo thứ tự a, i, u, e, o;
// ô trống '' là chỗ không có ký tự (hàng ya, wa) để giữ nguyên bố cục bảng gojūon.

export type KanaScript = "hiragana" | "katakana";

export type KanaItem = {
  script: KanaScript;
  char: string;
  romaji: string;
  rowGroup: string;
};

export const ROW_GROUPS = ["a", "ka", "sa", "ta", "na", "ha", "ma", "ya", "ra", "wa"];

export const HIRAGANA: string[][] = [
  ["あ", "い", "う", "え", "お"],
  ["か", "き", "く", "け", "こ"],
  ["さ", "し", "す", "せ", "そ"],
  ["た", "ち", "つ", "て", "と"],
  ["な", "に", "ぬ", "ね", "の"],
  ["は", "ひ", "ふ", "へ", "ほ"],
  ["ま", "み", "む", "め", "も"],
  ["や", "", "ゆ", "", "よ"],
  ["ら", "り", "る", "れ", "ろ"],
  ["わ", "", "ん", "", "を"],
];

export const KATAKANA: string[][] = [
  ["ア", "イ", "ウ", "エ", "オ"],
  ["カ", "キ", "ク", "ケ", "コ"],
  ["サ", "シ", "ス", "セ", "ソ"],
  ["タ", "チ", "ツ", "テ", "ト"],
  ["ナ", "ニ", "ヌ", "ネ", "ノ"],
  ["ハ", "ヒ", "フ", "ヘ", "ホ"],
  ["マ", "ミ", "ム", "メ", "モ"],
  ["ヤ", "", "ユ", "", "ヨ"],
  ["ラ", "リ", "ル", "レ", "ロ"],
  ["ワ", "", "ン", "", "ヲ"],
];

export const ROMAJI: string[][] = [
  ["a", "i", "u", "e", "o"],
  ["ka", "ki", "ku", "ke", "ko"],
  ["sa", "shi", "su", "se", "so"],
  ["ta", "chi", "tsu", "te", "to"],
  ["na", "ni", "nu", "ne", "no"],
  ["ha", "hi", "fu", "he", "ho"],
  ["ma", "mi", "mu", "me", "mo"],
  ["ya", "", "yu", "", "yo"],
  ["ra", "ri", "ru", "re", "ro"],
  ["wa", "", "n", "", "wo"],
];

function flatten(script: KanaScript, grid: string[][]): KanaItem[] {
  return grid.flatMap((row, r) =>
    row.flatMap((char, c) =>
      char ? [{ script, char, romaji: ROMAJI[r][c], rowGroup: ROW_GROUPS[r] }] : [],
    ),
  );
}

export const KANA: KanaItem[] = [...flatten("hiragana", HIRAGANA), ...flatten("katakana", KATAKANA)];
