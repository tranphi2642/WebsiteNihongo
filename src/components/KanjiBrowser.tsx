"use client";

import { useEffect, useState } from "react";
import type { Kanji } from "@/data/kanji";
import { filterKanji } from "@/lib/kanji-filter";
import SpeakButton from "./SpeakButton";
import { recordActivity } from "@/lib/progress";

const STORAGE_KEY = "nihongo-n5-kanji-known";

function load(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const v = raw ? JSON.parse(raw) : [];
    return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    return []; // localStorage bị chặn: vẫn dùng được, chỉ không lưu
  }
}

export default function KanjiBrowser({ kanji }: { kanji: Kanji[] }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(kanji[0]?.id ?? "");
  const [known, setKnown] = useState<string[]>([]);

  // Đọc sau mount để HTML server và client khớp nhau (tránh lỗi hydration).
  useEffect(() => { setKnown(load()); }, []);

  const shown = filterKanji(kanji, query);
  const current = kanji.find((k) => k.id === selectedId) ?? kanji[0];
  const isKnown = (id: string) => known.includes(id);

  function toggleKnown(id: string) {
    const next = isKnown(id) ? known.filter((x) => x !== id) : [...known, id];
    setKnown(next);
    if (!isKnown(id)) recordActivity(); // chỉ tính khi đánh dấu thêm, không tính khi bỏ đánh dấu
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* bỏ qua */ }
  }

  return (
    <div className="kanji-layout">
      <div>
        <label htmlFor="kanji-q" className="progress">Đã nhớ {known.length}/{kanji.length}</label>
        <input
          id="kanji-q" className="search" type="search" value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm theo chữ, âm đọc, nghĩa hoặc Hán Việt"
        />
        <div className="kanji-grid" role="list">
          {shown.map((k) => (
            <button
              key={k.id} type="button" role="listitem" lang="ja"
              className={`kanji-cell${k.id === current?.id ? " active" : ""}${isKnown(k.id) ? " known" : ""}`}
              aria-pressed={k.id === current?.id}
              onClick={() => setSelectedId(k.id)}
            >{k.char}</button>
          ))}
        </div>
        {shown.length === 0 && <p className="progress">Không có chữ nào khớp “{query}”.</p>}
      </div>

      {current && (
        <aside className="panel kanji-detail" aria-live="polite">
          <div className="kanji-big" lang="ja">{current.char}</div>
          <p><b>{current.hanViet}</b> · {current.meaningVi}</p>
          <dl>
            <dt>Âm On</dt><dd lang="ja">{current.onyomi}</dd>
            <dt>Âm Kun</dt><dd lang="ja">{current.kunyomi || "(không có trong nguồn)"}</dd>
            <dt>Số nét</dt><dd>{current.strokes}</dd>
          </dl>
          <div className="row">
            <SpeakButton text={current.kunyomi ? current.kunyomi.replace(/[.\-]/g, "") : current.onyomi} label="Nghe âm đọc" />
            <button type="button" className="btn" onClick={() => toggleKnown(current.id)}>
              {isKnown(current.id) ? "Bỏ đánh dấu đã nhớ" : "Đánh dấu đã nhớ"}
            </button>
          </div>
          <small>Bản nháp, chưa được duyệt. Danh sách kanji N5 không chính thức (JLPT không công bố từ 2010).</small>
        </aside>
      )}
    </div>
  );
}
