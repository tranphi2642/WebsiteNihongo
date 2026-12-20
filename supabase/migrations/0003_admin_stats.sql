-- Hàm thống kê cho dashboard admin. Trả về số TỔNG HỢP dạng jsonb, không trả dữ liệu từng người học.
-- Mỗi hàm tự kiểm tra authorize('users.manage') (security definer bỏ qua RLS nên phải chặn ở trong hàm).
-- CHƯA chạy thử trên Postgres thật. Cần 0001 và 0002 đã áp dụng.

-- Dùng chung: chặn người không phải admin. Thiếu quyền thì dừng với mã 42501 (insufficient_privilege).
create or replace function admin_stats_guard() returns void language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.authorize('users.manage') then
    raise exception 'Không đủ quyền' using errcode = '42501';
  end if;
end $$;

-- Người dùng theo vai trò (đủ 4 vai trò, vai trò chưa có ai trả về 0).
create or replace function admin_stats_users_by_role() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.admin_stats_guard();
  return (
    select coalesce(jsonb_agg(jsonb_build_object('role', r.role, 'count', coalesce(c.n, 0)) order by r.ord), '[]'::jsonb)
    from unnest(enum_range(null::public.app_role)) with ordinality as r(role, ord)
    left join (select role, count(*) n from public.user_roles group by role) c on c.role = r.role
  );
end $$;

-- Nội dung theo bảng và trạng thái duyệt.
create or replace function admin_stats_content_by_status() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.admin_stats_guard();
  return (
    select coalesce(jsonb_agg(jsonb_build_object('table', t, 'status', review_status, 'count', n) order by t, review_status), '[]'::jsonb)
    from (
      select 'kana' t, review_status, count(*) n from public.kana group by review_status
      union all select 'vocab', review_status, count(*) from public.vocab group by review_status
      union all select 'grammar', review_status, count(*) from public.grammar group by review_status
      union all select 'kanji', review_status, count(*) from public.kanji group by review_status
    ) x
  );
end $$;

-- Lượt ôn mỗi ngày trong p_days ngày gần nhất (ngày không có lượt trả về 0), theo múi giờ Việt Nam.
create or replace function admin_stats_daily_reviews(p_days int) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.admin_stats_guard();
  if p_days not in (7, 30, 90) then
    raise exception 'p_days phải là 7, 30 hoặc 90' using errcode = '22023';
  end if;
  return (
    select coalesce(jsonb_agg(jsonb_build_object('day', d.day, 'count', coalesce(c.n, 0)) order by d.day), '[]'::jsonb)
    from (
      select generate_series(
        ((now() at time zone 'Asia/Ho_Chi_Minh')::date - (p_days - 1)),
        (now() at time zone 'Asia/Ho_Chi_Minh')::date, interval '1 day')::date as day
    ) d
    left join (
      select (reviewed_at at time zone 'Asia/Ho_Chi_Minh')::date day, count(*) n
      from public.review_logs
      where reviewed_at >= now() - make_interval(days => p_days + 1)
      group by 1
    ) c on c.day = d.day
  );
end $$;

-- Số người có ít nhất một lượt ôn trong p_days ngày gần nhất.
create or replace function admin_stats_active_users(p_days int) returns int language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.admin_stats_guard();
  if p_days not in (7, 30, 90) then
    raise exception 'p_days phải là 7, 30 hoặc 90' using errcode = '22023';
  end if;
  return (select count(distinct user_id) from public.review_logs where reviewed_at >= now() - make_interval(days => p_days));
end $$;

-- Từ có tỷ lệ chọn "Quên" (rating = 1) cao nhất. Chỉ tính từ có ít nhất p_min_reviews lượt để tỷ lệ có ý nghĩa.
create or replace function admin_stats_top_forgotten(p_limit int default 5, p_min_reviews int default 20) returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  perform public.admin_stats_guard();
  return (
    select coalesce(jsonb_agg(row_to_json(t)), '[]'::jsonb) from (
      select v.id, v.lemma, v.reading, v.meaning_vi,
             round(avg((rl.rating = 1)::int)::numeric, 2) as forget_rate, count(*) as reviews
      from public.review_logs rl
      join public.srs_cards sc on sc.id = rl.card_id and sc.item_type = 'vocab'
      join public.vocab v on v.id = sc.item_id
      group by v.id, v.lemma, v.reading, v.meaning_vi
      having count(*) >= p_min_reviews
      order by forget_rate desc, reviews desc
      limit least(greatest(p_limit, 1), 50)
    ) t
  );
end $$;

-- Chỉ người đã đăng nhập mới gọi được (và hàm tự kiểm tra quyền admin); anon và public bị chặn.
do $$
declare f text;
begin
  foreach f in array array[
    'admin_stats_guard()', 'admin_stats_users_by_role()', 'admin_stats_content_by_status()',
    'admin_stats_daily_reviews(int)', 'admin_stats_active_users(int)', 'admin_stats_top_forgotten(int,int)'
  ] loop
    execute format('revoke execute on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
