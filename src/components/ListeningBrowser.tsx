"use client";

import { useState } from "react";
import type { Listening } from "@/data/listening";
import { KEYS } from "@/lib/progress";
import { useLevel } from "@/lib/useLevel";
import { useKnownIds } from "@/lib/useKnownIds";
import ListeningLesson from "./ListeningLesson";

export default function ListeningBrowser({ lessons }: { lessons: Listening[] }) {
  const level = useLevel();
  const [selectedId, setSelectedId] = useState(lessons[0]?.id ?? "");
  const { isKnown, markKnown } = useKnownIds(KEYS.listened);
  const current = lessons.find((l) => l.id === selectedId) ?? lessons[0];
  if (!current) return <p>Chưa có bài nghe.</p>;

  return (
    <div className="study-layout listening-layout">
      <aside className="panel lesson-side">
        <b>Bài nghe {level.name}</b>
        <div className="lesson-list" role="group" aria-label="Danh sách bài nghe">
          {lessons.map((l, i) => (
            <button key={l.id} type="button" aria-pressed={l.id === current.id} className={isKnown(l.id) ? "known" : ""} onClick={() => setSelectedId(l.id)}>
              {i + 1}. {l.title}{isKnown(l.id) && <span aria-label="đã nghe"> ✓</span>}
              <small>{l.kind} · {l.lines.length} câu</small>
            </button>
          ))}
        </div>
        <small>Đã nghe {lessons.filter((l) => isKnown(l.id)).length} / {lessons.length} bài</small>
      </aside>
      <ListeningLesson key={current.id} lesson={current} onFinished={() => markKnown(current.id)} />
    </div>
  );
}
