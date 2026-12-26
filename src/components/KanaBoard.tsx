"use client";

import { useState } from "react";
import Link from "next/link";
import type { KanaItem, KanaScript } from "@/data/kana";
import { buildRows } from "@/lib/kana-grid";
import StrokeAnimation from "./StrokeAnimation";
import SpeakButton from "./SpeakButton";
import VoiceRecorder from "./VoiceRecorder";
import WritingPad from "./WritingPad";

const SCRIPT_LABEL: Record<KanaScript, string> = { hiragana: "Hiragana", katakana: "Katakana" };

export default function KanaBoard({ kana, initialScript, initialRomaji = "a" }: { kana: KanaItem[]; initialScript: KanaScript; initialRomaji?: string }) {
  const [script, setScript] = useState<KanaScript>(initialScript);
  // Lưu romaji thay vì ký tự: đổi Hiragana/Katakana vẫn đứng ở cùng một âm.
  const [romaji, setRomaji] = useState(initialRomaji);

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
        <aside className="panel detail-panel">
          {/* aria-live chỉ đặt ở khối thông tin chữ, tránh đọc lại cả ô viết và máy ghi. */}
          <div className="detail-head" aria-live="polite">
            <div className="detail-big" lang="ja">{current.char}</div>
            <div>
              <div className="detail-title">{current.romaji}</div>
              <div className="detail-sub">{SCRIPT_LABEL[script]} · hàng <span lang="ja">{row[0]?.char}</span></div>
              <SpeakButton text={current.char} label="Nghe mẫu" />
            </div>
          </div>
          <div className="stroke-box">
            <StrokeAnimation key={current.char} char={current.char} />
          </div>
          <Link className="btn" href={`/kana/quiz?script=${script}&item=${current.romaji}`}>Kiểm tra nhanh hàng này</Link>
          <WritingPad key={current.char} label={`Ô viết thử chữ ${current.char}`} />
          <h2 className="detail-section">Luyện phát âm</h2>
          <VoiceRecorder key={`rec-${current.char}`} text={current.char} />
        </aside>
      )}
    </div>
  );
}
