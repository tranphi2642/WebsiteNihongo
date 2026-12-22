"use client";

import { useEffect, useState } from "react";
import { MASTERED_BOX, type Boxes } from "@/lib/srs";
import { KEYS, computeStreak, countMastered, lastDays, percent, readJson, type Activity } from "@/lib/progress";

type Props = { vocabIds: string[]; kanjiIds: string[] };

export default function ProgressView({ vocabIds, kanjiIds }: Props) {
  const [data, setData] = useState<{ boxes: Boxes; known: string[]; activity: Activity } | null>(null);

  // Đọc sau mount: localStorage chỉ có ở trình duyệt, tránh lỗi hydration.
  useEffect(() => {
    setData({
      boxes: readJson<Boxes>(KEYS.boxes, {}),
      known: readJson<string[]>(KEYS.kanjiKnown, []),
      activity: readJson<Activity>(KEYS.activity, {}),
    });
  }, []);

  if (!data) return <p className="progress">Đang tải tiến độ…</p>;

  const today = new Date();
  const vocabDone = countMastered(vocabIds, data.boxes);
  const kanjiDone = data.known.filter((id) => kanjiIds.includes(id)).length;
  const done = vocabDone + kanjiDone;
  const total = vocabIds.length + kanjiIds.length;
  const days = lastDays(data.activity, today, 14);
  const streak = computeStreak(data.activity, today);

  const skills = [
    { label: "Từ vựng", done: vocabDone, total: vocabIds.length, note: `thuộc khi đạt hộp ${MASTERED_BOX}` },
    { label: "Kanji", done: kanjiDone, total: kanjiIds.length, note: "tự đánh dấu đã nhớ" },
  ];

  return (
    <>
      <div className="stat-grid">
        <div className="panel"><small>Tiến độ (từ vựng + kanji)</small><div className="stat">{percent(done, total)}%</div></div>
        <div className="panel"><small>Chuỗi ngày học</small><div className="stat">{streak} ngày</div></div>
        <div className="panel"><small>Đã thuộc</small><div className="stat">{done} mục</div></div>
      </div>

      <h2 className="section-title">Theo kỹ năng</h2>
      <div className="panel">
        {skills.map((s) => (
          <div key={s.label} className="skill-row">
            <span>{s.label}</span>
            <div className="meter" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent(s.done, s.total)} aria-label={s.label}>
              <i style={{ width: `${percent(s.done, s.total)}%` }} />
            </div>
            <span>{s.done}/{s.total}</span>
            <small className="skill-note">{s.note}</small>
          </div>
        ))}
        <small>Kana, ngữ pháp, nghe chưa có cách chấm nên chưa được tính.</small>
      </div>

      <h2 className="section-title">14 ngày gần nhất</h2>
      <div className="cal" role="list">
        {days.map((d) => (
          <i key={d.key} role="listitem" className={`lv${d.level}`} title={`${d.key}: ${d.count} lần`} aria-label={`${d.key}: ${d.count} lần học`} />
        ))}
      </div>
      <p><small>Dữ liệu chỉ lưu trên trình duyệt này. Xoá dữ liệu trình duyệt thì mất tiến độ; đồng bộ giữa thiết bị cần đăng nhập và cơ sở dữ liệu (làm sau).</small></p>
    </>
  );
}
