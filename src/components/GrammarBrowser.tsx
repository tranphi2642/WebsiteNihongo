"use client";

import { useState } from "react";
import type { Grammar } from "@/data/grammar";
import { KEYS } from "@/lib/progress";
import { pickId } from "@/lib/pick";
import { useKnownIds } from "@/lib/useKnownIds";
import SpeakButton from "./SpeakButton";
import ChoiceQuiz from "./ChoiceQuiz";

export default function GrammarBrowser({ grammar, item }: { grammar: Grammar[]; item?: string }) {
  const [selectedId, setSelectedId] = useState(() => pickId(grammar, item, (g) => g.pattern));
  const { isKnown, toggleKnown } = useKnownIds(KEYS.grammarKnown);
  const current = grammar.find((g) => g.id === selectedId) ?? grammar[0];
  if (!current) return <p>Chưa có mẫu ngữ pháp.</p>;

  return (
    <div className="study-layout">
      <aside className="panel lesson-side">
        <div className="lesson-list" role="group" aria-label="Danh sách mẫu ngữ pháp">
          {grammar.map((g) => (
            <button
              key={g.id} type="button" lang="ja" aria-pressed={g.id === current.id}
              className={isKnown(g.id) ? "known" : ""} onClick={() => setSelectedId(g.id)}
            >{g.pattern}{isKnown(g.id) && <span aria-label="đã nhớ"> ✓</span>}</button>
          ))}
        </div>
        <small>Đã học {grammar.filter((g) => isKnown(g.id)).length} / {grammar.length} mẫu</small>
      </aside>

      <section className="panel study-main" aria-label="Chi tiết mẫu ngữ pháp">
        <div>
          <h2 lang="ja" className="grammar-pattern">{current.pattern}</h2>
          <small>Nghĩa: {current.meaningVi}</small>
        </div>
        <div className="grammar-structure"><small>Cấu trúc</small><b>{current.structure}</b></div>
        <p>{current.explanationVi}</p>
        <div className="grammar-examples">
          <h3>Ví dụ</h3>
          {current.examples.map((e, i) => (
            <div key={e.ja} className="grammar-ex">
              <div>
                <span lang="ja">{e.ja}</span>
                <small lang="ja">{e.kana}</small>
                <small>{e.vi}</small>
              </div>
              <SpeakButton text={e.kana} quiet={i > 0} />
            </div>
          ))}
        </div>
        <p className="grammar-mistake"><b>Lỗi hay gặp:</b> {current.mistake}</p>
        <p className="grammar-confusable"><small>Dễ nhầm với:</small> <span className="chip" lang="ja">{current.confusable}</span></p>
        <button type="button" className="btn" onClick={() => toggleKnown(current.id)}>
          {isKnown(current.id) ? "Bỏ đánh dấu đã nhớ" : "Đánh dấu đã nhớ"}
        </button>
        <small>Bản nháp, chưa được người biết tiếng Nhật duyệt.</small>
      </section>

      <ChoiceQuiz key={current.id} title="Bài tập" instruction="Điền vào chỗ trống" questions={current.exercises} lang="ja" />
    </div>
  );
}
