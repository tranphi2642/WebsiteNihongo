import { KANA, type KanaItem } from "@/data/kana";
import { VOCAB, type Vocab } from "@/data/vocab";
import { KANJI, type Kanji } from "@/data/kanji";
import { GRAMMAR, type Grammar } from "@/data/grammar";
import { LISTENING, type Listening } from "@/data/listening";
import { MINDMAP_GRAMMAR_GROUPS, MINDMAP_KANJI_KO } from "@/data/datasample.js";
import { layoutTree, type MindDoc } from "@/lib/mindmap";
import type { LevelName } from "@/lib/levels";

// Điểm duy nhất các trang lấy nội dung. Hiện đọc từ src/data/datasample.js.
// Hàm để async sẵn: khi nối CSDL (xem src/lib/supabase.ts) chỉ sửa thân hàm, không đổi nơi gọi.

export async function getKana(): Promise<KanaItem[]> {
  return KANA;
}

export async function getVocab(level: LevelName): Promise<Vocab[]> {
  return VOCAB.filter((x) => x.level === level);
}

export async function getKanji(level: LevelName): Promise<Kanji[]> {
  return KANJI.filter((x) => x.level === level);
}

export async function getGrammar(level: LevelName): Promise<Grammar[]> {
  return GRAMMAR.filter((x) => x.level === level);
}

export async function getListening(level: LevelName): Promise<Listening[]> {
  return LISTENING.filter((x) => x.level === level);
}

export async function getMindmapTemplates(level: LevelName): Promise<MindDoc[]> {
  if (level !== "N5") return []; // mẫu có sẵn mới soạn cho N5
  const byId = new Map(GRAMMAR.map((g) => [g.id, g]));
  return [
    layoutTree("Kanji chứa chữ 子", MINDMAP_KANJI_KO),
    layoutTree("Nhóm mẫu ngữ pháp", {
      kind: "root", label: "Ngữ pháp N5",
      children: MINDMAP_GRAMMAR_GROUPS.map((group) => ({
        kind: "note", label: group.label,
        children: group.ids.map((id) => ({ kind: "grammar", label: byId.get(id)!.pattern, meaning: byId.get(id)!.meaningVi })),
      })),
    }),
  ];
}
