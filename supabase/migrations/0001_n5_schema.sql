-- Lược đồ MVP N5 theo tài liệu "Thiết kế cơ sở dữ liệu N5".
-- Nguyên tắc: mọi bản ghi nội dung có source, license, review_status; người học chỉ thấy 'published'.
-- Chạy trên Supabase (Postgres 15+, có schema auth và hàm auth.uid()).

create extension if not exists pgcrypto;

-- ============ Kiểu dùng chung ============
create or replace function set_updated_at() returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ============ NỘI DUNG ============
create table lessons (
  id uuid primary key default gen_random_uuid(),
  level text not null default 'N5' check (level in ('N5','N4','N3','N2','N1')),
  slug text not null unique,
  title_vi text not null,
  position int not null default 0,
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table kana (
  id uuid primary key default gen_random_uuid(),
  script text not null check (script in ('hiragana','katakana')),
  char text not null,
  romaji text not null,
  row_group text not null,
  position int not null,
  review_status text not null default 'published' check (review_status in ('draft','reviewed','published')),
  unique (script, char)
);

create table kanji (
  id uuid primary key default gen_random_uuid(),
  level text not null default 'N5' check (level in ('N5','N4','N3','N2','N1')),
  char text not null unique,
  onyomi text[] not null default '{}',
  kunyomi text[] not null default '{}',
  meaning_vi text not null,
  stroke_count int check (stroke_count > 0),
  source text not null default 'unverified',
  license text not null default 'unverified',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table vocab (
  id uuid primary key default gen_random_uuid(),
  level text not null default 'N5' check (level in ('N5','N4','N3','N2','N1')),
  lemma text not null,
  reading text not null,
  romaji text,
  pos text not null,
  meaning_vi text not null,
  lesson_id uuid references lessons(id) on delete set null,
  source text not null default 'unverified',
  license text not null default 'unverified',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lemma, reading)
);
create index vocab_level_status_idx on vocab (level, review_status);

create table vocab_kanji (
  vocab_id uuid not null references vocab(id) on delete cascade,
  kanji_id uuid not null references kanji(id) on delete cascade,
  primary key (vocab_id, kanji_id)
);

create table grammar (
  id uuid primary key default gen_random_uuid(),
  level text not null default 'N5' check (level in ('N5','N4','N3','N2','N1')),
  pattern text not null,
  meaning_vi text not null,
  explanation_vi text not null,
  lesson_id uuid references lessons(id) on delete set null,
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table grammar_related (
  grammar_id uuid not null references grammar(id) on delete cascade,
  related_id uuid not null references grammar(id) on delete cascade,
  relation text not null default 'similar' check (relation in ('similar','contrast','prerequisite')),
  primary key (grammar_id, related_id),
  check (grammar_id <> related_id)
);

create table example_sentences (
  id uuid primary key default gen_random_uuid(),
  ja text not null,
  reading text,
  vi text not null,
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now()
);

-- Liên kết đa hình: một câu ví dụ gắn được vào từ vựng, ngữ pháp hoặc kanji.
-- Không có khóa ngoại thật cho target_id (đa hình), nên trigger bên dưới kiểm tra tồn tại.
create table sentence_links (
  sentence_id uuid not null references example_sentences(id) on delete cascade,
  target_type text not null check (target_type in ('vocab','grammar','kanji')),
  target_id uuid not null,
  primary key (sentence_id, target_type, target_id)
);
create index sentence_links_target_idx on sentence_links (target_type, target_id);

create or replace function check_sentence_link() returns trigger language plpgsql as $$
begin
  if new.target_type = 'vocab' and not exists (select 1 from vocab where id = new.target_id) then
    raise exception 'vocab % không tồn tại', new.target_id;
  elsif new.target_type = 'grammar' and not exists (select 1 from grammar where id = new.target_id) then
    raise exception 'grammar % không tồn tại', new.target_id;
  elsif new.target_type = 'kanji' and not exists (select 1 from kanji where id = new.target_id) then
    raise exception 'kanji % không tồn tại', new.target_id;
  end if;
  return new;
end $$;
create trigger sentence_links_check before insert or update on sentence_links
  for each row execute function check_sentence_link();

create table audio_items (
  id uuid primary key default gen_random_uuid(),
  script_ja text not null,
  storage_path text,
  duration_seconds int check (duration_seconds > 0),
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now()
);

-- ============ NGƯỜI HỌC ============
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  target_level text not null default 'N5' check (target_level in ('N5','N4','N3','N2','N1')),
  created_at timestamptz not null default now()
);

-- Tự tạo profile khi có người đăng ký, để client không cần quyền insert vào bảng này.
create or replace function handle_new_user() returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into profiles (id) values (new.id) on conflict do nothing;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

create table srs_cards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_type text not null check (item_type in ('kana','vocab','kanji','grammar')),
  item_id uuid not null,
  box int not null default 0 check (box between 0 and 5),
  stability real,
  difficulty real,
  due_at timestamptz not null default now(),
  last_reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id, item_type, item_id)
);
create index srs_cards_due_idx on srs_cards (user_id, due_at);

create table review_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  card_id uuid not null references srs_cards(id) on delete cascade,
  rating smallint not null check (rating between 1 and 4),
  reviewed_at timestamptz not null default now()
);
create index review_logs_user_idx on review_logs (user_id, reviewed_at desc);

create table user_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references lessons(id) on delete cascade,
  completed_at timestamptz,
  primary key (user_id, lesson_id)
);

create table pronunciation_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  target_text text not null,
  recognized_text text,
  score real check (score between 0 and 1),
  created_at timestamptz not null default now()
);

create table writing_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_type text not null check (item_type in ('kana','kanji')),
  item_id uuid not null,
  strokes jsonb,
  created_at timestamptz not null default now()
);

create table mindmaps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  kind text not null check (kind in ('vocab','grammar','kanji')),
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create trigger mindmaps_updated before update on mindmaps
  for each row execute function set_updated_at();

-- ============ ĐỀ THI ============
-- Cấu trúc đề N5 CHƯA xác minh từ nguồn chính thức; giá trị nằm trong rules (jsonb) để sửa không cần migration.
create table exam_templates (
  id uuid primary key default gen_random_uuid(),
  level text not null check (level in ('N5','N4','N3','N2','N1')),
  name text not null,
  rules jsonb not null default '{}'::jsonb,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table exams (
  id uuid primary key default gen_random_uuid(),
  template_id uuid not null references exam_templates(id),
  title text not null,
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now()
);

create table exam_sections (
  id uuid primary key default gen_random_uuid(),
  exam_id uuid not null references exams(id) on delete cascade,
  name text not null,
  position int not null,
  time_limit_minutes int check (time_limit_minutes > 0),
  score_group text not null check (score_group in ('language_knowledge','reading','listening')),
  unique (exam_id, position)
);

create table passages (
  id uuid primary key default gen_random_uuid(),
  body_ja text not null,
  audio_id uuid references audio_items(id) on delete set null,
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published'))
);

create table questions (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('single_choice')),
  stem text not null,
  explanation_vi text,
  passage_id uuid references passages(id) on delete set null,
  audio_id uuid references audio_items(id) on delete set null,
  source text not null default 'original',
  license text not null default 'proprietary',
  review_status text not null default 'draft' check (review_status in ('draft','reviewed','published')),
  created_at timestamptz not null default now()
);

create table question_options (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  label text not null,
  is_correct boolean not null default false,
  position int not null,
  unique (question_id, position)
);
-- Mỗi câu đúng một đáp án đúng.
create unique index question_options_one_correct on question_options (question_id) where is_correct;

create table question_tags (
  question_id uuid not null references questions(id) on delete cascade,
  tag text not null,
  primary key (question_id, tag)
);

create table exam_questions (
  exam_id uuid not null references exams(id) on delete cascade,
  section_id uuid not null references exam_sections(id) on delete cascade,
  question_id uuid not null references questions(id) on delete restrict,
  position int not null,
  points numeric not null default 1 check (points >= 0),
  primary key (exam_id, question_id),
  unique (section_id, position)
);

create table attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  exam_id uuid not null references exams(id),
  started_at timestamptz not null default now(),
  finished_at timestamptz,
  score jsonb
);

create table attempt_answers (
  attempt_id uuid not null references attempts(id) on delete cascade,
  question_id uuid not null references questions(id),
  option_id uuid references question_options(id),
  answered_at timestamptz not null default now(),
  primary key (attempt_id, question_id)
);

-- ============ GÓI DỊCH VỤ VÀ KIỂM DUYỆT ============
create table plans (
  code text primary key,
  name text not null,
  price_vnd int check (price_vnd >= 0)
);
insert into plans (code, name, price_vnd) values ('free', 'Miễn phí', 0), ('premium', 'Premium', null);

create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_code text not null references plans(code),
  status text not null check (status in ('active','canceled','expired')),
  provider text,
  provider_ref text,
  current_period_end timestamptz,
  created_at timestamptz not null default now()
);
create index subscriptions_user_idx on subscriptions (user_id);

create table content_reviews (
  id uuid primary key default gen_random_uuid(),
  target_table text not null,
  target_id uuid not null,
  reviewer text not null,
  verdict text not null check (verdict in ('approved','rejected','needs_changes')),
  note text,
  created_at timestamptz not null default now()
);

-- ============ RLS ============
-- Bảng nội dung: ai cũng đọc được bản đã published. Ghi nội dung chỉ qua service role (bỏ qua RLS).
do $$
declare t text;
begin
  foreach t in array array['lessons','kana','kanji','vocab','grammar','example_sentences','audio_items','exams','passages','questions']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "public read published" on %I for select using (review_status = ''published'')', t);
  end loop;
end $$;

-- Bảng liên kết nội dung: đọc công khai (dữ liệu chỉ là khóa; nội dung thật vẫn bị lọc theo bảng chính).
do $$
declare t text;
begin
  foreach t in array array['vocab_kanji','grammar_related','sentence_links','question_tags','exam_sections','exam_questions','exam_templates','plans']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "public read" on %I for select using (true)', t);
  end loop;
end $$;

-- Đáp án đúng nằm trong question_options.is_correct: KHÔNG mở đọc công khai, để người học không xem trước đáp án.
-- Việc chấm điểm và hiển thị đáp án sau khi nộp đi qua hàm server (service role) ở giai đoạn làm đề thi.
alter table question_options enable row level security;

-- Bảng của người học: chỉ chủ sở hữu.
do $$
declare t text;
begin
  foreach t in array array['srs_cards','review_logs','pronunciation_attempts','writing_attempts','mindmaps','attempts','user_progress']
  loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy "own rows" on %I for all using (user_id = auth.uid()) with check (user_id = auth.uid())', t);
  end loop;
end $$;

alter table profiles enable row level security;
create policy "own profile read" on profiles for select using (id = auth.uid());
create policy "own profile update" on profiles for update using (id = auth.uid()) with check (id = auth.uid());

alter table subscriptions enable row level security;
create policy "own subscriptions read" on subscriptions for select using (user_id = auth.uid());

-- attempt_answers không có user_id: kiểm tra qua attempts.
alter table attempt_answers enable row level security;
create policy "own answers" on attempt_answers for all
  using (exists (select 1 from attempts a where a.id = attempt_id and a.user_id = auth.uid()))
  with check (exists (select 1 from attempts a where a.id = attempt_id and a.user_id = auth.uid()));

-- content_reviews: chỉ service role.
alter table content_reviews enable row level security;
