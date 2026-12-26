"use client";

import { useState } from "react";
import type { Kanji } from "@/data/kanji";
import { filterKanji } from "@/lib/kanji-filter";
import StrokeAnimation from "./StrokeAnimation";
import SpeakButton from "./SpeakButton";
import WritingPad from "./WritingPad";
import KanjiQuiz from "./KanjiQuiz";
import type { Vocab } from "@/data/vocab";
import { KEYS } from "@/lib/progress";
import { pickId } from "@/lib/pick";
import Link from "next/link";
import { useLevel } from "@/lib/useLevel";
import { useKnownIds } from "@/lib/useKnownIds";

export default function KanjiBrowser({ kanji, vocab, item }: { kanji: Kanji[]; vocab: Vocab[]; item?: string }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(() => pickId(kanji, item, (k) => k.char));
  const { known, isKnown, toggleKnown } = useKnownIds(KEYS.kanjiKnown);
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [animate, setAnimate] = useState(false);
  const level = useLevel();

  const current = kanji.find((k) => k.id === selectedId) ?? kanji[0];
  const shown = filterKanji(kanji, query).filter((k) => !onlyUnknown || !isKnown(k.id));
  const words = current ? vocab.filter((v) => v.lemma.includes(current.char)) : [];

  return (
    <div className="kanji-layout">
      <aside className="panel kanji-list">
        <input
          className="search" type="search" value={query} aria-label="Tìm kanji"
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tìm kanji, Hán Việt, nghĩa"
        />
        <div className="chips">
          <span className="chip on">{level.name}</span>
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
              <button type="button" className="btn" disabled title="Sắp có">Thêm vào thẻ ôn tập</button>
              <Link className="btn" href={`/${level.id}/mindmap?add=${encodeURIComponent(current.char)}`}>Thêm vào mindmap</Link>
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
            <small>Bản nháp, chưa được duyệt. Danh sách kanji {level.name} không chính thức (JLPT không công bố từ 2010).</small>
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
