"use client";

import Link from "next/link";
import { useLevel } from "@/lib/useLevel";
import { useEffect, useState } from "react";
import { KEYS, computeStreak, dayKey, levelSkills, overallPercent, percent, readJson, readLearned, vocabSummary, type Activity, type LevelIds, type Learned } from "@/lib/progress";

type Props = { name: string | null; kanaCount: number; ids: LevelIds };
const EMPTY: Learned = { boxes: {}, kanji: [], grammar: [], listened: [] };

// Số liệu lấy từ localStorage nên chỉ tính sau khi mount (tránh lỗi hydration); lần render đầu hiện 0.
export default function HomeDashboard({ name, kanaCount, ids }: Props) {
  const [learned, setLearned] = useState<Learned>(EMPTY);
  const [activity, setActivity] = useState<Activity>({});
  const [maps, setMaps] = useState(0);
  const level = useLevel();
  const base = `/${level.id}`;

  useEffect(() => {
    setLearned(readLearned());
    setActivity(readJson<Activity>(KEYS.activity, {}));
    const saved = readJson<unknown>(KEYS.mindmaps, []);
    setMaps(Array.isArray(saved) ? saved.length : 0);
  }, []);

  const v = vocabSummary(ids.vocab, learned.boxes);
  const byKey = levelSkills(ids, learned);
  const overall = overallPercent(byKey);
  const today = new Date();
  const streak = computeStreak(activity, today);
  const todayCount = activity[dayKey(today)] ?? 0;

  const card = (key: keyof LevelIds, unit: string) => {
    const s = byKey.find((x) => x.key === key)!;
    return { sub: `${s.done}/${s.total} ${unit}`, pct: percent(s.done, s.total) };
  };
  const skills = [
    { href: "/kana", icon: "あ", name: "Kana và phát âm", sub: `${kanaCount} ký tự`, pct: null },
    { href: `${base}/vocab`, icon: "語", name: "Từ vựng", ...card("vocab", "từ") },
    { href: `${base}/kanji`, icon: "漢", name: "Kanji", ...card("kanji", "chữ") },
    { href: `${base}/grammar`, icon: "文", name: "Ngữ pháp", ...card("grammar", "mẫu câu") },
    { href: `${base}/listening`, icon: "聴", name: "Luyện nghe", ...card("listening", "bài nghe") },
    { href: `${base}/mindmap`, icon: "図", name: "Mindmap", sub: `${maps} sơ đồ của bạn`, pct: null },
  ];

  return (
    <div className="home-grid">
      <section className="home-main">
        <div className="panel today">
          <div>
            <div className="cta-sm">Hôm nay</div>
            <h1>Chào {name ?? "bạn"}, sẵn sàng học {level.name}?</h1>
            <div className="cta-sm">{v.due} thẻ cần ôn · {v.fresh} từ mới</div>
          </div>
          <Link href={`${base}/vocab`} className="btn cta">Bắt đầu ôn tập</Link>
        </div>

        <div>
          <h2 className="section-title" style={{ marginTop: 0 }}>Luyện theo kỹ năng</h2>
          <div className="skill-grid">
            {skills.map((s) => (
              <Link key={s.href} href={s.href} className="panel skill-card">
                <div className="skill-icon" lang="ja">{s.icon}</div>
                <div className="name">{s.name}</div>
                <div className="cta-sm">{s.sub}</div>
                {s.pct !== null && <div className="meter"><i style={{ width: `${s.pct}%` }} /></div>}
              </Link>
            ))}
          </div>
          <p><small>Kana chưa có cách chấm tiến độ nên chưa hiện thanh.</small></p>
        </div>
      </section>

      <aside className="home-side">
        <div className="panel">
          <b>Tiến độ {level.name}</b>
          <div className="meter" style={{ marginTop: 12, height: 12 }}><i style={{ width: `${overall}%` }} /></div>
          <div className="cta-sm" style={{ marginTop: 8 }}>{overall}% (từ vựng, kanji, ngữ pháp, nghe) · <Link href={`${base}/progress`}>Chi tiết</Link></div>
        </div>
        <div className="panel">
          <b>Chuỗi ngày học</b>
          <div className="stat" style={{ marginTop: 8 }}>{streak} ngày</div>
          <div className="cta-sm">Hôm nay đã học {todayCount} lần</div>
        </div>
        <div className="panel">
          <b>Đề thi thử {level.name}</b>
          <div className="cta-sm" style={{ marginTop: 8 }}>Chưa có đề. Tính năng sắp có.</div>
          <Link href={`${base}/mock-test`} className="btn outline">Xem trang Luyện thi</Link>
        </div>
      </aside>
    </div>
  );
}
