import { KANA, type KanaItem } from "@/data/kana";
import { VOCAB, type Vocab } from "@/data/vocab";
import { KANJI, type Kanji } from "@/data/kanji";
import { GRAMMAR, type Grammar } from "@/data/grammar";
import { LISTENING, type Listening } from "@/data/listening";

// Điểm duy nhất các trang lấy nội dung. Hiện đọc từ src/data/datasample.js.
// Hàm để async sẵn: khi nối CSDL (xem src/lib/supabase.ts) chỉ sửa thân hàm, không đổi nơi gọi.

export async function getKana(): Promise<KanaItem[]> {
  return KANA;
}

export async function getVocab(): Promise<Vocab[]> {
  return VOCAB;
}

export async function getKanji(): Promise<Kanji[]> {
  return KANJI;
}

export async function getGrammar(): Promise<Grammar[]> {
  return GRAMMAR;
}

export async function getListening(): Promise<Listening[]> {
  return LISTENING;
}
