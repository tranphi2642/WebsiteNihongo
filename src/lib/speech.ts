// Web Speech API (SpeechSynthesis): miễn phí, chạy trên trình duyệt, không gửi dữ liệu lên server của mình.
// Giới hạn: giọng đọc phụ thuộc thiết bị; có máy không cài giọng tiếng Nhật. Khi đó isSpeechSupported()
// vẫn true nhưng hasJapaneseVoice() false, UI cần báo cho người học thay vì im lặng.

export function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

export function pickJapaneseVoice(voices: { lang: string }[]): { lang: string } | undefined {
  return voices.find((v) => v.lang.toLowerCase().replace("_", "-") === "ja-jp")
    ?? voices.find((v) => v.lang.toLowerCase().startsWith("ja"));
}

export function hasJapaneseVoice(): boolean {
  return isSpeechSupported() && pickJapaneseVoice(window.speechSynthesis.getVoices()) !== undefined;
}

export const LEARNER_RATE = 0.85; // chậm hơn một chút cho người mới học
type SpeakOptions = { rate?: number; pitch?: number; onEnd?: () => void; onError?: () => void };

// Giữ tham chiếu tới câu đang đọc: một số trình duyệt thu hồi đối tượng sớm và không gọi onend.
let active: SpeechSynthesisUtterance | null = null;

export function stopSpeaking(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}

// speed là hệ số so với tốc độ cho người mới học (1 = bình thường trong app).
export function speak(text: string, { rate = 1, pitch = 1, onEnd, onError }: SpeakOptions = {}): void {
  if (!isSpeechSupported() || !text.trim()) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // bấm liên tục thì đọc câu mới, không xếp hàng chồng chéo
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = LEARNER_RATE * rate;
  u.pitch = pitch;
  u.onend = onEnd ?? null;
  u.onerror = onError ?? null;
  active = u;
  const voice = pickJapaneseVoice(synth.getVoices());
  if (voice) u.voice = voice as SpeechSynthesisVoice;
  synth.speak(u);
}
