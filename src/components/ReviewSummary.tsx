"use client";

import { useState } from "react";
import Link from "next/link";
import type { Vocab } from "@/data/vocab";
import { formatDuration, type ReviewSession } from "@/lib/review-session";
import { KEYS, computeStreak, readJson, type Activity } from "@/lib/progress";
import { useLevel } from "@/lib/useLevel";
import SpeakButton from "./SpeakButton";

type Props = { session: ReviewSession; vocab: Vocab[]; onRetry: (ids: string[]) => void };

export default function ReviewSummary({ session, vocab, onRetry }: Props) {
  const level = useLevel();
  // Chốt thời gian và chuỗi ngày một lần lúc màn hiện ra, không đổi khi render lại.
  const [end] = useState(() => ({ at: Date.now(), streak: computeStreak(readJson<Activity>(KEYS.activity, {}), new Date()) }));
  const words = vocab.filter((v) => session.forgotten.includes(v.id));
  const stats = [["Từ mới đã học", session.learned.length], ["Đã ôn lại", session.reviewed.length], ["Chuỗi ngày", end.streak]] as const;
  const ratings = [["Quên", session.ratings[1]], ["Khó", session.ratings[2]], ["Tốt", session.ratings[3]], ["Dễ", session.ratings[4]]] as const;

  return (
    <div className="summary">
      <h1>Xong phiên ôn</h1>
      <p className="lead">{session.learned.length + session.reviewed.length} thẻ · {formatDuration(end.at - session.startedAt)}</p>
      <div className="stat-grid">
        {stats.map(([label, n]) => <div key={label} className="panel"><small>{label}</small><div className="stat">{n}</div></div>)}
      </div>
      <div className="panel">
        <h2>Cách bạn chấm</h2>
        <div className="counts counts-4">
          {ratings.map(([label, n]) => <div key={label}><div className="stat">{n}</div><small>{label}</small></div>)}
        </div>
      </div>
      {words.length > 0 && (
        <div className="panel kanji-words">
          <h2>Từ cần xem lại</h2>
          <ul>
            {words.map((w) => (
              <li key={w.id}><b lang="ja">{w.lemma}</b><small><span lang="ja">{w.reading}</span> · {w.meaningVi}</small><SpeakButton text={w.lemma} quiet /></li>
            ))}
          </ul>
        </div>
      )}
      <div className="row">
        {words.length > 0 && <button type="button" className="btn primary" onClick={() => onRetry(words.map((w) => w.id))}>Ôn lại các từ đã quên</button>}
        <Link href={`/${level.id}`} className="btn">Về trang chủ</Link>
      </div>
    </div>
  );
}
