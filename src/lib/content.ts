import { KANA, type KanaItem } from "@/data/kana";
import { VOCAB, type Vocab } from "@/data/vocab";
import { getSupabase } from "@/lib/supabase";

// Lấy nội dung từ Supabase khi đã cấu hình và có dữ liệu đã duyệt; nếu không thì dùng dữ liệu mẫu.
// Lý do: dựng giao diện được ngay, và lỗi mạng/DB không làm trắng trang học.

export async function getKana(): Promise<KanaItem[]> {
  const supabase = getSupabase();
  if (!supabase) return KANA;
  const { data, error } = await supabase
    .from("kana")
    .select("script, char, romaji, row_group, position")
    .order("script")
    .order("position");
  if (error || !data || data.length === 0) return KANA;
  return data.map((r) => ({ script: r.script, char: r.char, romaji: r.romaji, rowGroup: r.row_group }));
}

export async function getVocab(): Promise<Vocab[]> {
  const supabase = getSupabase();
  if (!supabase) return VOCAB;
  const { data, error } = await supabase
    .from("vocab")
    .select("id, lemma, reading, romaji, pos, meaning_vi, sentence_links(example_sentences(ja, vi))")
    .eq("level", "N5")
    .order("created_at");
  // RLS chỉ trả bản 'published'; chưa có bản đã duyệt thì dùng dữ liệu mẫu.
  if (error || !data || data.length === 0) return VOCAB;
  return data.map((r: any) => {
    const sentence = r.sentence_links?.[0]?.example_sentences;
    return {
      id: r.id,
      lemma: r.lemma,
      reading: r.reading,
      romaji: r.romaji ?? "",
      pos: r.pos,
      meaningVi: r.meaning_vi,
      exampleJa: sentence?.ja ?? "",
      exampleVi: sentence?.vi ?? "",
    };
  });
}
