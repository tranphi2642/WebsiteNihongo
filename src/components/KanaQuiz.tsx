"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { KanaItem, KanaScript } from "@/data/kana";
import type { Question } from "@/data/listening";
import { makeKanaQuiz } from "@/lib/kana-quiz";
import ChoiceQuiz from "./ChoiceQuiz";
import SpeakButton from "./SpeakButton";
import WritingPad from "./WritingPad";

export default function KanaQuiz({ kana, script, romaji }: { kana: KanaItem[]; script: KanaScript; romaji: string }) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [index, setIndex] = useState(0);
  const [sample, setSample] = useState(true);

  // Xáo trộn sau khi mount: làm trên server thì HTML và trình duyệt sẽ lệch nhau.
  useEffect(() => setQuestions(makeKanaQuiz(kana, script, romaji)), [kana, script, romaji]);

  if (!questions.length) return <p className="progress">Đang tạo câu hỏi…</p>;
  const char = questions[index].question;
  const rowStart = kana.find((k) => k.script === script && k.romaji === romaji)?.rowGroup;
  const first = kana.find((k) => k.script === script && k.rowGroup === rowStart)?.char;

  return (
    <>
      <div className="head">
        <h1>Kiểm tra nhanh: hàng <span lang="ja">{first}</span></h1>
        <Link className="btn" href={`/kana?script=${script}&item=${romaji}`}>Thoát</Link>
      </div>
      <div className="split kana-split">
        <ChoiceQuiz
          title="Ký tự này đọc là gì?" questions={questions} questionLang="ja" onIndex={setIndex}
          after={(q) => <SpeakButton text={q.question} label="Nghe" />}
        />
        <div className="panel writing">
          <h2>Viết thử</h2>
          <div className="kana-sample" lang="ja" aria-hidden={!sample}>{sample ? char : "？"}</div>
          <WritingPad key={char} label={`Ô viết thử chữ ${char}`} />
          <button type="button" className="btn" onClick={() => setSample(!sample)}>{sample ? "Ẩn chữ mẫu" : "So với mẫu"}</button>
          <small>Bạn tự so với chữ mẫu, chưa chấm điểm nét viết.</small>
        </div>
      </div>
    </>
  );
}
