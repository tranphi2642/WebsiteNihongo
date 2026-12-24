"use client";

import { useEffect, useState } from "react";
import type { Kanji } from "@/data/kanji";
import { filterKanji } from "@/lib/kanji-filter";
import StrokeAnimation from "./StrokeAnimation";
import SpeakButton from "./SpeakButton";
import WritingPad from "./WritingPad";
import KanjiQuiz from "./KanjiQuiz";
import type { Vocab } from "@/data/vocab";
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

export default function KanjiBrowser({ kanji, vocab }: { kanji: Kanji[]; vocab: Vocab[] }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(kanji[0]?.id ?? "");
  const [known, setKnown] = useState<string[]>([]);
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [animate, setAnimate] = useState(false);

  // Đọc sau mount để HTML server và client khớp nhau (tránh lỗi hydration).
  useEffect(() => { setKnown(load()); }, []);

  const current = kanji.find((k) => k.id === selectedId) ?? kanji[0];
  const isKnown = (id: string) => known.includes(id);
  const shown = filterKanji(kanji, query).filter((k) => !onlyUnknown || !isKnown(k.id));
  const words = current ? vocab.filter((v) => v.lemma.includes(current.char)) : [];

  function toggleKnown(id: string) {
    const next = isKnown(id) ? known.filter((x) => x !== id) : [...known, id];
    setKnown(next);
    if (!isKnown(id)) recordActivity(); // chỉ tính khi đánh dấu thêm, không tính khi bỏ đánh dấu
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch { /* bỏ qua */ }
  }

  return (
    <div className="kanji-layout">
      <aside className="panel kanji-list">
        <input
          className="search" type="search" value={query} aria-label="Tìm kanji"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kanji, Hán Việt, nghĩa"
        />
        <div className="chips">
          <span className="chip on">N5</span>
          <button type="button" className="chip" aria-pressed={onlyUnknown} onClick={() => setOnlyUnknown(!onlyUnknown)}>
            Chưa thuộc
          </button>
        </div>
        <div className="kanji-grid" role="group" aria-label="Danh sách kanji">
          {shown.map((k) => (
            <button
              key={k.id} type="button" lang="ja"
              className={`kanji-cell${k.id === current?.id ? " active" : ""}${isKnown(k.id) ? " known" : ""}`}
              aria-pressed={k.id === current?.id}
              onClick={() => setSelectedId(k.id)}
            >{k.char}</button>
          ))}
        </div>
        {shown.length === 0 && <p className="progress">Không có chữ nào khớp bộ lọc.</p>}
        <small>Hiển thị {shown.length}/{kanji.length} chữ · đã nhớ {known.length}</small>
      </aside>

      {current && (
        <>
          <section className="panel kanji-detail" aria-label="Chi tiết kanji">
            <div className="kanji-head" aria-live="polite">
              <div className="kanji-big" lang="ja">
                {animate ? <StrokeAnimation key={current.char} char={current.char} /> : current.char}
              </div>
              <dl className="kanji-info">
                <dt>Hán Việt</dt><dd><b>{current.hanViet}</b></dd>
                <dt>Nghĩa</dt><dd>{current.meaningVi}</dd>
                <dt>Âm On</dt><dd lang="ja">{current.onyomi}</dd>
                <dt>Âm Kun</dt><dd lang="ja">{current.kunyomi || "(không có trong nguồn)"}</dd>
                <dt>Số nét</dt><dd>{current.strokes}</dd>
                <dt>Bộ thủ</dt><dd>chưa có dữ liệu</dd>
              </dl>
            </div>
            <div className="kanji-actions">
              <SpeakButton text={current.kunyomi ? current.kunyomi.replace(/[.\-]/g, "") : current.onyomi} label="Nghe âm đọc" />
              <button type="button" className="btn" onClick={() => toggleKnown(current.id)}>
                {isKnown(current.id) ? "Bỏ đánh dấu đã nhớ" : "Đánh dấu đã nhớ"}
              </button>
              <button type="button" className="btn" aria-pressed={animate} onClick={() => setAnimate(!animate)}>
                {animate ? "Ẩn hoạt họa nét" : "Xem hoạt họa nét"}
              </button>
              {["Thêm vào thẻ ôn tập", "Thêm vào mindmap"].map((label) => (
                <button key={label} type="button" className="btn" disabled title="Sắp có">{label}</button>
              ))}
            </div>
            <div className="kanji-words">
              <h2>Từ chứa kanji này</h2>
              {words.length === 0 ? (
                <small>Chưa có từ nào trong danh sách từ vựng mẫu.</small>
              ) : (
                <ul>
                  {words.map((w) => (
                    <li key={w.id}>
                      <b lang="ja">{w.lemma}</b><span lang="ja">{w.reading}</span><small>{w.meaningVi}</small>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <small>Bản nháp, chưa được duyệt. Danh sách kanji N5 không chính thức (JLPT không công bố từ 2010).</small>
          </section>

          <aside className="side-panels">
            <div className="panel writing">
              <h2>Luyện viết</h2>
              <WritingPad key={current.char} label={`Ô viết thử chữ ${current.char}`} />
              <button type="button" className="btn" disabled>Kiểm tra nét (sắp có)</button>
            </div>
            <KanjiQuiz key={current.id} target={current} kanji={kanji} vocab={vocab} />
          </aside>
        </>
      )}
    </div>
  );
}
