"use client";

import { useEffect, useState } from "react";
import { hasJapaneseVoice, isSpeechSupported, speak } from "@/lib/speech";

// Trình duyệt nạp danh sách giọng bất đồng bộ, nên kiểm tra sau mount và khi voiceschanged.
export default function SpeakButton({ text, label = "Nghe", quiet = false }: { text: string; label?: string; quiet?: boolean }) {
  const [state, setState] = useState<"unknown" | "ok" | "novoice" | "unsupported">("unknown");

  useEffect(() => {
    if (!isSpeechSupported()) { setState("unsupported"); return; }
    const update = () => setState(hasJapaneseVoice() ? "ok" : "novoice");
    update();
    window.speechSynthesis.addEventListener("voiceschanged", update);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", update);
  }, []);

  if (state === "unsupported") return quiet ? null : <small>Trình duyệt không hỗ trợ phát âm.</small>;
  return (
    <span className="speak">
      <button type="button" className="btn" onClick={() => speak(text)} aria-label={`${label}: ${text}`}>
        {label}
      </button>
      {state === "novoice" && !quiet && <small> Máy chưa có giọng tiếng Nhật, âm thanh có thể không đúng.</small>}
    </span>
  );
}
