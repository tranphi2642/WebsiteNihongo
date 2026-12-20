"use client";

import { useState } from "react";
import type { KanaItem, KanaScript } from "@/data/kana";

// Dựng lại lưới gojūon 5 cột từ danh sách phẳng; ô trống ở hàng ya/wa giữ chỗ để cột thẳng hàng.
const COLUMNS = ["a", "i", "u", "e", "o"];
const GRID_ROWS: { group: string; slots: (string | null)[] }[] = [
  { group: "a", slots: ["a", "i", "u", "e", "o"] },
  { group: "ka", slots: ["ka", "ki", "ku", "ke", "ko"] },
  { group: "sa", slots: ["sa", "shi", "su", "se", "so"] },
  { group: "ta", slots: ["ta", "chi", "tsu", "te", "to"] },
  { group: "na", slots: ["na", "ni", "nu", "ne", "no"] },
  { group: "ha", slots: ["ha", "hi", "fu", "he", "ho"] },
  { group: "ma", slots: ["ma", "mi", "mu", "me", "mo"] },
  { group: "ya", slots: ["ya", null, "yu", null, "yo"] },
  { group: "ra", slots: ["ra", "ri", "ru", "re", "ro"] },
  { group: "wa", slots: ["wa", null, "n", null, "wo"] },
];

function speak(text: string) {
  // Web Speech API có thể không có (trình duyệt cũ) hoặc thiếu giọng ja-JP: bỏ qua im lặng, không báo lỗi.
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  window.speechSynthesis.speak(u);
}

export default function KanaBoard({ kana }: { kana: KanaItem[] }) {
  const [script, setScript] = useState<KanaScript>("hiragana");
  const byRomaji = new Map(kana.filter((k) => k.script === script).map((k) => [k.romaji, k]));

  return (
    <>
      <div className="tabs" role="group" aria-label="Chọn bộ chữ">
        <button aria-pressed={script === "hiragana"} onClick={() => setScript("hiragana")}>Hiragana</button>
        <button aria-pressed={script === "katakana"} onClick={() => setScript("katakana")}>Katakana</button>
      </div>
      <div className="kana-grid" aria-label={`Bảng ${script}`}>
        {GRID_ROWS.flatMap((row) =>
          row.slots.map((romaji, i) => {
            const item = romaji ? byRomaji.get(romaji) : undefined;
            if (!item) return <span key={`${row.group}-${COLUMNS[i]}`} className="kana-empty" aria-hidden="true" />;
            return (
              <button key={`${row.group}-${COLUMNS[i]}`} className="kana-cell" onClick={() => speak(item.char)}>
                <span className="ch" lang="ja">{item.char}</span>
                <span className="ro">{item.romaji}</span>
              </button>
            );
          }),
        )}
      </div>
    </>
  );
}
