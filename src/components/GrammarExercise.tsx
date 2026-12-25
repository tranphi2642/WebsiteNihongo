"use client";

import { useState } from "react";
import type { Grammar } from "@/data/grammar";

// Đặt key theo mẫu ở nơi dùng để đổi mẫu là làm lại từ câu 1.
export default function GrammarExercise({ exercises }: { exercises: Grammar["exercises"] }) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState("");
  const [checked, setChecked] = useState(false);
  const q = exercises[index];
  const last = index === exercises.length - 1;

  function next() {
    setIndex(last ? 0 : index + 1);
    setPicked("");
    setChecked(false);
  }

  return (
    <aside className="panel quiz">
      <div className="quiz-head"><h2>Bài tập</h2><small>Câu {index + 1} / {exercises.length}</small></div>
      <small>Điền vào chỗ trống</small>
      <p className="quiz-question" lang="ja">{q.question}</p>
      <small>{q.vi}</small>
      <div className="quiz-body">
        {q.options.map((o) => (
          <button
            key={o} type="button" lang="ja" aria-pressed={picked === o} disabled={checked} onClick={() => setPicked(o)}
            className={checked && o === q.answer ? "right" : checked && picked === o ? "wrong" : ""}
          >{o}</button>
        ))}
        <div role="status">
          {checked && <><b>{picked === q.answer ? "Đúng." : `Chưa đúng. Đáp án: ${q.answer}`}</b> {q.explain}</>}
        </div>
        <button type="button" className="btn primary" disabled={!picked} onClick={checked ? next : () => setChecked(true)}>
          {!checked ? "Kiểm tra" : last ? "Làm lại" : "Câu tiếp"}
        </button>
      </div>
    </aside>
  );
}
