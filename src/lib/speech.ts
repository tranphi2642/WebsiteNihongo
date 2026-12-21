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

export function speak(text: string): void {
  if (!isSpeechSupported() || !text.trim()) return;
  const synth = window.speechSynthesis;
  synth.cancel(); // bấm liên tục thì đọc câu mới, không xếp hàng chồng chéo
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = 0.85; // chậm hơn một chút cho người mới học
  const voice = pickJapaneseVoice(synth.getVoices());
  if (voice) u.voice = voice as SpeechSynthesisVoice;
  synth.speak(u);
}
