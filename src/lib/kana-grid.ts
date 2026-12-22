import type { KanaItem, KanaScript } from "../data/kana.ts";

export const KANA_COLUMNS = 5;

// Dựng lưới từ danh sách phẳng; ô trống (hàng ya, wa) là null để cột vẫn thẳng.
export function buildRows(kana: KanaItem[], script: KanaScript): (KanaItem | null)[][] {
  const rows = new Map<string, (KanaItem | null)[]>();
  for (const k of kana) {
    if (k.script !== script) continue;
    let row = rows.get(k.rowGroup);
    if (!row) rows.set(k.rowGroup, (row = Array<KanaItem | null>(KANA_COLUMNS).fill(null)));
    row[k.col] = k;
  }
  return [...rows.values()];
}
