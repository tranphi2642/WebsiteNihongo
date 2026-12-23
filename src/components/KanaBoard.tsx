"use client";

import { useState } from "react";
import type { KanaItem, KanaScript } from "@/data/kana";
import { buildRows } from "@/lib/kana-grid";
import SpeakButton from "./SpeakButton";

const SCRIPT_LABEL: Record<KanaScript, string> = { hiragana: "Hiragana", katakana: "Katakana" };

export default function KanaBoard({ kana }: { kana: KanaItem[] }) {
  const [script, setScript] = useState<KanaScript>("hiragana");
  // Lưu romaji thay vì ký tự: đổi Hiragana/Katakana vẫn đứng ở cùng một âm.
  const [romaji, setRomaji] = useState("a");

  const rows = buildRows(kana, script);
  const row = rows.find((r) => r.some((k) => k?.romaji === romaji)) ?? rows[0];
  const current = row?.find((k) => k?.romaji === romaji);

  return (
    <div className="split kana-split">
      <div>
        <div className="tabs" role="group" aria-label="Chọn bộ chữ">
          {(Object.keys(SCRIPT_LABEL) as KanaScript[]).map((s) => (
            <button key={s} type="button" aria-pressed={script === s} onClick={() => setScript(s)}>
              {SCRIPT_LABEL[s]}
            </button>
          ))}
        </div>
        <div className="kana-grid" role="group" aria-label={`Bảng ${SCRIPT_LABEL[script]}`}>
          {rows.flatMap((cells, r) =>
            cells.map((item, c) =>
              item ? (
                <button
                  key={item.romaji} type="button"
                  className={`kana-cell${item.romaji === romaji ? " active" : ""}`}
                  aria-pressed={item.romaji === romaji}
                  onClick={() => setRomaji(item.romaji)}
                >
                  <span className="ch" lang="ja">{item.char}</span>
                  <span className="ro">{item.romaji}</span>
                </button>
              ) : (
                <span key={`empty-${r}-${c}`} className="kana-empty" aria-hidden="true" />
              ),
            ),
          )}
        </div>
      </div>

      {current && (
        <aside className="panel detail-panel" aria-live="polite">
          <div className="detail-head">
            <div className="detail-big" lang="ja">{current.char}</div>
            <div>
              <div className="detail-title">{current.romaji}</div>
              <div className="detail-sub">{SCRIPT_LABEL[script]} · hàng <span lang="ja">{row[0]?.char}</span></div>
              <SpeakButton text={current.char} label="Nghe mẫu" />
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
