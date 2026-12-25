"use client";

import { speak } from "@/lib/speech";
import { NO_VOICE_NOTE, useVoiceStatus } from "@/lib/useVoiceStatus";

export default function SpeakButton({ text, label = "Nghe", quiet = false }: { text: string; label?: string; quiet?: boolean }) {
  const state = useVoiceStatus();

  if (state === "unsupported") return quiet ? null : <small>Trình duyệt không hỗ trợ phát âm.</small>;
  return (
    <span className="speak">
      <button type="button" className="btn" onClick={() => speak(text)} aria-label={`${label}: ${text}`}>
        {label}
      </button>
      {state === "novoice" && !quiet && <small> {NO_VOICE_NOTE}</small>}
    </span>
  );
}
