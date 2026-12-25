"use client";

import { useEffect, useState } from "react";
import { hasJapaneseVoice, isSpeechSupported } from "./speech.ts";

export type VoiceStatus = "unknown" | "ok" | "novoice" | "unsupported";
export const NO_VOICE_NOTE = "Máy chưa có giọng tiếng Nhật, âm thanh có thể không đúng.";

// Trình duyệt nạp danh sách giọng bất đồng bộ, nên kiểm tra sau mount và khi voiceschanged.
export function useVoiceStatus(): VoiceStatus {
  const [status, setStatus] = useState<VoiceStatus>("unknown");
  useEffect(() => {
    if (!isSpeechSupported()) { setStatus("unsupported"); return; }
    const update = () => setStatus(hasJapaneseVoice() ? "ok" : "novoice");
    update();
    window.speechSynthesis.addEventListener("voiceschanged", update);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", update);
  }, []);
  return status;
}
