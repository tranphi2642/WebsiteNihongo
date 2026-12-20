# WebsiteNihongo

Website học tiếng Nhật từ cơ bản đến nâng cao. Giai đoạn hiện tại: MVP N5 (bảng kana, thẻ từ vựng).

## Công nghệ
Next.js (App Router, TypeScript) + Supabase (Postgres, Auth, RLS).

## Chạy thử
```bash
npm install
cp .env.example .env.local   # để trống thì dùng dữ liệu mẫu trong src/data
npm run dev
npm test                     # test logic ôn tập và dữ liệu mẫu
```

## Cơ sở dữ liệu
1. Chạy `supabase/migrations/0001_n5_schema.sql` trên dự án Supabase.
2. Chạy `supabase/seed.sql` (sinh từ `src/data`). Kana là `published`; từ vựng và câu ví dụ là `draft` cho đến khi người rà soát tiếng Nhật duyệt.

## Nguyên tắc nội dung
- Mọi câu hỏi, đoạn văn, kịch bản nghe do nhóm tự soạn; không sao chép hay chỉnh sửa đề JLPT thật.
- Mỗi bản ghi nội dung có `source`, `license`, `review_status`; người học chỉ thấy `published`.
- Cấu trúc đề N5 chưa xác minh từ nguồn chính thức (`exam_templates.verified = false`).
- Không liên kết với kỳ thi JLPT.

## Trạng thái kiểm chứng
Đã chạy test logic (`npm test`). Chưa chạy được `next build`, typecheck và SQL trên Postgres thật.
