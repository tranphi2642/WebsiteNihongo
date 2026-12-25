"use client";

import { useEffect, useRef, useState } from "react";
import type { Listening } from "@/data/listening";
import { segments, toKana } from "@/lib/listening";
import { percent } from "@/lib/progress";
import { speak, stopSpeaking } from "@/lib/speech";
import { NO_VOICE_NOTE, useVoiceStatus } from "@/lib/useVoiceStatus";
import ChoiceQuiz from "./ChoiceQuiz";
import Dictation from "./Dictation";

const SPEEDS = [0.75, 1, 1.25];
const MODES = [["comprehension", "Nghe hiểu"], ["dictation", "Chép chính tả"]] as const;
const TOGGLES = [["script", "Hiện bản gốc tiếng Nhật"], ["translation", "Hiện bản dịch"], ["furigana", "Hiện furigana"]] as const;

// Nơi dùng phải đặt key theo bài: đổi bài thì component bị gỡ, âm thanh dừng và trạng thái làm lại từ đầu.
export default function ListeningLesson({ lesson, onFinished }: { lesson: Listening; onFinished: () => void }) {
  const voice = useVoiceStatus();
  const [mode, setMode] = useState<(typeof MODES)[number][0]>("comprehension");
  const [show, setShow] = useState({ script: false, translation: false, furigana: false });
  const [playing, setPlaying] = useState(-1);
  const [speed, setSpeed] = useState(1);
  const [repeat, setRepeat] = useState(false);
  // Ref để vòng phát đang chạy đọc được tùy chọn mới nhất.
  const options = useRef({ speed, repeat });
  options.current = { speed, repeat };
  const run = useRef(0); // mỗi lần phát hoặc dừng tăng 1, callback của lần cũ bị bỏ qua

  useEffect(() => () => { run.current++; stopSpeaking(); }, []);

  const speakers = [...new Set(lesson.lines.map((l) => l.speaker))];

  function stop() {
    run.current++;
    stopSpeaking();
    setPlaying(-1);
  }

  // Đọc từng câu một để đánh dấu câu đang phát và tránh trình duyệt ngắt giữa đoạn dài.
  function play(from: number, onlyOne = false) {
    const id = ++run.current;
    const step = (i: number) => {
      if (id !== run.current) return;
      if (i >= lesson.lines.length) {
        if (from === 0) onFinished();
        if (options.current.repeat) step(0);
        else setPlaying(-1);
        return;
      }
      setPlaying(i);
      const line = lesson.lines[i];
      speak(toKana(line.text), {
        rate: options.current.speed,
        pitch: speakers.indexOf(line.speaker) === 0 ? 1 : 1.3, // phân biệt hai người khi máy chỉ có một giọng
        onEnd: () => { if (id !== run.current) return; if (onlyOne) setPlaying(-1); else step(i + 1); },
        onError: () => { if (id === run.current) setPlaying(-1); },
      });
    };
    step(from);
  }

  return (
    <>
      <section className="panel study-main" aria-label="Trình phát bài nghe">
        <div className="chips">
          {MODES.map(([value, label]) => (
            <button key={value} type="button" className="chip" aria-pressed={mode === value} onClick={() => { stop(); setMode(value); }}>{label}</button>
          ))}
        </div>
        <h2 className="lesson-title">{lesson.title}</h2>

        {voice === "unsupported" ? (
          <p className="alert">Trình duyệt không hỗ trợ phát âm.</p>
        ) : (
          <div className="player">
            <div className="player-row">
              <button type="button" className="btn primary" onClick={() => (playing < 0 ? play(0) : stop())}>{playing < 0 ? "Phát" : "Dừng"}</button>
              <div className="meter" aria-hidden="true"><i style={{ width: `${percent(playing + 1, lesson.lines.length)}%` }} /></div>
              <small>{playing < 0 ? `${lesson.lines.length} câu` : `Câu ${playing + 1} / ${lesson.lines.length}`}</small>
            </div>
            <div className="player-row">
              <span>Tốc độ</span>
              {SPEEDS.map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={speed === s} onClick={() => setSpeed(s)}>{s}×</button>
              ))}
              <label><input type="checkbox" checked={repeat} onChange={() => setRepeat(!repeat)} /> Lặp lại</label>
            </div>
            {voice === "novoice" && <small>{NO_VOICE_NOTE}</small>}
          </div>
        )}

        {mode === "comprehension" && (
          <>
            <div className="toggles">
              {TOGGLES.map(([key, label]) => (
                <label key={key}>
                  <input type="checkbox" checked={show[key]} disabled={key === "furigana" && !show.script} onChange={() => setShow({ ...show, [key]: !show[key] })} /> {label}
                </label>
              ))}
            </div>
            {show.script || show.translation ? (
              <ol className="transcript">
                {lesson.lines.map((line, i) => (
                  <li key={i}>
                    <button type="button" aria-current={playing === i} onClick={() => play(i)}>
                      <b>{line.speaker}</b>
                      <span>
                        {show.script && (
                          <span lang="ja">
                            {segments(line.text).map((s, k) => (s.ruby && show.furigana ? <ruby key={k}>{s.base}<rt>{s.ruby}</rt></ruby> : s.base))}
                          </span>
                        )}
                        {show.translation && <small>{line.vi}</small>}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            ) : (
              <small>Bật bản gốc để xem lời thoại. Bấm vào một câu để nghe từ câu đó.</small>
            )}
          </>
        )}
        <small>Bản nháp, chưa được người biết tiếng Nhật duyệt.</small>
      </section>

      {mode === "comprehension" ? (
        <ChoiceQuiz title="Câu hỏi" questions={lesson.questions} />
      ) : (
        <Dictation lines={lesson.lines} onPlay={(i) => play(i, true)} />
      )}
    </>
  );
}
