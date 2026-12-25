"use client";

import { useState } from "react";
import type { Question } from "@/data/listening";

type Props = { title: string; instruction?: string; questions: Question[]; lang?: string };

// Đặt key theo bài ở nơi dùng để đổi bài là làm lại từ câu 1. lang: ngôn ngữ của câu hỏi và lựa chọn.
export default function ChoiceQuiz({ title, instruction, questions, lang }: Props) {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState("");
  const [checked, setChecked] = useState(false);
  const q = questions[index];
  const last = index === questions.length - 1;

  function next() {
    setIndex(last ? 0 : index + 1);
    setPicked("");
    setChecked(false);
  }

  return (
    <aside className="panel quiz">
      <div className="quiz-head"><h2>{title}</h2><small>Câu {index + 1} / {questions.length}</small></div>
      {instruction && <small>{instruction}</small>}
      <p className="quiz-question" lang={lang}>{q.question}</p>
      {q.vi && <small>{q.vi}</small>}
      <div className="quiz-body">
        {q.options.map((o) => (
          <button
            key={o} type="button" lang={lang} aria-pressed={picked === o} disabled={checked} onClick={() => setPicked(o)}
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
