-- Dữ liệu mẫu N5. Sinh từ src/data/*.ts để hai nguồn không lệch nhau.
-- Kana: published (bảng chữ cái là kiến thức chung). Từ vựng và câu ví dụ do nhóm soạn có hỗ trợ AI:
-- để 'draft' cho đến khi người rà soát tiếng Nhật duyệt, nên người học chưa thấy trên môi trường thật.

insert into kana (script, char, romaji, row_group, position) values
  ('hiragana', 'あ', 'a', 'a', 0),
  ('hiragana', 'い', 'i', 'a', 1),
  ('hiragana', 'う', 'u', 'a', 2),
  ('hiragana', 'え', 'e', 'a', 3),
  ('hiragana', 'お', 'o', 'a', 4),
  ('hiragana', 'か', 'ka', 'ka', 5),
  ('hiragana', 'き', 'ki', 'ka', 6),
  ('hiragana', 'く', 'ku', 'ka', 7),
  ('hiragana', 'け', 'ke', 'ka', 8),
  ('hiragana', 'こ', 'ko', 'ka', 9),
  ('hiragana', 'さ', 'sa', 'sa', 10),
  ('hiragana', 'し', 'shi', 'sa', 11),
  ('hiragana', 'す', 'su', 'sa', 12),
  ('hiragana', 'せ', 'se', 'sa', 13),
  ('hiragana', 'そ', 'so', 'sa', 14),
  ('hiragana', 'た', 'ta', 'ta', 15),
  ('hiragana', 'ち', 'chi', 'ta', 16),
  ('hiragana', 'つ', 'tsu', 'ta', 17),
  ('hiragana', 'て', 'te', 'ta', 18),
  ('hiragana', 'と', 'to', 'ta', 19),
  ('hiragana', 'な', 'na', 'na', 20),
  ('hiragana', 'に', 'ni', 'na', 21),
  ('hiragana', 'ぬ', 'nu', 'na', 22),
  ('hiragana', 'ね', 'ne', 'na', 23),
  ('hiragana', 'の', 'no', 'na', 24),
  ('hiragana', 'は', 'ha', 'ha', 25),
  ('hiragana', 'ひ', 'hi', 'ha', 26),
  ('hiragana', 'ふ', 'fu', 'ha', 27),
  ('hiragana', 'へ', 'he', 'ha', 28),
  ('hiragana', 'ほ', 'ho', 'ha', 29),
  ('hiragana', 'ま', 'ma', 'ma', 30),
  ('hiragana', 'み', 'mi', 'ma', 31),
  ('hiragana', 'む', 'mu', 'ma', 32),
  ('hiragana', 'め', 'me', 'ma', 33),
  ('hiragana', 'も', 'mo', 'ma', 34),
  ('hiragana', 'や', 'ya', 'ya', 35),
  ('hiragana', 'ゆ', 'yu', 'ya', 36),
  ('hiragana', 'よ', 'yo', 'ya', 37),
  ('hiragana', 'ら', 'ra', 'ra', 38),
  ('hiragana', 'り', 'ri', 'ra', 39),
  ('hiragana', 'る', 'ru', 'ra', 40),
  ('hiragana', 'れ', 're', 'ra', 41),
  ('hiragana', 'ろ', 'ro', 'ra', 42),
  ('hiragana', 'わ', 'wa', 'wa', 43),
  ('hiragana', 'ん', 'n', 'wa', 44),
  ('hiragana', 'を', 'wo', 'wa', 45),
  ('katakana', 'ア', 'a', 'a', 0),
  ('katakana', 'イ', 'i', 'a', 1),
  ('katakana', 'ウ', 'u', 'a', 2),
  ('katakana', 'エ', 'e', 'a', 3),
  ('katakana', 'オ', 'o', 'a', 4),
  ('katakana', 'カ', 'ka', 'ka', 5),
  ('katakana', 'キ', 'ki', 'ka', 6),
  ('katakana', 'ク', 'ku', 'ka', 7),
  ('katakana', 'ケ', 'ke', 'ka', 8),
  ('katakana', 'コ', 'ko', 'ka', 9),
  ('katakana', 'サ', 'sa', 'sa', 10),
  ('katakana', 'シ', 'shi', 'sa', 11),
  ('katakana', 'ス', 'su', 'sa', 12),
  ('katakana', 'セ', 'se', 'sa', 13),
  ('katakana', 'ソ', 'so', 'sa', 14),
  ('katakana', 'タ', 'ta', 'ta', 15),
  ('katakana', 'チ', 'chi', 'ta', 16),
  ('katakana', 'ツ', 'tsu', 'ta', 17),
  ('katakana', 'テ', 'te', 'ta', 18),
  ('katakana', 'ト', 'to', 'ta', 19),
  ('katakana', 'ナ', 'na', 'na', 20),
  ('katakana', 'ニ', 'ni', 'na', 21),
  ('katakana', 'ヌ', 'nu', 'na', 22),
  ('katakana', 'ネ', 'ne', 'na', 23),
  ('katakana', 'ノ', 'no', 'na', 24),
  ('katakana', 'ハ', 'ha', 'ha', 25),
  ('katakana', 'ヒ', 'hi', 'ha', 26),
  ('katakana', 'フ', 'fu', 'ha', 27),
  ('katakana', 'ヘ', 'he', 'ha', 28),
  ('katakana', 'ホ', 'ho', 'ha', 29),
  ('katakana', 'マ', 'ma', 'ma', 30),
  ('katakana', 'ミ', 'mi', 'ma', 31),
  ('katakana', 'ム', 'mu', 'ma', 32),
  ('katakana', 'メ', 'me', 'ma', 33),
  ('katakana', 'モ', 'mo', 'ma', 34),
  ('katakana', 'ヤ', 'ya', 'ya', 35),
  ('katakana', 'ユ', 'yu', 'ya', 36),
  ('katakana', 'ヨ', 'yo', 'ya', 37),
  ('katakana', 'ラ', 'ra', 'ra', 38),
  ('katakana', 'リ', 'ri', 'ra', 39),
  ('katakana', 'ル', 'ru', 'ra', 40),
  ('katakana', 'レ', 're', 'ra', 41),
  ('katakana', 'ロ', 'ro', 'ra', 42),
  ('katakana', 'ワ', 'wa', 'wa', 43),
  ('katakana', 'ン', 'n', 'wa', 44),
  ('katakana', 'ヲ', 'wo', 'wa', 45)
on conflict (script, char) do nothing;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '学生', 'がくせい', 'gakusei', 'Danh từ', 'học sinh, sinh viên', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '私は学生です。', 'Tôi là sinh viên.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '先生', 'せんせい', 'sensei', 'Danh từ', 'giáo viên', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '田中さんは先生です。', 'Anh Tanaka là giáo viên.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '友達', 'ともだち', 'tomodachi', 'Danh từ', 'bạn bè', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '友達と学校へ行きます。', 'Tôi đi đến trường cùng bạn.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '水', 'みず', 'mizu', 'Danh từ', 'nước', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '水を飲みます。', 'Tôi uống nước.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '本', 'ほん', 'hon', 'Danh từ', 'sách', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select 'この本はおもしろいです。', 'Quyển sách này thú vị.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '食べる', 'たべる', 'taberu', 'Động từ nhóm 2', 'ăn', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '朝ごはんを食べます。', 'Tôi ăn sáng.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '飲む', 'のむ', 'nomu', 'Động từ nhóm 1', 'uống', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select 'お茶を飲みます。', 'Tôi uống trà.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '行く', 'いく', 'iku', 'Động từ nhóm 1', 'đi', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '学校へ行きます。', 'Tôi đi đến trường.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '見る', 'みる', 'miru', 'Động từ nhóm 2', 'xem, nhìn', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select 'テレビを見ます。', 'Tôi xem tivi.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '大きい', 'おおきい', 'ookii', 'Tính từ đuôi い', 'to, lớn', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '大きい犬です。', 'Đó là một con chó to.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '小さい', 'ちいさい', 'chiisai', 'Tính từ đuôi い', 'nhỏ, bé', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '小さい本です。', 'Đó là một quyển sách nhỏ.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '新しい', 'あたらしい', 'atarashii', 'Tính từ đuôi い', 'mới', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '新しい本です。', 'Đây là quyển sách mới.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '学校', 'がっこう', 'gakkou', 'Danh từ', 'trường học', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '学校は大きいです。', 'Trường học thì rộng.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '私', 'わたし', 'watashi', 'Đại từ', 'tôi', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '私は先生じゃありません。', 'Tôi không phải giáo viên.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '日本', 'にほん', 'nihon', 'Danh từ', 'Nhật Bản', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '日本へ行きます。', 'Tôi đi Nhật Bản.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '電車', 'でんしゃ', 'densha', 'Danh từ', 'tàu điện', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '電車で学校へ行きます。', 'Tôi đi đến trường bằng tàu điện.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '犬', 'いぬ', 'inu', 'Danh từ', 'chó', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '犬が好きです。', 'Tôi thích chó.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '毎日', 'まいにち', 'mainichi', 'Danh từ, trạng từ', 'mỗi ngày', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '毎日日本語を勉強します。', 'Mỗi ngày tôi học tiếng Nhật.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '今日', 'きょう', 'kyou', 'Danh từ', 'hôm nay', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '今日はいい天気です。', 'Hôm nay trời đẹp.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

with v as (
  insert into vocab (level, lemma, reading, romaji, pos, meaning_vi, source, license, review_status)
  values ('N5', '天気', 'てんき', 'tenki', 'Danh từ', 'thời tiết', 'ai-assisted', 'proprietary', 'draft')
  on conflict (lemma, reading) do nothing returning id
), s as (
  insert into example_sentences (ja, vi, source, license, review_status)
  select '天気がいいです。', 'Thời tiết đẹp.', 'ai-assisted', 'proprietary', 'draft' from v returning id
)
insert into sentence_links (sentence_id, target_type, target_id)
select s.id, 'vocab', v.id from s, v;

