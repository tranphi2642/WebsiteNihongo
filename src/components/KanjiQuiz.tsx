"use client";

import { useState } from "react";
import type { Kanji } from "@/data/kanji";
import type { Vocab } from "@/data/vocab";
import { makeQuiz, type Quiz, type QuizKind } from "@/lib/kanji-quiz";

const KINDS: [QuizKind, string][] = [["reading", "Chọn cách đọc đúng"], ["meaning", "Chọn nghĩa đúng"], ["word", "Ghép kanji với từ"]];

// Đặt key theo chữ ở nơi dùng để đổi chữ là bỏ câu hỏi cũ.
export default function KanjiQuiz({ target, kanji, vocab }: { target: Kanji; kanji: Kanji[]; vocab: Vocab[] }) {
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [picked, setPicked] = useState("");
  const hasWord = vocab.some((v) => v.lemma.includes(target.char));

  function open(kind: QuizKind) {
    setQuiz(makeQuiz(kind, target, kanji, vocab));
    setPicked("");
  }

  return (
    <div className="panel quiz">
      <h2>Bài tập nhanh</h2>
      {KINDS.map(([kind, label]) => (
        <button key={kind} type="button" disabled={kind === "word" && !hasWord} onClick={() => open(kind)}>
          {label}
        </button>
      ))}
      {quiz && (
        <div className="quiz-body">
          <p>{quiz.question}</p>
          {quiz.options.map((o) => (
            <button
              key={o} type="button" disabled={picked !== ""} onClick={() => setPicked(o)}
              className={picked && o === quiz.answer ? "right" : picked === o ? "wrong" : ""}
            >{o}</button>
          ))}
          <small role="status">
            {picked && (picked === quiz.answer ? "Đúng." : `Chưa đúng. Đáp án: ${quiz.answer}`)}
          </small>
        </div>
      )}
    </div>
  );
}
