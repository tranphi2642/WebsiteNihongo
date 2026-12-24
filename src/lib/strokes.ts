// Dữ liệu nét chữ: tệp SVG KanjiVG giữ nguyên bản trong public/kanjivg (CC BY-SA 3.0), tên là mã Unicode 5 chữ số hex.
export function strokeFile(char: string): string {
  return `${char.codePointAt(0)!.toString(16).padStart(5, "0")}.svg`;
}
