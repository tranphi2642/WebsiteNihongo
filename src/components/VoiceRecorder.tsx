"use client";

import { useEffect, useRef, useState } from "react";

const MAX_MS = 5000; // đủ cho một âm hoặc một từ, và không để micro mở quên

// Ghi âm rồi nghe lại để tự so với mẫu. Âm thanh chỉ nằm trong bộ nhớ trình duyệt, không gửi đi đâu.
export default function VoiceRecorder({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "starting" | "recording">("idle");
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function start() {
    setError("");
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError("Trình duyệt không hỗ trợ ghi âm.");
      return;
    }
    setStatus("starting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const release = () => stream.getTracks().forEach((t) => t.stop());
      if (!alive.current) return release(); // đã đổi sang chữ khác trong lúc chờ cấp quyền
      const rec = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      const timer = setTimeout(() => rec.state === "recording" && rec.stop(), MAX_MS);
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        clearTimeout(timer);
        release();
        if (!alive.current) return;
        setUrl(URL.createObjectURL(new Blob(chunks, { type: rec.mimeType })));
        setStatus("idle");
      };
      recorder.current = rec;
      rec.start();
      setStatus("recording");
    } catch {
      if (!alive.current) return;
      setStatus("idle");
      setError("Không dùng được micro. Hãy kiểm tra micro và quyền truy cập của trình duyệt.");
    }
  }

  return (
    <div className="recorder">
      <div className="recorder-row">
        <button
          type="button" className="btn primary" disabled={status === "starting"}
          onClick={() => (status === "recording" ? recorder.current?.stop() : start())}
        >
          {status === "recording" ? "Dừng" : "Ghi âm"}
        </button>
        <small>{status === "recording" ? "Đang ghi…" : <>Nhấn, đọc “<span lang="ja">{text}</span>”, rồi dừng</>}</small>
      </div>
      {url && <audio controls src={url} aria-label="Bản ghi của bạn" />}
      {error && <small className="alert" role="alert">{error}</small>}
    </div>
  );
}
