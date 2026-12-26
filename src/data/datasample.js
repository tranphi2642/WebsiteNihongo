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

/** @type {{ id: string, lemma: string, reading: string, romaji: string, pos: string, meaningVi: string, exampleJa: string, exampleVi: string, level: string }[]} */
export const VOCAB = [
  { id: "n5-001", lemma: "学生", reading: "がくせい", romaji: "gakusei", pos: "Danh từ", meaningVi: "học sinh, sinh viên", exampleJa: "私は学生です。", exampleVi: "Tôi là sinh viên.", level: "N5" },
  { id: "n5-002", lemma: "先生", reading: "せんせい", romaji: "sensei", pos: "Danh từ", meaningVi: "giáo viên", exampleJa: "田中さんは先生です。", exampleVi: "Anh Tanaka là giáo viên.", level: "N5" },
  { id: "n5-003", lemma: "友達", reading: "ともだち", romaji: "tomodachi", pos: "Danh từ", meaningVi: "bạn bè", exampleJa: "友達と学校へ行きます。", exampleVi: "Tôi đi đến trường cùng bạn.", level: "N5" },
  { id: "n5-004", lemma: "水", reading: "みず", romaji: "mizu", pos: "Danh từ", meaningVi: "nước", exampleJa: "水を飲みます。", exampleVi: "Tôi uống nước.", level: "N5" },
  { id: "n5-005", lemma: "本", reading: "ほん", romaji: "hon", pos: "Danh từ", meaningVi: "sách", exampleJa: "この本はおもしろいです。", exampleVi: "Quyển sách này thú vị.", level: "N5" },
  { id: "n5-006", lemma: "食べる", reading: "たべる", romaji: "taberu", pos: "Động từ nhóm 2", meaningVi: "ăn", exampleJa: "朝ごはんを食べます。", exampleVi: "Tôi ăn sáng.", level: "N5" },
  { id: "n5-007", lemma: "飲む", reading: "のむ", romaji: "nomu", pos: "Động từ nhóm 1", meaningVi: "uống", exampleJa: "お茶を飲みます。", exampleVi: "Tôi uống trà.", level: "N5" },
  { id: "n5-008", lemma: "行く", reading: "いく", romaji: "iku", pos: "Động từ nhóm 1", meaningVi: "đi", exampleJa: "学校へ行きます。", exampleVi: "Tôi đi đến trường.", level: "N5" },
  { id: "n5-009", lemma: "見る", reading: "みる", romaji: "miru", pos: "Động từ nhóm 2", meaningVi: "xem, nhìn", exampleJa: "テレビを見ます。", exampleVi: "Tôi xem tivi.", level: "N5" },
  { id: "n5-010", lemma: "大きい", reading: "おおきい", romaji: "ookii", pos: "Tính từ đuôi い", meaningVi: "to, lớn", exampleJa: "大きい犬です。", exampleVi: "Đó là một con chó to.", level: "N5" },
  { id: "n5-011", lemma: "小さい", reading: "ちいさい", romaji: "chiisai", pos: "Tính từ đuôi い", meaningVi: "nhỏ, bé", exampleJa: "小さい本です。", exampleVi: "Đó là một quyển sách nhỏ.", level: "N5" },
  { id: "n5-012", lemma: "新しい", reading: "あたらしい", romaji: "atarashii", pos: "Tính từ đuôi い", meaningVi: "mới", exampleJa: "新しい本です。", exampleVi: "Đây là quyển sách mới.", level: "N5" },
  { id: "n5-013", lemma: "学校", reading: "がっこう", romaji: "gakkou", pos: "Danh từ", meaningVi: "trường học", exampleJa: "学校は大きいです。", exampleVi: "Trường học thì rộng.", level: "N5" },
  { id: "n5-014", lemma: "私", reading: "わたし", romaji: "watashi", pos: "Đại từ", meaningVi: "tôi", exampleJa: "私は先生じゃありません。", exampleVi: "Tôi không phải giáo viên.", level: "N5" },
  { id: "n5-015", lemma: "日本", reading: "にほん", romaji: "nihon", pos: "Danh từ", meaningVi: "Nhật Bản", exampleJa: "日本へ行きます。", exampleVi: "Tôi đi Nhật Bản.", level: "N5" },
  { id: "n5-016", lemma: "電車", reading: "でんしゃ", romaji: "densha", pos: "Danh từ", meaningVi: "tàu điện", exampleJa: "電車で学校へ行きます。", exampleVi: "Tôi đi đến trường bằng tàu điện.", level: "N5" },
  { id: "n5-017", lemma: "犬", reading: "いぬ", romaji: "inu", pos: "Danh từ", meaningVi: "chó", exampleJa: "犬が好きです。", exampleVi: "Tôi thích chó.", level: "N5" },
  { id: "n5-018", lemma: "毎日", reading: "まいにち", romaji: "mainichi", pos: "Danh từ, trạng từ", meaningVi: "mỗi ngày", exampleJa: "毎日日本語を勉強します。", exampleVi: "Mỗi ngày tôi học tiếng Nhật.", level: "N5" },
  { id: "n5-019", lemma: "今日", reading: "きょう", romaji: "kyou", pos: "Danh từ", meaningVi: "hôm nay", exampleJa: "今日はいい天気です。", exampleVi: "Hôm nay trời đẹp.", level: "N5" },
  { id: "n5-020", lemma: "天気", reading: "てんき", romaji: "tenki", pos: "Danh từ", meaningVi: "thời tiết", exampleJa: "天気がいいです。", exampleVi: "Thời tiết đẹp.", level: "N5" },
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
 * Ngữ pháp N5 (mẫu, draft). Giải thích, ví dụ và bài tập tự soạn, không sao chép từ sách hay đề thi. Cần reviewer duyệt.
 * @type {import("./grammar").Grammar[]}
 */
export const GRAMMAR = [
  {
    id: "g5-001", pattern: "N1 は N2 です", meaningVi: "A là B",
    structure: "Danh từ 1 + は + Danh từ 2 + です",
    explanationVi: "Câu khẳng định cơ bản. は đọc là 'wa', đánh dấu chủ đề; です làm câu lịch sự.",
    examples: [
      { ja: "私は学生です。", kana: "わたしはがくせいです。", vi: "Tôi là học sinh." },
      { ja: "あれは駅です。", kana: "あれはえきです。", vi: "Đằng kia là nhà ga." },
    ],
    mistake: "Đọc trợ từ は là \"ha\". Khi làm trợ từ, は đọc là \"wa\".",
    confusable: "N が N です",
    exercises: [
      { question: "私＿＿学生です。", vi: "Tôi là học sinh.", options: ["は", "を", "で", "へ"], answer: "は", explain: "は đánh dấu chủ đề của câu." },
      { question: "これは本＿＿。", vi: "Đây là quyển sách.", options: ["ます", "です", "ません", "ましょう"], answer: "です", explain: "Sau danh từ dùng です. ます, ません, ましょう chỉ đi với động từ." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-002", pattern: "N1 の N2", meaningVi: "N2 của N1",
    structure: "Danh từ 1 + の + Danh từ 2",
    explanationVi: "の nối hai danh từ, N1 bổ nghĩa cho N2 (sở hữu, thuộc về).",
    examples: [
      { ja: "これは先生の本です。", kana: "これはせんせいのほんです。", vi: "Đây là sách của thầy giáo." },
      { ja: "日本語の本を読みます。", kana: "にほんごのほんをよみます。", vi: "Tôi đọc sách tiếng Nhật." },
    ],
    mistake: "Đảo thứ tự. \"Sách của tôi\" là 私の本, không phải 本の私.",
    confusable: "N と N",
    exercises: [
      { question: "これは私＿＿かばんです。", vi: "Đây là cặp của tôi.", options: ["を", "へ", "の", "で"], answer: "の", explain: "の chỉ sự sở hữu." },
      { question: "日本語＿＿本を買います。", vi: "Tôi mua sách tiếng Nhật.", options: ["の", "に", "を", "で"], answer: "の", explain: "日本語の bổ nghĩa cho 本." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-003", pattern: "N と N", meaningVi: "N và N",
    structure: "Danh từ + と + Danh từ",
    explanationVi: "と nối các danh từ ngang hàng, nghĩa là 'và'.",
    examples: [
      { ja: "パンとコーヒーを買います。", kana: "パンとコーヒーをかいます。", vi: "Tôi mua bánh mì và cà phê." },
      { ja: "父と母は元気です。", kana: "ちちとはははげんきです。", vi: "Bố và mẹ tôi khỏe." },
    ],
    mistake: "Dùng と để nối hai câu hoặc hai động từ. Ở mẫu này と chỉ nối danh từ.",
    confusable: "N の N",
    exercises: [
      { question: "本＿＿ペンを買います。", vi: "Tôi mua sách và bút.", options: ["を", "で", "と", "へ"], answer: "と", explain: "と nối hai danh từ ngang hàng." },
      { question: "肉＿＿魚を食べます。", vi: "Tôi ăn thịt và cá.", options: ["と", "を", "へ", "で"], answer: "と", explain: "Liệt kê hai món nên dùng と." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-004", pattern: "N を V ます", meaningVi: "Làm hành động V, N là đối tượng",
    structure: "Danh từ + を + Động từ thể ます",
    explanationVi: "を đánh dấu tân ngữ (đối tượng trực tiếp) của động từ.",
    examples: [
      { ja: "朝ごはんを食べます。", kana: "あさごはんをたべます。", vi: "Tôi ăn bữa sáng." },
      { ja: "水を飲みます。", kana: "みずをのみます。", vi: "Tôi uống nước." },
    ],
    mistake: "Đọc trợ từ を là \"wo\". Khi làm trợ từ, を thường đọc là \"o\", giống お.",
    confusable: "N が すきです",
    exercises: [
      { question: "お茶＿＿飲みます。", vi: "Tôi uống trà.", options: ["へ", "を", "に", "と"], answer: "を", explain: "Trà là đối tượng của hành động uống." },
      { question: "テレビ＿＿見ます。", vi: "Tôi xem ti vi.", options: ["へ", "と", "を", "に"], answer: "を", explain: "Ti vi là đối tượng của hành động xem." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-005", pattern: "N に/へ いきます", meaningVi: "Đi đến N",
    structure: "Nơi đến + に / へ + いきます",
    explanationVi: "に hoặc へ (đọc là 'e') chỉ nơi đến. Cũng dùng với きます、かえります.",
    examples: [
      { ja: "友だちの家に行きます。", kana: "ともだちのうちにいきます。", vi: "Tôi đến nhà bạn." },
      { ja: "来年、日本へ行きます。", kana: "らいねん、にほんへいきます。", vi: "Sang năm tôi đi Nhật." },
    ],
    mistake: "Dùng で cho nơi đến. で chỉ nơi diễn ra hành động.",
    confusable: "N で V ます",
    exercises: [
      { question: "学校＿＿行きます。", vi: "Tôi đến trường.", options: ["を", "に", "で", "と"], answer: "に", explain: "に chỉ nơi đến." },
      { question: "うち＿＿帰ります。", vi: "Tôi về nhà.", options: ["へ", "を", "で", "の"], answer: "へ", explain: "へ chỉ hướng đến, đọc là \"e\"." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-006", pattern: "N で V ます", meaningVi: "Làm V tại N",
    structure: "Nơi chốn + で + Động từ thể ます",
    explanationVi: "で chỉ nơi diễn ra hành động (khác に chỉ nơi tồn tại/đích đến).",
    examples: [
      { ja: "図書館で本を読みます。", kana: "としょかんでほんをよみます。", vi: "Tôi đọc sách ở thư viện." },
      { ja: "レストランで晩ごはんを食べます。", kana: "レストランでばんごはんをたべます。", vi: "Tôi ăn tối ở nhà hàng." },
    ],
    mistake: "Dùng に cho nơi diễn ra hành động: 図書館に本を読みます là sai.",
    confusable: "N に/へ いきます",
    exercises: [
      { question: "食堂＿＿昼ごはんを食べます。", vi: "Tôi ăn trưa ở nhà ăn.", options: ["に", "へ", "で", "を"], answer: "で", explain: "Ăn là hành động diễn ra tại nhà ăn." },
      { question: "公園＿＿テニスをします。", vi: "Tôi chơi quần vợt ở công viên.", options: ["で", "に", "を", "へ"], answer: "で", explain: "で chỉ nơi diễn ra hành động." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-007", pattern: "V ません", meaningVi: "Không làm V",
    structure: "Động từ thể ます, đổi ます thành ません",
    explanationVi: "Dạng phủ định lịch sự ở hiện tại/tương lai của V ます.",
    examples: [
      { ja: "今日は学校に行きません。", kana: "きょうはがっこうにいきません。", vi: "Hôm nay tôi không đến trường." },
      { ja: "私は肉を食べません。", kana: "わたしはにくをたべません。", vi: "Tôi không ăn thịt." },
    ],
    mistake: "Ghép thêm vào sau ます (食べますません). Phải bỏ ます rồi mới thêm ません.",
    confusable: "V ました / V ませんでした",
    exercises: [
      { question: "お酒は飲み＿＿。", vi: "Tôi không uống rượu.", options: ["ました", "ません", "ましょう", "たいです"], answer: "ません", explain: "Phủ định ở hiện tại dùng ません." },
      { question: "明日は働き＿＿。", vi: "Ngày mai tôi không làm việc.", options: ["ませんでした", "ました", "ません", "ます"], answer: "ません", explain: "明日 là tương lai nên dùng ません." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-008", pattern: "V ました / V ませんでした", meaningVi: "Đã / đã không làm V",
    structure: "Đổi ます thành ました (đã làm) hoặc ませんでした (đã không làm)",
    explanationVi: "Quá khứ khẳng định và phủ định, lịch sự.",
    examples: [
      { ja: "昨日、駅で友だちに会いました。", kana: "きのう、えきでともだちにあいました。", vi: "Hôm qua tôi đã gặp bạn ở nhà ga." },
      { ja: "朝ごはんを食べませんでした。", kana: "あさごはんをたべませんでした。", vi: "Tôi đã không ăn sáng." },
    ],
    mistake: "Vẫn dùng ます khi câu có 昨日 (hôm qua).",
    confusable: "V ません",
    exercises: [
      { question: "昨日、映画を見＿＿。", vi: "Hôm qua tôi đã xem phim.", options: ["ます", "ました", "ません", "ましょう"], answer: "ました", explain: "昨日 là quá khứ nên dùng ました." },
      { question: "昨日は何も食べ＿＿。", vi: "Hôm qua tôi không ăn gì.", options: ["ません", "ました", "ませんでした", "ます"], answer: "ませんでした", explain: "Phủ định trong quá khứ dùng ませんでした." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-009", pattern: "V ましょう", meaningVi: "Cùng làm V nhé",
    structure: "Động từ thể ます, đổi ます thành ましょう",
    explanationVi: "Rủ rê, đề nghị cùng làm gì.",
    examples: [
      { ja: "一緒に食べましょう。", kana: "いっしょにたべましょう。", vi: "Cùng ăn nhé." },
      { ja: "少し休みましょう。", kana: "すこしやすみましょう。", vi: "Nghỉ một chút nhé." },
    ],
    mistake: "Dùng để nói mong muốn của riêng mình. Khi đó dùng たいです.",
    confusable: "V たいです",
    exercises: [
      { question: "一緒に帰り＿＿。", vi: "Cùng về nhé.", options: ["ました", "ましょう", "ません", "ませんでした"], answer: "ましょう", explain: "ましょう dùng để rủ cùng làm." },
      { question: "じゃ、始め＿＿。", vi: "Nào, chúng ta bắt đầu thôi.", options: ["ました", "たいです", "ましょう", "ます"], answer: "ましょう", explain: "Đề nghị cùng bắt đầu." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-010", pattern: "V たいです", meaningVi: "Muốn làm V",
    structure: "Động từ thể ます bỏ ます + たいです",
    explanationVi: "Diễn đạt mong muốn của người nói. Dùng が hoặc を với tân ngữ.",
    examples: [
      { ja: "日本へ行きたいです。", kana: "にほんへいきたいです。", vi: "Tôi muốn đến Nhật Bản." },
      { ja: "水が飲みたいです。", kana: "みずがのみたいです。", vi: "Tôi muốn uống nước." },
    ],
    mistake: "Dùng để nói thẳng mong muốn của người thứ ba. たいです chủ yếu cho người nói, hoặc để hỏi người nghe.",
    confusable: "V ましょう",
    exercises: [
      { question: "新しい本を読み＿＿。", vi: "Tôi muốn đọc sách mới.", options: ["ます", "たいです", "ましょう", "ません"], answer: "たいです", explain: "Muốn làm gì dùng たいです." },
      { question: "すしを食べ＿＿。", vi: "Tôi muốn ăn sushi.", options: ["たいです", "ました", "てください", "ません"], answer: "たいです", explain: "Muốn làm gì dùng たいです." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-011", pattern: "V てください", meaningVi: "Hãy làm V",
    structure: "Động từ thể て + ください",
    explanationVi: "Nhờ vả, yêu cầu lịch sự. Dạng て của động từ cần học riêng.",
    examples: [
      { ja: "ここに名前を書いてください。", kana: "ここになまえをかいてください。", vi: "Hãy viết tên vào đây." },
      { ja: "ちょっと待ってください。", kana: "ちょっとまってください。", vi: "Xin chờ một chút." },
    ],
    mistake: "Ghép てください vào thể ます (書きてください). Đúng là 書いてください.",
    confusable: "V ましょう",
    exercises: [
      { question: "もう一度言って＿＿。", vi: "Hãy nói lại một lần nữa.", options: ["です", "ます", "ください", "ましょう"], answer: "ください", explain: "Nhờ vả lịch sự: thể て + ください." },
      { question: "ここに名前を＿＿ください。", vi: "Hãy viết tên vào đây.", options: ["書き", "書いて", "書く", "書かない"], answer: "書いて", explain: "書く có thể て là 書いて." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-012", pattern: "N が すきです", meaningVi: "Thích N",
    structure: "Danh từ + が + すきです",
    explanationVi: "が đánh dấu đối tượng của cảm xúc/khả năng như すき、きらい.",
    examples: [
      { ja: "私は魚が好きです。", kana: "わたしはさかながすきです。", vi: "Tôi thích cá." },
      { ja: "母は音楽が好きです。", kana: "はははおんがくがすきです。", vi: "Mẹ tôi thích âm nhạc." },
    ],
    mistake: "Dùng を với すき. Đúng là 魚が好きです.",
    confusable: "N を V ます",
    exercises: [
      { question: "私は猫＿＿好きです。", vi: "Tôi thích mèo.", options: ["を", "が", "で", "へ"], answer: "が", explain: "Đối tượng yêu thích đi với が." },
      { question: "私はスポーツが＿＿です。", vi: "Tôi thích thể thao.", options: ["好きます", "好く", "好き", "好きました"], answer: "好き", explain: "好き đứng trước です, không chia như động từ thể ます." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "g5-013", pattern: "文 から、文", meaningVi: "Vì ~ nên ~",
    structure: "Câu lý do + から、câu kết quả",
    explanationVi: "から nối vế lý do với vế kết quả.",
    examples: [
      { ja: "雨ですから、家にいます。", kana: "あめですから、うちにいます。", vi: "Vì trời mưa nên tôi ở nhà." },
      { ja: "暑いですから、水を飲みます。", kana: "あついですから、みずをのみます。", vi: "Vì trời nóng nên tôi uống nước." },
    ],
    mistake: "Đặt から sau vế kết quả. から phải đứng ngay sau vế lý do.",
    confusable: "N から (từ N)",
    exercises: [
      { question: "寒いです＿＿、窓を閉めます。", vi: "Vì lạnh nên tôi đóng cửa sổ.", options: ["まで", "から", "の", "を"], answer: "から", explain: "から nêu lý do." },
      { question: "時間がありません＿＿、タクシーで行きます。", vi: "Vì không có thời gian nên tôi đi taxi.", options: ["まで", "から", "へ", "を"], answer: "から", explain: "から nêu lý do." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
];

/**
 * Bài nghe N5 (mẫu, draft). Hội thoại và câu hỏi tự soạn. Furigana viết dạng {chữ Hán|cách đọc}.
 * @type {import("./listening").Listening[]}
 */
export const LISTENING = [
  {
    id: "l5-001", title: "Chào hỏi", kind: "Hội thoại ngắn",
    lines: [
      { speaker: "A", text: "はじめまして。{田中|たなか}です。", vi: "Rất vui được gặp bạn. Tôi là Tanaka." },
      { speaker: "B", text: "はじめまして。マイです。ベトナムから{来|き}ました。", vi: "Rất vui được gặp anh. Tôi là Mai. Tôi đến từ Việt Nam." },
      { speaker: "A", text: "マイさんは{学生|がくせい}ですか。", vi: "Mai là học sinh à?" },
      { speaker: "B", text: "はい、{学生|がくせい}です。{日本語|にほんご}を{勉強|べんきょう}しています。", vi: "Vâng, tôi là học sinh. Tôi đang học tiếng Nhật." },
      { speaker: "A", text: "そうですか。どうぞよろしくおねがいします。", vi: "Vậy à. Mong được bạn giúp đỡ." },
      { speaker: "B", text: "こちらこそ、よろしくおねがいします。", vi: "Tôi cũng mong được anh giúp đỡ." },
    ],
    questions: [
      { question: "Mai đến từ đâu?", options: ["Nhật Bản", "Việt Nam", "Trung Quốc", "Hàn Quốc"], answer: "Việt Nam", explain: "Mai nói ベトナムから来ました." },
      { question: "Mai là gì?", options: ["Giáo viên", "Nhân viên công ty", "Học sinh", "Bác sĩ"], answer: "Học sinh", explain: "Mai trả lời はい、学生です." },
      { question: "Mai đang học gì?", options: ["Tiếng Nhật", "Tiếng Anh", "Tiếng Trung", "Toán"], answer: "Tiếng Nhật", explain: "Mai nói 日本語を勉強しています." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "l5-002", title: "Số và giờ", kind: "Hội thoại ngắn",
    lines: [
      { speaker: "A", text: "すみません、{今|いま}{何時|なんじ}ですか。", vi: "Xin lỗi, bây giờ là mấy giờ?" },
      { speaker: "B", text: "{四時半|よじはん}です。", vi: "4 giờ rưỡi." },
      { speaker: "A", text: "{映画|えいが}は{何時|なんじ}からですか。", vi: "Phim bắt đầu từ mấy giờ?" },
      { speaker: "B", text: "{五時|ごじ}からです。", vi: "Từ 5 giờ." },
      { speaker: "A", text: "じゃあ、あと{三十分|さんじゅっぷん}ありますね。", vi: "Vậy còn 30 phút nữa nhỉ." },
      { speaker: "B", text: "ええ。コーヒーを{飲|の}みませんか。", vi: "Ừ. Uống cà phê không?" },
    ],
    questions: [
      { question: "Bây giờ là mấy giờ?", options: ["4:00", "5:00", "4:30", "5:30"], answer: "4:30", explain: "四時半 là 4 giờ rưỡi." },
      { question: "Phim bắt đầu lúc mấy giờ?", options: ["5:00", "4:30", "3:00", "5:30"], answer: "5:00", explain: "映画は五時からです." },
      { question: "Người B rủ làm gì?", options: ["Xem tivi", "Uống cà phê", "Ăn cơm", "Về nhà"], answer: "Uống cà phê", explain: "コーヒーを飲みませんか là lời mời." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "l5-003", title: "Mua sắm", kind: "Hội thoại ngắn",
    lines: [
      { speaker: "B", text: "いらっしゃいませ。", vi: "Kính chào quý khách." },
      { speaker: "A", text: "このりんごはいくらですか。", vi: "Táo này bao nhiêu tiền?" },
      { speaker: "B", text: "{一|ひと}つ{百円|ひゃくえん}です。", vi: "Một quả 100 yên." },
      { speaker: "A", text: "じゃあ、{三|みっ}つください。", vi: "Vậy cho tôi 3 quả." },
      { speaker: "B", text: "はい、{三百円|さんびゃくえん}です。", vi: "Vâng, 300 yên." },
      { speaker: "A", text: "これでおねがいします。", vi: "Tôi gửi tiền." },
    ],
    questions: [
      { question: "Người A mua gì?", options: ["Cam", "Chuối", "Bánh mì", "Táo"], answer: "Táo", explain: "りんご là quả táo." },
      { question: "Người A mua mấy quả?", options: ["1", "3", "2", "5"], answer: "3", explain: "三つください là cho 3 cái." },
      { question: "Tổng cộng bao nhiêu tiền?", options: ["300 yên", "100 yên", "500 yên", "1000 yên"], answer: "300 yên", explain: "三百円 là 300 yên." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
  {
    id: "l5-004", title: "Hỏi đường", kind: "Hội thoại ngắn",
    lines: [
      { speaker: "A", text: "すみません、{駅|えき}はどこですか。", vi: "Xin lỗi, nhà ga ở đâu?" },
      { speaker: "B", text: "この{道|みち}をまっすぐ{行|い}ってください。", vi: "Hãy đi thẳng đường này." },
      { speaker: "B", text: "{銀行|ぎんこう}のかどを{右|みぎ}に{曲|ま}がってください。", vi: "Đến góc ngân hàng thì rẽ phải." },
      { speaker: "A", text: "{歩|ある}いて{何分|なんぷん}ぐらいですか。", vi: "Đi bộ khoảng mấy phút?" },
      { speaker: "B", text: "{五分|ごふん}ぐらいです。", vi: "Khoảng 5 phút." },
      { speaker: "A", text: "ありがとうございます。", vi: "Cảm ơn." },
    ],
    questions: [
      { question: "Người A muốn đến đâu?", options: ["Ngân hàng", "Bưu điện", "Nhà ga", "Trường học"], answer: "Nhà ga", explain: "駅はどこですか là hỏi nhà ga." },
      { question: "Đến góc ngân hàng thì làm gì?", options: ["Rẽ phải", "Rẽ trái", "Đi thẳng", "Quay lại"], answer: "Rẽ phải", explain: "右に曲がってください là rẽ phải." },
      { question: "Đi bộ mất khoảng bao lâu?", options: ["10 phút", "15 phút", "30 phút", "5 phút"], answer: "5 phút", explain: "五分ぐらい là khoảng 5 phút." },
    ],
    level: "N5", source: "Tự soạn", license: "original", reviewStatus: "draft",
  },
];

/**
 * Mẫu mindmap dựng sẵn (draft). 好 thuộc bộ 女, nên mẫu kanji gọi là "chứa chữ 子", không gọi là "bộ Tử".
 * @type {import("../lib/mindmap").TreeNode}
 */
export const MINDMAP_KANJI_KO = {
  kind: "root", label: "子", sub: "TỬ", meaning: "con, đứa trẻ",
  children: [
    { kind: "kanji", label: "学", sub: "HỌC", meaning: "học", children: [
      { kind: "vocab", label: "学生", sub: "がくせい", meaning: "học sinh, sinh viên" },
      { kind: "vocab", label: "学校", sub: "がっこう", meaning: "trường học" },
    ] },
    { kind: "kanji", label: "字", sub: "TỰ", meaning: "chữ", children: [
      { kind: "vocab", label: "文字", sub: "もじ", meaning: "chữ viết" },
      { kind: "vocab", label: "漢字", sub: "かんじ", meaning: "chữ Hán" },
    ] },
    { kind: "kanji", label: "好", sub: "HẢO", meaning: "thích", children: [
      { kind: "vocab", label: "好き", sub: "すき", meaning: "thích" },
      { kind: "vocab", label: "大好き", sub: "だいすき", meaning: "rất thích" },
    ] },
  ],
};

/** Cách nhóm mẫu ngữ pháp cho mindmap (id lấy từ GRAMMAR). */
export const MINDMAP_GRAMMAR_GROUPS = [
  { label: "Trợ từ", ids: ["g5-001", "g5-002", "g5-003", "g5-004", "g5-005", "g5-006", "g5-012"] },
  { label: "Dạng động từ", ids: ["g5-007", "g5-008", "g5-009", "g5-010", "g5-011"] },
  { label: "Nối câu", ids: ["g5-013"] },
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
