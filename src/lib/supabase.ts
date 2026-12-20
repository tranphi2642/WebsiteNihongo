import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// CHƯA DÙNG: tạm thời nội dung lấy từ datasample.js. Giữ lại để nối CSDL sau.
// Trả về null khi chưa cấu hình biến môi trường, để web vẫn chạy được bằng dữ liệu mẫu ở src/data.
// Chỉ dùng anon key: quyền đọc/ghi do RLS trong supabase/migrations quyết định, không phải do client.
let cached: SupabaseClient | null | undefined;

export function getSupabase(): SupabaseClient | null {
  if (cached !== undefined) return cached;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  cached = url && key ? createClient(url, key) : null;
  return cached;
}
