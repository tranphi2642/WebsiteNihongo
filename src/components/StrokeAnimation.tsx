"use client";

import { useEffect, useState } from "react";
import { strokeFile } from "@/lib/strokes";

const STEP = 0.7; // giây cho mỗi nét

// Vẽ lần lượt từng nét. Đặt key theo ký tự ở nơi dùng để đổi chữ là chạy lại từ đầu.
export default function StrokeAnimation({ char }: { char: string }) {
  const [paths, setPaths] = useState<string[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    fetch(`/kanjivg/${strokeFile(char)}`, { signal: abort.signal })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
      .then((text) => {
        const doc = new DOMParser().parseFromString(text, "image/svg+xml");
        setPaths(Array.from(doc.querySelectorAll("path"), (p) => p.getAttribute("d") ?? ""));
      })
      .catch(() => { if (!abort.signal.aborted) setFailed(true); });
    return () => abort.abort();
  }, [char]);

  if (failed) return <small>Không tải được thứ tự nét.</small>;
  if (!paths) return <small>Đang tải…</small>;

  return (
    <button type="button" className="strokes" onClick={() => setRun(run + 1)} aria-label={`Thứ tự ${paths.length} nét của chữ ${char}. Bấm để xem lại.`}>
      <svg viewBox="0 0 109 109" aria-hidden="true">
        <g className="ghost">{paths.map((d, i) => <path key={i} d={d} />)}</g>
        <g key={run}>
          {paths.map((d, i) => <path key={i} d={d} pathLength={1} className="draw" style={{ animationDelay: `${i * STEP}s` }} />)}
        </g>
      </svg>
    </button>
  );
}
