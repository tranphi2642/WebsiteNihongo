"use client";

import { useEffect, useState } from "react";
import type { Vocab } from "@/data/vocab";
import { buildQueue, ratingHint, review, type Boxes, type Rating } from "@/lib/srs";
import { KEYS, percent, readJson, recordActivity, vocabSummary } from "@/lib/progress";
import { speak } from "@/lib/speech";
import SpeakButton from "./SpeakButton";

const RATINGS: [Rating, string][] = [[1, "Quên"], [2, "Khó"], [3, "Tốt"], [4, "Dễ"]];

export default function Flashcards({ vocab }: { vocab: Vocab[] }) {
  const [boxes, setBoxes] = useState<Boxes>({});
  const [queue, setQueue] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);

  // Đọc localStorage sau khi mount để HTML từ server và lần render đầu của client khớp nhau (tránh lỗi hydration).
  useEffect(() => {
    const saved = readJson<Boxes>(KEYS.boxes, {});
    setBoxes(saved);
    setQueue(buildQueue(vocab.map((v) => v.id), saved));
    setReady(true);
  }, [vocab]);

  const byId = new Map(vocab.map((v) => [v.id, v]));
  const current = queue[0] ? byId.get(queue[0]) : undefined;

  function rate(rating: Rating) {
    const next = review(queue, boxes, rating);
    setQueue(next.queue);
    setBoxes(next.boxes);
    setFlipped(false);
    recordActivity();
    try {
      localStorage.setItem(KEYS.boxes, JSON.stringify(next.boxes));
    } catch {
      /* bỏ qua: không lưu được tiến độ */
    }
  }

  function restart() {
    setBoxes({});
    setQueue(vocab.map((v) => v.id));
    setFlipped(false);
    try {
      localStorage.removeItem(KEYS.boxes);
    } catch {
      /* bỏ qua */
    }
  }

  const speechText = current ? (flipped ? `${current.lemma}。${current.exampleJa}` : current.lemma) : "";

  // Phím tắt. Không có mảng phụ thuộc: gắn lại sau mỗi render để luôn đọc state mới nhất.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!current || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const el = e.target as HTMLElement;
      if (el.closest("input, textarea, select")) return;
      if (e.code === "Space") {
        // Đang focus nút/liên kết thì để trình duyệt xử lý Space như bình thường.
        if (el.closest("button:not(:disabled), a, summary")) return;
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key.toLowerCase() === "r") {
        speak(speechText);
      } else if (flipped) {
        const hit = RATINGS.find(([r]) => String(r) === e.key);
        if (hit) rate(hit[0]);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!ready) return <p className="progress">Đang tải thẻ…</p>;

  const stats = vocabSummary(vocab.map((v) => v.id), boxes);

  return (
    <div className="split vocab-split">
      <div>
        <div className="deck-head">
          <span>Đã thuộc {stats.mastered}/{vocab.length} từ · còn {queue.length} thẻ trong lượt</span>
          <div className="meter" aria-hidden="true"><i style={{ width: `${percent(stats.mastered, vocab.length)}%` }} /></div>
        </div>

        {!current ? (
          <div className="panel face">
            <p className="meaning">Đã thuộc hết {vocab.length} từ.</p>
            <button type="button" onClick={restart}>Học lại từ đầu</button>
          </div>
        ) : (
          <>
            <div className="faces">
              <button type="button" className="panel face" onClick={() => setFlipped(true)}>
                <span className="badge face-label">Mặt trước</span>
                <span className="lemma" lang="ja">{current.lemma}</span>
                <small>Nhấn hoặc bấm Space để lật thẻ</small>
              </button>
              <div className={`panel face${flipped ? " revealed" : ""}`} aria-live="polite">
                <span className="badge face-label">Mặt sau</span>
                {flipped ? (
                  <>
                    <div className="reading" lang="ja">{current.reading}</div>
                    <small>{current.romaji}</small>
                    <div className="meaning">{current.meaningVi}</div>
                    <span className="badge">{current.pos}</span>
                    {current.exampleJa && (
                      <div className="example">
                        <div lang="ja">{current.exampleJa}</div>
                        <small>{current.exampleVi}</small>
                      </div>
                    )}
                    <SpeakButton text={speechText} label="Nghe từ và câu ví dụ" />
                  </>
                ) : (
                  <small>Lật thẻ để xem đáp án</small>
                )}
              </div>
            </div>
            <div className="ratings" role="group" aria-label="Đánh giá mức nhớ">
              {RATINGS.map(([r, label]) => (
                <button key={r} type="button" className={`rate-${r}`} disabled={!flipped} onClick={() => rate(r)}>
                  <b>{label}</b>
                  <small>{ratingHint(r, queue.length, boxes[current.id] ?? 0)}</small>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <aside className="side-panels">
        <div className="panel">
          <h2>Tiến độ bộ thẻ</h2>
          <div className="counts">
            <div><div className="stat">{stats.fresh}</div><small>Mới</small></div>
            <div><div className="stat">{stats.due}</div><small>Đang học</small></div>
            <div><div className="stat">{stats.mastered}</div><small>Đã thuộc</small></div>
          </div>
        </div>
        <div className="panel">
          <h2>Phím tắt</h2>
          <small>Space: lật thẻ<br />1 đến 4: chấm Quên, Khó, Tốt, Dễ<br />R: nghe lại</small>
        </div>
      </aside>
    </div>
  );
}
