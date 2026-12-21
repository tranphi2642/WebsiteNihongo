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


/**
 * Kanji N5 (mẫu, trạng thái draft). Danh sách 103 chữ: theo nihongomaster.com; JLPT không công bố danh sách chính thức từ 2010 nên đây là danh sách KHÔNG chính thức.
 * Âm On/Kun lấy từ nihongomaster.com (một âm chính mỗi ô, chưa đủ hết âm đọc); `sources`=2 nếu chữ cũng có trong italki.com.
 * Nghĩa tiếng Việt, Hán Việt, số nét: tự soạn, CHƯA đối chiếu nguồn thứ hai; cần người biết tiếng Nhật duyệt trước khi publish.
 * @type {{ id: string, char: string, onyomi: string, kunyomi: string, meaningVi: string, hanViet: string, strokes: number, level: string, sources: number, source: string, license: string, reviewStatus: string }[]}
 */
export const KANJI = [
  { id: "k5-001", char: "日", onyomi: "ニチ", kunyomi: "ひ", meaningVi: "ngày, mặt trời", hanViet: "NHẬT", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-002", char: "一", onyomi: "イチ", kunyomi: "ひと-", meaningVi: "một", hanViet: "NHẤT", strokes: 1, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-003", char: "国", onyomi: "コク", kunyomi: "くに", meaningVi: "đất nước", hanViet: "QUỐC", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-004", char: "会", onyomi: "カイ", kunyomi: "あ.う", meaningVi: "gặp, hội họp", hanViet: "HỘI", strokes: 6, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-005", char: "人", onyomi: "ジン", kunyomi: "ひと", meaningVi: "người", hanViet: "NHÂN", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-006", char: "年", onyomi: "ネン", kunyomi: "とし", meaningVi: "năm", hanViet: "NIÊN", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-007", char: "大", onyomi: "ダイ", kunyomi: "おお-", meaningVi: "to, lớn", hanViet: "ĐẠI", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-008", char: "十", onyomi: "ジュウ", kunyomi: "とお", meaningVi: "mười", hanViet: "THẬP", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-009", char: "二", onyomi: "ニ", kunyomi: "ふた", meaningVi: "hai", hanViet: "NHỊ", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-010", char: "本", onyomi: "ホン", kunyomi: "もと", meaningVi: "sách, gốc", hanViet: "BẢN", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-011", char: "中", onyomi: "チュウ", kunyomi: "なか", meaningVi: "giữa, bên trong", hanViet: "TRUNG", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-012", char: "長", onyomi: "チョウ", kunyomi: "なが.い", meaningVi: "dài, người đứng đầu", hanViet: "TRƯỜNG", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-013", char: "出", onyomi: "シュツ", kunyomi: "で.る", meaningVi: "ra, đi ra", hanViet: "XUẤT", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-014", char: "三", onyomi: "サン", kunyomi: "み", meaningVi: "ba", hanViet: "TAM", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-015", char: "時", onyomi: "ジ", kunyomi: "とき", meaningVi: "thời gian, giờ", hanViet: "THỜI", strokes: 10, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-016", char: "行", onyomi: "コウ", kunyomi: "い.く", meaningVi: "đi", hanViet: "HÀNH", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-017", char: "社", onyomi: "シャ", kunyomi: "やしろ", meaningVi: "công ty, đền thờ", hanViet: "XÃ", strokes: 7, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-018", char: "見", onyomi: "ケン", kunyomi: "み.る", meaningVi: "nhìn, thấy", hanViet: "KIẾN", strokes: 7, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-019", char: "月", onyomi: "ゲツ", kunyomi: "つき", meaningVi: "tháng, mặt trăng", hanViet: "NGUYỆT", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-020", char: "分", onyomi: "ブン", kunyomi: "わ.ける", meaningVi: "phút, phần, chia", hanViet: "PHÂN", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-021", char: "後", onyomi: "ゴ", kunyomi: "のち", meaningVi: "sau", hanViet: "HẬU", strokes: 9, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-022", char: "前", onyomi: "ゼン", kunyomi: "まえ", meaningVi: "trước", hanViet: "TIỀN", strokes: 9, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-023", char: "生", onyomi: "セイ", kunyomi: "い.きる", meaningVi: "sống, sinh ra", hanViet: "SINH", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-024", char: "五", onyomi: "ゴ", kunyomi: "いつ", meaningVi: "năm (5)", hanViet: "NGŨ", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-025", char: "間", onyomi: "カン", kunyomi: "あいだ", meaningVi: "khoảng giữa", hanViet: "GIAN", strokes: 12, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-026", char: "上", onyomi: "ジョウ", kunyomi: "うえ", meaningVi: "trên", hanViet: "THƯỢNG", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-027", char: "東", onyomi: "トウ", kunyomi: "ひがし", meaningVi: "phía đông", hanViet: "ĐÔNG", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-028", char: "四", onyomi: "シ", kunyomi: "よ", meaningVi: "bốn", hanViet: "TỨ", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-029", char: "今", onyomi: "コン", kunyomi: "いま", meaningVi: "bây giờ", hanViet: "KIM", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-030", char: "新", onyomi: "シン", kunyomi: "あたら.しい", meaningVi: "mới", hanViet: "TÂN", strokes: 13, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-031", char: "金", onyomi: "キン", kunyomi: "かね", meaningVi: "vàng, tiền", hanViet: "KIM", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-032", char: "九", onyomi: "キュウ", kunyomi: "ここの", meaningVi: "chín", hanViet: "CỬU", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-033", char: "入", onyomi: "ニュウ", kunyomi: "い.る", meaningVi: "vào", hanViet: "NHẬP", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-034", char: "立", onyomi: "リツ", kunyomi: "た.つ", meaningVi: "đứng", hanViet: "LẬP", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-035", char: "手", onyomi: "シュ", kunyomi: "て", meaningVi: "tay", hanViet: "THỦ", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-036", char: "学", onyomi: "ガク", kunyomi: "まな.ぶ", meaningVi: "học", hanViet: "HỌC", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-037", char: "高", onyomi: "コウ", kunyomi: "たか.い", meaningVi: "cao, đắt", hanViet: "CAO", strokes: 10, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-038", char: "円", onyomi: "エン", kunyomi: "まる.い", meaningVi: "yên (tiền Nhật), tròn", hanViet: "VIÊN", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-039", char: "子", onyomi: "シ", kunyomi: "こ", meaningVi: "con", hanViet: "TỬ", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-040", char: "目", onyomi: "モク", kunyomi: "め", meaningVi: "mắt", hanViet: "MỤC", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-041", char: "外", onyomi: "ガイ", kunyomi: "そと", meaningVi: "bên ngoài", hanViet: "NGOẠI", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-042", char: "言", onyomi: "ゲン", kunyomi: "い.う", meaningVi: "nói", hanViet: "NGÔN", strokes: 7, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-043", char: "八", onyomi: "ハチ", kunyomi: "や", meaningVi: "tám", hanViet: "BÁT", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-044", char: "六", onyomi: "ロク", kunyomi: "む", meaningVi: "sáu", hanViet: "LỤC", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-045", char: "下", onyomi: "カ", kunyomi: "した", meaningVi: "dưới", hanViet: "HẠ", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-046", char: "来", onyomi: "ライ", kunyomi: "く.る", meaningVi: "đến", hanViet: "LAI", strokes: 7, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-047", char: "気", onyomi: "キ", kunyomi: "いき", meaningVi: "khí, tinh thần", hanViet: "KHÍ", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-048", char: "小", onyomi: "ショウ", kunyomi: "ちい.さい", meaningVi: "nhỏ", hanViet: "TIỂU", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-049", char: "七", onyomi: "シチ", kunyomi: "なな", meaningVi: "bảy", hanViet: "THẤT", strokes: 2, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-050", char: "山", onyomi: "サン", kunyomi: "やま", meaningVi: "núi", hanViet: "SƠN", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-051", char: "話", onyomi: "ワ", kunyomi: "はな.す", meaningVi: "nói chuyện", hanViet: "THOẠI", strokes: 13, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-052", char: "多", onyomi: "タ", kunyomi: "おお.い", meaningVi: "nhiều", hanViet: "ĐA", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-053", char: "安", onyomi: "アン", kunyomi: "やす.い", meaningVi: "rẻ, yên ổn", hanViet: "AN", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-054", char: "女", onyomi: "ジョ", kunyomi: "おんな", meaningVi: "phụ nữ", hanViet: "NỮ", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-055", char: "北", onyomi: "ホク", kunyomi: "きた", meaningVi: "phía bắc", hanViet: "BẮC", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-056", char: "午", onyomi: "ゴ", kunyomi: "うま", meaningVi: "trưa", hanViet: "NGỌ", strokes: 4, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-057", char: "百", onyomi: "ヒャク", kunyomi: "もも", meaningVi: "trăm", hanViet: "BÁCH", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-058", char: "書", onyomi: "ショ", kunyomi: "か.く", meaningVi: "viết", hanViet: "THƯ", strokes: 10, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-059", char: "先", onyomi: "セン", kunyomi: "さき", meaningVi: "trước, đi trước", hanViet: "TIÊN", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-060", char: "名", onyomi: "メイ", kunyomi: "な", meaningVi: "tên", hanViet: "DANH", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-061", char: "川", onyomi: "セン", kunyomi: "かわ", meaningVi: "sông", hanViet: "XUYÊN", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-062", char: "千", onyomi: "セン", kunyomi: "ち", meaningVi: "nghìn", hanViet: "THIÊN", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-063", char: "道", onyomi: "ドウ", kunyomi: "みち", meaningVi: "đường", hanViet: "ĐẠO", strokes: 12, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-064", char: "水", onyomi: "スイ", kunyomi: "みず", meaningVi: "nước", hanViet: "THỦY", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-065", char: "半", onyomi: "ハン", kunyomi: "なか.ば", meaningVi: "một nửa", hanViet: "BÁN", strokes: 5, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-066", char: "男", onyomi: "ダン", kunyomi: "おとこ", meaningVi: "đàn ông", hanViet: "NAM", strokes: 7, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-067", char: "西", onyomi: "セイ", kunyomi: "にし", meaningVi: "phía tây", hanViet: "TÂY", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-068", char: "電", onyomi: "デン", kunyomi: "", meaningVi: "điện", hanViet: "ĐIỆN", strokes: 13, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-069", char: "口", onyomi: "コウ", kunyomi: "くち", meaningVi: "miệng", hanViet: "KHẨU", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-070", char: "少", onyomi: "ショウ", kunyomi: "すく.ない", meaningVi: "ít", hanViet: "THIỂU", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-071", char: "校", onyomi: "コウ", kunyomi: "", meaningVi: "trường học", hanViet: "HIỆU", strokes: 10, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-072", char: "語", onyomi: "ゴ", kunyomi: "かた.る", meaningVi: "ngôn ngữ, từ", hanViet: "NGỮ", strokes: 14, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-073", char: "空", onyomi: "クウ", kunyomi: "そら", meaningVi: "bầu trời, trống", hanViet: "KHÔNG", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-074", char: "土", onyomi: "ド", kunyomi: "つち", meaningVi: "đất", hanViet: "THỔ", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-075", char: "木", onyomi: "ボク", kunyomi: "き", meaningVi: "cây, gỗ", hanViet: "MỘC", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-076", char: "聞", onyomi: "ブン", kunyomi: "き.く", meaningVi: "nghe, hỏi", hanViet: "VĂN", strokes: 14, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-077", char: "食", onyomi: "ショク", kunyomi: "く.う", meaningVi: "ăn", hanViet: "THỰC", strokes: 9, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-078", char: "車", onyomi: "シャ", kunyomi: "くるま", meaningVi: "xe", hanViet: "XA", strokes: 7, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-079", char: "何", onyomi: "カ", kunyomi: "なに", meaningVi: "cái gì", hanViet: "HÀ", strokes: 7, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-080", char: "南", onyomi: "ナン", kunyomi: "みなみ", meaningVi: "phía nam", hanViet: "NAM", strokes: 9, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-081", char: "足", onyomi: "ソク", kunyomi: "あし", meaningVi: "chân", hanViet: "TÚC", strokes: 7, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-082", char: "万", onyomi: "マン", kunyomi: "よろず", meaningVi: "mười nghìn", hanViet: "VẠN", strokes: 3, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-083", char: "店", onyomi: "テン", kunyomi: "みせ", meaningVi: "cửa hàng", hanViet: "ĐIẾM", strokes: 8, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-084", char: "毎", onyomi: "マイ", kunyomi: "ごと", meaningVi: "mỗi", hanViet: "MỖI", strokes: 6, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-085", char: "白", onyomi: "ハク", kunyomi: "しろ", meaningVi: "trắng", hanViet: "BẠCH", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-086", char: "古", onyomi: "コ", kunyomi: "ふる.い", meaningVi: "cũ", hanViet: "CỔ", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-087", char: "天", onyomi: "テン", kunyomi: "あまつ", meaningVi: "trời", hanViet: "THIÊN", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-088", char: "買", onyomi: "バイ", kunyomi: "か.う", meaningVi: "mua", hanViet: "MÃI", strokes: 12, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-089", char: "週", onyomi: "シュウ", kunyomi: "", meaningVi: "tuần", hanViet: "CHU", strokes: 11, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-090", char: "母", onyomi: "ボ", kunyomi: "はは", meaningVi: "mẹ", hanViet: "MẪU", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-091", char: "火", onyomi: "カ", kunyomi: "ひ", meaningVi: "lửa", hanViet: "HỎA", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-092", char: "花", onyomi: "カ", kunyomi: "はな", meaningVi: "hoa", hanViet: "HOA", strokes: 7, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-093", char: "右", onyomi: "ウ", kunyomi: "みぎ", meaningVi: "bên phải", hanViet: "HỮU", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-094", char: "読", onyomi: "ドク", kunyomi: "よ.む", meaningVi: "đọc", hanViet: "ĐỘC", strokes: 14, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-095", char: "友", onyomi: "ユウ", kunyomi: "とも", meaningVi: "bạn", hanViet: "HỮU", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-096", char: "左", onyomi: "サ", kunyomi: "ひだり", meaningVi: "bên trái", hanViet: "TẢ", strokes: 5, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-097", char: "休", onyomi: "キュウ", kunyomi: "やす.む", meaningVi: "nghỉ", hanViet: "HƯU", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-098", char: "父", onyomi: "フ", kunyomi: "ちち", meaningVi: "cha", hanViet: "PHỤ", strokes: 4, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-099", char: "駅", onyomi: "エキ", kunyomi: "", meaningVi: "nhà ga", hanViet: "DỊCH", strokes: 14, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-100", char: "雨", onyomi: "ウ", kunyomi: "あめ", meaningVi: "mưa", hanViet: "VŨ", strokes: 8, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-101", char: "飲", onyomi: "イン", kunyomi: "の.む", meaningVi: "uống", hanViet: "ẨM", strokes: 12, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-102", char: "魚", onyomi: "ギョ", kunyomi: "うお", meaningVi: "cá", hanViet: "NGƯ", strokes: 11, level: "N5", sources: 1, source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "k5-103", char: "耳", onyomi: "ジ", kunyomi: "みみ", meaningVi: "tai", hanViet: "NHĨ", strokes: 6, level: "N5", sources: 2, source: "Tự soạn", license: "original", reviewStatus: "draft" },
];

/**
 * Ngữ pháp N5 (mẫu, draft). Giải thích và câu ví dụ tự soạn, không sao chép từ sách hay đề thi. Cần reviewer duyệt.
 * @type {{ id: string, pattern: string, meaningVi: string, explanationVi: string, exampleKana: string, exampleJa: string, exampleVi: string, level: string, source: string, license: string, reviewStatus: string }[]}
 */
export const GRAMMAR = [
  { id: "g5-001", pattern: "N1 は N2 です", meaningVi: "A là B", explanationVi: "Câu khẳng định cơ bản. は đọc là 'wa', đánh dấu chủ đề; です làm câu lịch sự.", exampleKana: "わたしはがくせいです。", exampleJa: "私は学生です。", exampleVi: "Tôi là học sinh.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-002", pattern: "N1 の N2", meaningVi: "N2 của N1", explanationVi: "の nối hai danh từ, N1 bổ nghĩa cho N2 (sở hữu, thuộc về).", exampleKana: "これはせんせいのほんです。", exampleJa: "これは先生の本です。", exampleVi: "Đây là sách của thầy giáo.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-003", pattern: "N と N", meaningVi: "N và N", explanationVi: "と nối các danh từ ngang hàng, nghĩa là 'và'.", exampleKana: "パンとコーヒーをかいます。", exampleJa: "パンとコーヒーを買います。", exampleVi: "Tôi mua bánh mì và cà phê.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-004", pattern: "N を V ます", meaningVi: "Làm V với N", explanationVi: "を đánh dấu tân ngữ (đối tượng trực tiếp) của động từ.", exampleKana: "あさごはんをたべます。", exampleJa: "朝ごはんを食べます。", exampleVi: "Tôi ăn bữa sáng.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-005", pattern: "N に/へ いきます", meaningVi: "Đi đến N", explanationVi: "に hoặc へ (đọc là 'e') chỉ nơi đến. Cũng dùng với きます、かえります.", exampleKana: "ともだちのうちにいきます。", exampleJa: "友だちの家に行きます。", exampleVi: "Tôi đến nhà bạn.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-006", pattern: "N で V ます", meaningVi: "Làm V tại N", explanationVi: "で chỉ nơi diễn ra hành động (khác に chỉ nơi tồn tại/đích đến).", exampleKana: "としょかんでほんをよみます。", exampleJa: "図書館で本を読みます。", exampleVi: "Tôi đọc sách ở thư viện.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-007", pattern: "V ません", meaningVi: "Không làm V", explanationVi: "Dạng phủ định lịch sự ở hiện tại/tương lai của V ます.", exampleKana: "きょうはがっこうにいきません。", exampleJa: "今日は学校に行きません。", exampleVi: "Hôm nay tôi không đến trường.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-008", pattern: "V ました / V ませんでした", meaningVi: "Đã / đã không làm V", explanationVi: "Quá khứ khẳng định và phủ định, lịch sự.", exampleKana: "きのう、えきでともだちにあいました。", exampleJa: "昨日、駅で友だちに会いました。", exampleVi: "Hôm qua tôi đã gặp bạn ở nhà ga.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-009", pattern: "V ましょう", meaningVi: "Cùng làm V nhé", explanationVi: "Rủ rê, đề nghị cùng làm gì.", exampleKana: "いっしょにたべましょう。", exampleJa: "一緒に食べましょう。", exampleVi: "Cùng ăn nhé.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-010", pattern: "V たいです", meaningVi: "Muốn làm V", explanationVi: "Diễn đạt mong muốn của người nói. Dùng が hoặc を với tân ngữ.", exampleKana: "にほんへいきたいです。", exampleJa: "日本へ行きたいです。", exampleVi: "Tôi muốn đến Nhật Bản.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-011", pattern: "V てください", meaningVi: "Hãy làm V", explanationVi: "Nhờ vả, yêu cầu lịch sự. Dạng て của động từ cần học riêng.", exampleKana: "ここになまえをかいてください。", exampleJa: "ここに名前を書いてください。", exampleVi: "Hãy viết tên vào đây.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-012", pattern: "N が すきです", meaningVi: "Thích N", explanationVi: "が đánh dấu đối tượng của cảm xúc/khả năng như すき、きらい.", exampleKana: "わたしはさかながすきです。", exampleJa: "私は魚が好きです。", exampleVi: "Tôi thích cá.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
  { id: "g5-013", pattern: "文 から、文", meaningVi: "Vì ~ nên ~", explanationVi: "から nối vế lý do với vế kết quả.", exampleKana: "あめですから、うちにいます。", exampleJa: "雨ですから、家にいます。", exampleVi: "Vì trời mưa nên tôi ở nhà.", level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft" },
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
