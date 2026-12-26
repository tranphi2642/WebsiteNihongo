"use client";

import { useEffect, useState } from "react";
import type { Vocab } from "@/data/vocab";
import { buildQueue, ratingHint, review, type Boxes, type Rating, withoutIds } from "@/lib/srs";
import { useLevel } from "@/lib/useLevel";
import { KEYS, percent, readJson, recordActivity, vocabSummary } from "@/lib/progress";
import { speak } from "@/lib/speech";
import SpeakButton from "./SpeakButton";
import ReviewSummary from "./ReviewSummary";
import { addRating, newSession } from "@/lib/review-session";

const RATINGS: [Rating, string][] = [[1, "Quên"], [2, "Khó"], [3, "Tốt"], [4, "Dễ"]];

// Mặc định theo wireframe, riêng furigana tắt để mặt trước không lộ cách đọc.
const DEFAULT_PREFS = { furigana: false, autoSpeak: true, reverse: false };
type Prefs = typeof DEFAULT_PREFS;
const PREF_LABELS: [keyof Prefs, string][] = [
  ["furigana", "Hiện furigana"],
  ["autoSpeak", "Tự động phát âm khi lật thẻ"],
  ["reverse", "Học theo chiều Việt sang Nhật"],
];

export default function Flashcards({ vocab, item }: { vocab: Vocab[]; item?: string }) {
  const [boxes, setBoxes] = useState<Boxes>({});
  const [queue, setQueue] = useState<string[]>([]);
  const [flipped, setFlipped] = useState(false);
  const [ready, setReady] = useState(false);
  const level = useLevel();
  const [session, setSession] = useState(() => newSession());
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);

  // Đọc localStorage sau khi mount để HTML từ server và lần render đầu của client khớp nhau (tránh lỗi hydration).
  useEffect(() => {
    const saved = readJson<Boxes>(KEYS.boxes, {});
    setBoxes(saved);
    setPrefs({ ...DEFAULT_PREFS, ...readJson<Partial<Prefs>>(KEYS.vocabPrefs, {}) });
    const due = buildQueue(vocab.map((v) => v.id), saved);
    // Mở từ tìm kiếm hoặc mindmap: đưa đúng thẻ đó lên đầu, kể cả khi đã thuộc.
    const wanted = vocab.find((v) => v.id === item || v.lemma === item)?.id;
    setQueue(wanted ? [wanted, ...due.filter((id) => id !== wanted)] : due);
    setReady(true);
  }, [vocab, item]);

  const byId = new Map(vocab.map((v) => [v.id, v]));
  const current = queue[0] ? byId.get(queue[0]) : undefined;

  function togglePref(key: keyof Prefs) {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    if (key === "reverse") setFlipped(false); // đổi chiều học thì úp thẻ lại
    try {
      localStorage.setItem(KEYS.vocabPrefs, JSON.stringify(next));
    } catch {
      /* bỏ qua: không lưu được tùy chọn */
    }
  }

  function rate(rating: Rating) {
    const next = review(queue, boxes, rating);
    const id = queue[0];
    if (id) setSession((s) => addRating(s, id, rating, boxes[id] === undefined));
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

  // Chỉ xoá tiến độ của bộ thẻ đang học; hộp của các cấp khác nằm chung khoá nên phải giữ lại.
  function restart() {
    const next = withoutIds(boxes, vocab.map((v) => v.id));
    setBoxes(next);
    setQueue(vocab.map((v) => v.id));
    setFlipped(false);
    setSession(newSession());
    try {
      localStorage.setItem(KEYS.boxes, JSON.stringify(next));
    } catch {
      /* bỏ qua */
    }
  }

  // Chiều Việt sang Nhật: chưa lật thì không phát âm, vì âm thanh chính là đáp án.
  const speechText = !current || (prefs.reverse && !flipped) ? "" : flipped ? `${current.lemma}。${current.exampleJa}` : current.lemma;

  const autoText = prefs.autoSpeak && flipped ? current?.lemma : undefined;
  useEffect(() => {
    if (autoText) speak(autoText);
  }, [autoText]);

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
        if (speechText) speak(speechText);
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

  // Hết hàng đợi sau khi có chấm thẻ thì hiện tổng kết phiên; mở trang khi đã thuộc hết thì giữ màn cũ.
  if (!current && session.learned.length + session.reviewed.length > 0) {
    return <ReviewSummary session={session} vocab={vocab} onRetry={(ids) => { setSession(newSession()); setQueue(ids); }} />;
  }

  const word = current && (
    <span className="lemma" lang="ja">
      {prefs.furigana && current.reading !== current.lemma ? <ruby>{current.lemma}<rt>{current.reading}</rt></ruby> : current.lemma}
    </span>
  );

  return (
    <div className="split vocab-split">
      <div>
        <div className="deck-head">
          <h1>Từ vựng {level.name} › <b>Tất cả từ</b></h1>
          <span>Đã thuộc {stats.mastered}/{vocab.length} · còn {queue.length} thẻ</span>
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
                {prefs.reverse ? <span className="reading">{current.meaningVi}</span> : word}
                <small>Nhấn hoặc bấm Space để lật thẻ</small>
              </button>
              <div className={`panel face back${flipped ? " revealed" : ""}`} aria-live="polite">
                <span className="badge face-label">Mặt sau</span>
                {flipped ? (
                  <>
                    {prefs.reverse && word}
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
        <div className="panel deck-options">
          <h2>Bộ thẻ</h2>
          {/* Dữ liệu chưa chia bài nên mới có một bộ. */}
          <select aria-label="Bộ thẻ" disabled>
            <option>Tất cả từ {level.name} ({vocab.length})</option>
          </select>
          {PREF_LABELS.map(([key, label]) => (
            <label key={key}>
              <input type="checkbox" checked={prefs[key]} onChange={() => togglePref(key)} /> {label}
            </label>
          ))}
        </div>
        <div className="panel">
          <h2>Phím tắt</h2>
          <small>Space: lật thẻ<br />1 đến 4: chấm Quên, Khó, Tốt, Dễ<br />R: nghe lại</small>
        </div>
      </aside>
    </div>
  );
}
