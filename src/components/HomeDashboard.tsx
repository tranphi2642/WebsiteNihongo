"use client";

import Link from "next/link";
import { useLevel } from "@/lib/useLevel";
import { useEffect, useState } from "react";
import type { Boxes } from "@/lib/srs";
import { KEYS, computeStreak, dayKey, percent, readJson, vocabSummary, type Activity } from "@/lib/progress";

type Counts = { kana: number; vocab: number; kanji: number; grammar: number };
type Props = { name: string | null; counts: Counts; vocabIds: string[]; kanjiIds: string[] };

// Số liệu lấy từ localStorage nên chỉ tính sau khi mount (tránh lỗi hydration); lần render đầu hiện 0.
export default function HomeDashboard({ name, counts, vocabIds, kanjiIds }: Props) {
  const [boxes, setBoxes] = useState<Boxes>({});
  const [known, setKnown] = useState<string[]>([]);
  const [activity, setActivity] = useState<Activity>({});
  const level = useLevel();
  const base = `/${level.id}`;

  useEffect(() => {
    setBoxes(readJson<Boxes>(KEYS.boxes, {}));
    setKnown(readJson<string[]>(KEYS.kanjiKnown, []));
    setActivity(readJson<Activity>(KEYS.activity, {}));
  }, []);

  const v = vocabSummary(vocabIds, boxes);
  const kanjiDone = known.filter((id) => kanjiIds.includes(id)).length;
  const overall = percent(v.mastered + kanjiDone, vocabIds.length + kanjiIds.length);
  const today = new Date();
  const streak = computeStreak(activity, today);
  const todayCount = activity[dayKey(today)] ?? 0;

  const skills = [
    { href: "/kana", icon: "あ", name: "Kana và phát âm", sub: `${counts.kana} ký tự`, pct: null },
    { href: `${base}/vocab`, icon: "語", name: "Từ vựng", sub: `${v.mastered}/${counts.vocab} từ`, pct: percent(v.mastered, counts.vocab) },
    { href: `${base}/kanji`, icon: "漢", name: "Kanji", sub: `${kanjiDone}/${counts.kanji} chữ`, pct: percent(kanjiDone, counts.kanji) },
    { href: `${base}/grammar`, icon: "文", name: "Ngữ pháp", sub: `${counts.grammar} mẫu câu`, pct: null },
    { href: `${base}/listening`, icon: "聴", name: "Luyện nghe", sub: "Sắp có", pct: null },
    { href: `${base}/mindmap`, icon: "図", name: "Mindmap", sub: "Sắp có", pct: null },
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
          <p><small>Kana và ngữ pháp chưa có cách chấm tiến độ nên chưa hiện thanh.</small></p>
        </div>
      </section>

      <aside className="home-side">
        <div className="panel">
          <b>Tiến độ {level.name}</b>
          <div className="meter" style={{ marginTop: 12, height: 12 }}><i style={{ width: `${overall}%` }} /></div>
          <div className="cta-sm" style={{ marginTop: 8 }}>{overall}% (từ vựng và kanji) · <Link href={`${base}/progress`}>Chi tiết</Link></div>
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
