"use client";

import { useEffect, useState } from "react";
import type { Vocab } from "@/data/vocab";
import { buildQueue, review, type Boxes, type Rating } from "@/lib/srs";
import { recordActivity } from "@/lib/progress";

const STORAGE_KEY = "nihongo-n5-boxes";

function loadBoxes(): Boxes {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Boxes) : {};
  } catch {
    return {}; // localStorage có thể bị chặn (chế độ riêng tư): vẫn học được, chỉ không lưu tiến độ
  }
}

export default function Flashcards({ vocab }: { vocab: Vocab[] }) {
  const [boxes, setBoxes] = useState<Boxes>({});
  const [queue, setQueue] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);

  // Đọc localStorage sau khi mount để HTML từ server và lần render đầu của client khớp nhau (tránh lỗi hydration).
  useEffect(() => {
    const saved = loadBoxes();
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
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.boxes));
    } catch {
      /* bỏ qua: không lưu được tiến độ */
    }
  }

  function restart() {
    setBoxes({});
    setQueue(vocab.map((v) => v.id));
    setFlipped(false);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* bỏ qua */
    }
  }

  if (!ready) return <p className="progress">Đang tải thẻ…</p>;

  if (!current) {
    return (
      <div className="card">
        <p className="meaning">Đã thuộc hết {vocab.length} từ.</p>
        <div className="row" style={{ justifyContent: "center" }}>
          <button onClick={restart}>Học lại từ đầu</button>
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="progress">Còn {queue.length} thẻ trong lượt ôn</p>
      <div className="card">
        <div className="lemma" lang="ja">{current.lemma}</div>
        {flipped ? (
          <>
            <div className="reading" lang="ja">{current.reading}</div>
            <div className="meaning">{current.meaningVi}</div>
            <div className="progress">{current.pos}</div>
            {current.exampleJa && (
              <div className="example">
                <span lang="ja">{current.exampleJa}</span>
                <br />
                {current.exampleVi}
              </div>
            )}
          </>
        ) : (
          <div className="row" style={{ justifyContent: "center" }}>
            <button onClick={() => setFlipped(true)}>Lật thẻ</button>
          </div>
        )}
      </div>
      {flipped && (
        <div className="row" role="group" aria-label="Đánh giá mức nhớ">
          <button className="rate-1" onClick={() => rate(1)}>Quên</button>
          <button onClick={() => rate(2)}>Khó</button>
          <button onClick={() => rate(3)}>Tốt</button>
          <button className="rate-4" onClick={() => rate(4)}>Dễ</button>
        </div>
      )}
    </>
  );
}
