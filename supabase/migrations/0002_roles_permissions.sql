-- Phân quyền theo vai trò (RBAC) theo hướng dẫn chính thức của Supabase:
-- vai trò ở bảng riêng -> Custom Access Token Hook đưa vào JWT (claim user_role) -> RLS gọi authorize().
-- CHƯA chạy thử trên Postgres thật. Sau khi áp dụng phải bật hook ở Authentication > Hooks
-- (hoặc supabase/config.toml khi chạy local), nếu không mọi policy dùng authorize() sẽ từ chối tất cả.
-- Ma trận quyền phải khớp ROLE_PERMISSIONS trong src/data/datasample.js.

create type app_role as enum ('learner', 'premium', 'editor', 'admin');
create type app_permission as enum ('content.read_premium', 'content.write', 'content.review', 'content.publish', 'users.manage');

-- Mỗi người đúng một vai trò (unique user_id) để claim trong JWT không mơ hồ.
create table user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role app_role not null default 'learner',
  updated_at timestamptz not null default now()
);

create table role_permissions (
  role app_role not null,
  permission app_permission not null,
  primary key (role, permission)
);

insert into role_permissions (role, permission) values
  ('premium', 'content.read_premium'),
  ('editor', 'content.read_premium'), ('editor', 'content.write'), ('editor', 'content.review'),
  ('admin', 'content.read_premium'), ('admin', 'content.write'), ('admin', 'content.review'),
  ('admin', 'content.publish'), ('admin', 'users.manage');

-- Hai bảng này bật RLS và KHÔNG có policy cho anon/authenticated: client không đọc/ghi được,
-- nếu không người dùng tự cấp quyền admin cho mình. Đổi vai trò chỉ qua server dùng service_role.
alter table user_roles enable row level security;
alter table role_permissions enable row level security;
revoke all on table user_roles, role_permissions from anon, authenticated;

-- Người mới đăng ký mặc định là learner.
create or replace function handle_new_user_role() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.user_roles (user_id, role) values (new.id, 'learner') on conflict do nothing;
  return new;
end $$;
create trigger on_auth_user_created_role after insert on auth.users
  for each row execute function handle_new_user_role();

-- Hook cấp token: gắn claim user_role. Vai trò đổi có hiệu lực khi token làm mới (hoặc đăng nhập lại).
create or replace function custom_access_token_hook(event jsonb) returns jsonb language plpgsql stable as $$
declare
  claims jsonb;
  found_role public.app_role;
begin
  select role into found_role from public.user_roles where user_id = (event->>'user_id')::uuid;
  claims := event->'claims';
  claims := jsonb_set(claims, '{user_role}', to_jsonb(coalesce(found_role, 'learner'::public.app_role)));
  return jsonb_set(event, '{claims}', claims);
end $$;

grant usage on schema public to supabase_auth_admin;
grant execute on function custom_access_token_hook to supabase_auth_admin;
revoke execute on function custom_access_token_hook from authenticated, anon, public;
grant select on table user_roles to supabase_auth_admin;
create policy "auth admin reads roles" on user_roles as permissive for select to supabase_auth_admin using (true);

-- authorize(): true nếu vai trò trong JWT có quyền được hỏi. Thiếu claim => null => đếm 0 => false (mặc định từ chối).
create or replace function authorize(requested_permission app_permission) returns boolean
language plpgsql stable security definer set search_path = '' as $$
declare
  jwt_role public.app_role;
  granted int;
begin
  jwt_role := (auth.jwt() ->> 'user_role')::public.app_role;
  select count(*) into granted from public.role_permissions rp
    where rp.permission = requested_permission and rp.role = jwt_role;
  return granted > 0;
end $$;

-- Được phép đặt review_status = s hay không: draft cần write, reviewed cần review, published cần publish.
create or replace function can_set_status(s text) returns boolean
language sql stable set search_path = '' as $$
  select case s
    when 'draft' then public.authorize('content.write')
    when 'reviewed' then public.authorize('content.review')
    when 'published' then public.authorize('content.publish')
    else false
  end
$$;

-- ===== Nội dung premium =====
-- Thay policy "đọc công khai bản published" (0001) bằng hai policy: bản free cho mọi người,
-- bản premium chỉ cho vai trò có content.read_premium.
do $$
declare t text;
begin
  foreach t in array array['lessons','kanji','vocab','grammar']
  loop
    execute format('alter table %I add column is_premium boolean not null default false', t);
    execute format('drop policy "public read published" on %I', t);
    execute format('create policy "read published free" on %I for select using (review_status = ''published'' and not is_premium)', t);
    execute format('create policy "read published premium" on %I for select using (review_status = ''published'' and is_premium and public.authorize(''content.read_premium''))', t);
  end loop;
end $$;

-- ===== Biên tập nội dung =====
do $$
declare t text;
begin
  foreach t in array array['lessons','kanji','vocab','grammar','example_sentences']
  loop
    -- Người soạn thấy cả bản draft/reviewed.
    execute format('create policy "editors read all" on %I for select using (public.authorize(''content.write''))', t);
    -- Thêm/sửa: trạng thái đích phải nằm trong quyền của người làm (không tự xuất bản nếu thiếu content.publish).
    execute format('create policy "editors insert" on %I for insert with check (public.authorize(''content.write'') and public.can_set_status(review_status))', t);
    execute format('create policy "editors update" on %I for update using (public.authorize(''content.write'')) with check (public.can_set_status(review_status))', t);
    -- Xóa: chỉ người có quyền xuất bản (admin).
    execute format('create policy "publishers delete" on %I for delete using (public.authorize(''content.publish''))', t);
  end loop;
end $$;

-- Lưu ý còn lại (chưa làm ở migration này):
-- * Đồng bộ vai trò premium từ bảng subscriptions (webhook thanh toán chạy server) thay vì gán tay.
-- * Chấm điểm đề thi qua hàm server để không lộ question_options.is_correct trước khi nộp bài.
-- * Giới hạn số lần gọi (rate limit) cho đăng nhập và chấm phát âm.
