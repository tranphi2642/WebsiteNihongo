// Dữ liệu mẫu tạm thời, thay cho CSDL. Các trang lấy dữ liệu qua src/lib/content.ts, nên khi nối
// Supabase chỉ cần đổi file đó, không đụng giao diện.
// Nội dung từ vựng do nhóm soạn, CHƯA được người rà soát tiếng Nhật duyệt.

export const ROW_GROUPS = ["a", "ka", "sa", "ta", "na", "ha", "ma", "ya", "ra", "wa"];

/** Bảng kana: mỗi hàng 5 cột a, i, u, e, o; '' là ô trống (hàng ya, wa). */
export const HIRAGANA = [
  ["あ", "い", "う", "え", "お"],
  ["か", "き", "く", "け", "こ"],
  ["さ", "し", "す", "せ", "そ"],
  ["た", "ち", "つ", "て", "と"],
  ["な", "に", "ぬ", "ね", "の"],
  ["は", "ひ", "ふ", "へ", "ほ"],
  ["ま", "み", "む", "め", "も"],
  ["や", "", "ゆ", "", "よ"],
  ["ら", "り", "る", "れ", "ろ"],
  ["わ", "", "ん", "", "を"],
];

export const KATAKANA = [
  ["ア", "イ", "ウ", "エ", "オ"],
  ["カ", "キ", "ク", "ケ", "コ"],
  ["サ", "シ", "ス", "セ", "ソ"],
  ["タ", "チ", "ツ", "テ", "ト"],
  ["ナ", "ニ", "ヌ", "ネ", "ノ"],
  ["ハ", "ヒ", "フ", "ヘ", "ホ"],
  ["マ", "ミ", "ム", "メ", "モ"],
  ["ヤ", "", "ユ", "", "ヨ"],
  ["ラ", "リ", "ル", "レ", "ロ"],
  ["ワ", "", "ン", "", "ヲ"],
];

export const ROMAJI = [
  ["a", "i", "u", "e", "o"],
  ["ka", "ki", "ku", "ke", "ko"],
  ["sa", "shi", "su", "se", "so"],
  ["ta", "chi", "tsu", "te", "to"],
  ["na", "ni", "nu", "ne", "no"],
  ["ha", "hi", "fu", "he", "ho"],
  ["ma", "mi", "mu", "me", "mo"],
  ["ya", "", "yu", "", "yo"],
  ["ra", "ri", "ru", "re", "ro"],
  ["wa", "", "n", "", "wo"],
];

/** @type {{ id: string, lemma: string, reading: string, romaji: string, pos: string, meaningVi: string, exampleJa: string, exampleVi: string }[]} */
export const VOCAB = [
  { id: "n5-001", lemma: "学生", reading: "がくせい", romaji: "gakusei", pos: "Danh từ", meaningVi: "học sinh, sinh viên", exampleJa: "私は学生です。", exampleVi: "Tôi là sinh viên." },
  { id: "n5-002", lemma: "先生", reading: "せんせい", romaji: "sensei", pos: "Danh từ", meaningVi: "giáo viên", exampleJa: "田中さんは先生です。", exampleVi: "Anh Tanaka là giáo viên." },
  { id: "n5-003", lemma: "友達", reading: "ともだち", romaji: "tomodachi", pos: "Danh từ", meaningVi: "bạn bè", exampleJa: "友達と学校へ行きます。", exampleVi: "Tôi đi đến trường cùng bạn." },
  { id: "n5-004", lemma: "水", reading: "みず", romaji: "mizu", pos: "Danh từ", meaningVi: "nước", exampleJa: "水を飲みます。", exampleVi: "Tôi uống nước." },
  { id: "n5-005", lemma: "本", reading: "ほん", romaji: "hon", pos: "Danh từ", meaningVi: "sách", exampleJa: "この本はおもしろいです。", exampleVi: "Quyển sách này thú vị." },
  { id: "n5-006", lemma: "食べる", reading: "たべる", romaji: "taberu", pos: "Động từ nhóm 2", meaningVi: "ăn", exampleJa: "朝ごはんを食べます。", exampleVi: "Tôi ăn sáng." },
  { id: "n5-007", lemma: "飲む", reading: "のむ", romaji: "nomu", pos: "Động từ nhóm 1", meaningVi: "uống", exampleJa: "お茶を飲みます。", exampleVi: "Tôi uống trà." },
  { id: "n5-008", lemma: "行く", reading: "いく", romaji: "iku", pos: "Động từ nhóm 1", meaningVi: "đi", exampleJa: "学校へ行きます。", exampleVi: "Tôi đi đến trường." },
  { id: "n5-009", lemma: "見る", reading: "みる", romaji: "miru", pos: "Động từ nhóm 2", meaningVi: "xem, nhìn", exampleJa: "テレビを見ます。", exampleVi: "Tôi xem tivi." },
  { id: "n5-010", lemma: "大きい", reading: "おおきい", romaji: "ookii", pos: "Tính từ đuôi い", meaningVi: "to, lớn", exampleJa: "大きい犬です。", exampleVi: "Đó là một con chó to." },
  { id: "n5-011", lemma: "小さい", reading: "ちいさい", romaji: "chiisai", pos: "Tính từ đuôi い", meaningVi: "nhỏ, bé", exampleJa: "小さい本です。", exampleVi: "Đó là một quyển sách nhỏ." },
  { id: "n5-012", lemma: "新しい", reading: "あたらしい", romaji: "atarashii", pos: "Tính từ đuôi い", meaningVi: "mới", exampleJa: "新しい本です。", exampleVi: "Đây là quyển sách mới." },
  { id: "n5-013", lemma: "学校", reading: "がっこう", romaji: "gakkou", pos: "Danh từ", meaningVi: "trường học", exampleJa: "学校は大きいです。", exampleVi: "Trường học thì rộng." },
  { id: "n5-014", lemma: "私", reading: "わたし", romaji: "watashi", pos: "Đại từ", meaningVi: "tôi", exampleJa: "私は先生じゃありません。", exampleVi: "Tôi không phải giáo viên." },
  { id: "n5-015", lemma: "日本", reading: "にほん", romaji: "nihon", pos: "Danh từ", meaningVi: "Nhật Bản", exampleJa: "日本へ行きます。", exampleVi: "Tôi đi Nhật Bản." },
  { id: "n5-016", lemma: "電車", reading: "でんしゃ", romaji: "densha", pos: "Danh từ", meaningVi: "tàu điện", exampleJa: "電車で学校へ行きます。", exampleVi: "Tôi đi đến trường bằng tàu điện." },
  { id: "n5-017", lemma: "犬", reading: "いぬ", romaji: "inu", pos: "Danh từ", meaningVi: "chó", exampleJa: "犬が好きです。", exampleVi: "Tôi thích chó." },
  { id: "n5-018", lemma: "毎日", reading: "まいにち", romaji: "mainichi", pos: "Danh từ, trạng từ", meaningVi: "mỗi ngày", exampleJa: "毎日日本語を勉強します。", exampleVi: "Mỗi ngày tôi học tiếng Nhật." },
  { id: "n5-019", lemma: "今日", reading: "きょう", romaji: "kyou", pos: "Danh từ", meaningVi: "hôm nay", exampleJa: "今日はいい天気です。", exampleVi: "Hôm nay trời đẹp." },
  { id: "n5-020", lemma: "天気", reading: "てんき", romaji: "tenki", pos: "Danh từ", meaningVi: "thời tiết", exampleJa: "天気がいいです。", exampleVi: "Thời tiết đẹp." },
];

// ===== Người dùng và phân quyền (tạm thời, thay cho bảng user_roles / role_permissions) =====
// Email dùng miền example.com (miền dành riêng cho ví dụ), không phải người thật.

export const ROLES = ["learner", "premium", "editor", "admin"];

/**
 * Quyền của từng vai trò, liệt kê tường minh (không kế thừa) để đọc là biết ngay vai trò làm được gì.
 * Phải khớp bảng role_permissions trong supabase/migrations/0002_roles_permissions.sql.
 * @type {Record<string, string[]>}
 */
export const ROLE_PERMISSIONS = {
  learner: [],
  premium: ["content.read_premium"],
  editor: ["content.read_premium", "content.write", "content.review"],
  admin: ["content.read_premium", "content.write", "content.review", "content.publish", "users.manage"],
};

/** @type {{ id: string, email: string, displayName: string, role: string }[]} */
export const SAMPLE_USERS = [
  { id: "u-learner", email: "learner@example.com", displayName: "Học viên mẫu", role: "learner" },
  { id: "u-premium", email: "premium@example.com", displayName: "Học viên Premium mẫu", role: "premium" },
  { id: "u-editor", email: "editor@example.com", displayName: "Biên tập viên mẫu", role: "editor" },
  { id: "u-admin", email: "admin@example.com", displayName: "Quản trị viên mẫu", role: "admin" },
];

// ===== Số liệu hoạt động học MÔ PHỎNG cho dashboard admin =====
// Chưa có CSDL nên chưa có lượt ôn thật (tiến độ học hiện nằm trong localStorage của từng trình duyệt).
// Mọi con số dưới đây chỉ để dựng giao diện; giao diện luôn gắn nhãn "Mô phỏng".
// Thay bằng số thật từ review_logs / srs_cards khi nối DB (supabase/migrations/0003_admin_stats.sql).
export const SIMULATED_ACTIVITY = {
  /** 90 ngày, giá trị cuối là hôm nay. Tăng dần có dao động, tính xác định (không dùng ngẫu nhiên). */
  dailyReviews: Array.from({ length: 90 }, (_, i) => Math.round(300 + i * 8.3 + 60 * Math.sin(i * 0.9))),
  activeUsers7d: 128,
  activeUsersPrev7d: 114,
  /** Tỷ lệ chọn "Quên" trong ngày. */
  forgetRateToday: 0.18,
  /** id khớp VOCAB. */
  topForgotten: [
    { vocabId: "n5-020", forgetRate: 0.38, reviews: 214 },
    { vocabId: "n5-016", forgetRate: 0.31, reviews: 198 },
    { vocabId: "n5-018", forgetRate: 0.27, reviews: 240 },
    { vocabId: "n5-012", forgetRate: 0.24, reviews: 176 },
    { vocabId: "n5-003", forgetRate: 0.22, reviews: 229 },
  ],
};
