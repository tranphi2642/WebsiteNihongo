"use client";

import { useState } from "react";
import type { Line } from "@/data/listening";
import { isDictationCorrect, toJa, toKana } from "@/lib/listening";

export default function Dictation({ lines, onPlay }: { lines: Line[]; onPlay: (index: number) => void }) {
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const line = lines[index];
  const last = index === lines.length - 1;

  function next() {
    const i = last ? 0 : index + 1;
    setIndex(i);
    setInput("");
    setChecked(false);
    onPlay(i);
  }

  return (
    <aside className="panel quiz dictation">
      <div className="quiz-head"><h2>Chép chính tả</h2><small>Câu {index + 1} / {lines.length}</small></div>
      <small>Gõ bằng tiếng Nhật: toàn kana, hoặc đúng kanji như bản gốc. Không cần dấu câu.</small>
      <button type="button" className="btn" onClick={() => onPlay(index)}>Nghe câu này</button>
      <textarea lang="ja" rows={3} value={input} readOnly={checked} aria-label="Câu bạn nghe được" onChange={(e) => setInput(e.target.value)} />
      <div role="status">
        {checked && (
          <>
            <b>{isDictationCorrect(input, line.text) ? "Đúng." : "Chưa đúng."}</b>
            <p lang="ja">{toJa(line.text)}<br /><small>{toKana(line.text)}</small></p>
          </>
        )}
      </div>
      <button type="button" className="btn primary" disabled={!input.trim()} onClick={checked ? next : () => setChecked(true)}>
        {!checked ? "Kiểm tra" : last ? "Làm lại" : "Câu tiếp"}
      </button>
    </aside>
  );
}
