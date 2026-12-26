// Tiến độ học lưu ở localStorage (quyết định của người dùng). Thuần hàm để test; phần đọc/ghi nằm cuối file.
// Nhật ký hoạt động: { "2026-12-21": 12 } = số lần học trong ngày đó, tính theo giờ địa phương của trình duyệt.
import { MASTERED_BOX, type Boxes } from "./srs.ts";

export type Activity = Record<string, number>;

export const KEYS = {
  boxes: "nihongo-n5-boxes",
  kanjiKnown: "nihongo-n5-kanji-known",
  grammarKnown: "nihongo-n5-grammar-known",
  listened: "nihongo-n5-listened",
  mindmaps: "nihongo-n5-mindmaps",
  mindmapDraft: "nihongo-n5-mindmap-draft",
  activity: "nihongo-n5-activity",
  vocabPrefs: "nihongo-n5-vocab-prefs",
} as const;

// Dùng giờ địa phương, không dùng toISOString (UTC) vì sẽ lệch ngày với người ở UTC+7 sau 17h.
export function dayKey(d: Date): string {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
}

// Chuỗi ngày liên tiếp tính tới hôm nay; nếu hôm nay chưa học thì vẫn giữ chuỗi của hôm qua (chưa bị ngắt).
export function computeStreak(activity: Activity, today: Date): number {
  let day = (activity[dayKey(today)] ?? 0) > 0 ? today : addDays(today, -1);
  let streak = 0;
  while ((activity[dayKey(day)] ?? 0) > 0) {
    streak++;
    day = addDays(day, -1);
  }
  return streak;
}

// n ngày gần nhất, cũ trước, mới sau; level 0 = không học, 1 = ít (<10 lần), 2 = nhiều.
export function lastDays(activity: Activity, today: Date, n: number): { key: string; count: number; level: 0 | 1 | 2 }[] {
  return Array.from({ length: n }, (_, i) => {
    const key = dayKey(addDays(today, i - (n - 1)));
    const count = activity[key] ?? 0;
    return { key, count, level: (count === 0 ? 0 : count < 10 ? 1 : 2) as 0 | 1 | 2 };
  });
}

export function countMastered(ids: string[], boxes: Boxes): number {
  return ids.filter((id) => (boxes[id] ?? 0) >= MASTERED_BOX).length;
}

// Từ vựng: "mới" = chưa chấm lần nào; "cần ôn" = đã học nhưng chưa thuộc (hộp 1..MASTERED_BOX-1, hoặc 0 sau khi chọn Quên).
export function vocabSummary(ids: string[], boxes: Boxes): { fresh: number; due: number; mastered: number } {
  let fresh = 0, due = 0, mastered = 0;
  for (const id of ids) {
    const b = boxes[id];
    if (b === undefined) fresh++;
    else if (b >= MASTERED_BOX) mastered++;
    else due++;
  }
  return { fresh, due, mastered };
}

export function percent(done: number, total: number): number {
  return total > 0 ? Math.round((done / total) * 100) : 0;
}

export type LevelIds = { vocab: string[]; kanji: string[]; grammar: string[]; listening: string[] };
export type Learned = { boxes: Boxes; kanji: string[]; grammar: string[]; listened: string[] };
export type Skill = { key: keyof LevelIds; label: string; done: number; total: number; note: string };

// Một công thức cho cả Trang chủ và Tiến độ để hai nơi không lệch số.
export function levelSkills(ids: LevelIds, learned: Learned): Skill[] {
  const count = (list: string[], of: string[]) => of.filter((id) => list.includes(id)).length;
  return [
    { key: "vocab", label: "Từ vựng", done: countMastered(ids.vocab, learned.boxes), total: ids.vocab.length, note: `thuộc khi đạt hộp ${MASTERED_BOX}` },
    { key: "kanji", label: "Kanji", done: count(learned.kanji, ids.kanji), total: ids.kanji.length, note: "tự đánh dấu đã nhớ" },
    { key: "grammar", label: "Ngữ pháp", done: count(learned.grammar, ids.grammar), total: ids.grammar.length, note: "tự đánh dấu đã nhớ" },
    { key: "listening", label: "Nghe", done: count(learned.listened, ids.listening), total: ids.listening.length, note: "nghe hết bài" },
  ];
}

export function overallPercent(skills: Skill[]): number {
  return percent(skills.reduce((n, s) => n + s.done, 0), skills.reduce((n, s) => n + s.total, 0));
}

export function readLearned(): Learned {
  return {
    boxes: readJson<Boxes>(KEYS.boxes, {}),
    kanji: readJson<string[]>(KEYS.kanjiKnown, []),
    grammar: readJson<string[]>(KEYS.grammarKnown, []),
    listened: readJson<string[]>(KEYS.listened, []),
  };
}

// ---- Đọc/ghi localStorage: luôn bọc try/catch vì có thể bị chặn (chế độ riêng tư) ----
export function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function recordActivity(now: Date = new Date()): void {
  try {
    const a = readJson<Activity>(KEYS.activity, {});
    const k = dayKey(now);
    a[k] = (a[k] ?? 0) + 1;
    // Chỉ giữ 120 ngày gần nhất để không phình dữ liệu.
    const keep = new Set(lastDays({}, now, 120).map((d) => d.key));
    for (const key of Object.keys(a)) if (!keep.has(key)) delete a[key];
    localStorage.setItem(KEYS.activity, JSON.stringify(a));
  } catch {
    /* bỏ qua: không lưu được */
  }
}
