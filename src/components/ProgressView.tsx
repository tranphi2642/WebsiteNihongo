"use client";

import { useEffect, useState } from "react";
import { KEYS, computeStreak, lastDays, levelSkills, overallPercent, percent, readJson, readLearned, type Activity, type Learned, type LevelIds } from "@/lib/progress";

export default function ProgressView({ ids }: { ids: LevelIds }) {
  const [data, setData] = useState<{ learned: Learned; activity: Activity } | null>(null);

  // Đọc sau mount: localStorage chỉ có ở trình duyệt, tránh lỗi hydration.
  useEffect(() => {
    setData({ learned: readLearned(), activity: readJson<Activity>(KEYS.activity, {}) });
  }, []);

  if (!data) return <p className="progress">Đang tải tiến độ…</p>;

  const today = new Date();
  const skills = levelSkills(ids, data.learned);
  const done = skills.reduce((n, s) => n + s.done, 0);
  const days = lastDays(data.activity, today, 14);
  const streak = computeStreak(data.activity, today);

  return (
    <>
      <div className="stat-grid">
        <div className="panel"><small>Tiến độ chung</small><div className="stat">{overallPercent(skills)}%</div></div>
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
        <small>Kana chưa có cách chấm nên chưa được tính.</small>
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
