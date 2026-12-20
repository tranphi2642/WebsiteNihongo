# WebsiteNihongo

Website học tiếng Nhật từ cơ bản đến nâng cao. Giai đoạn hiện tại: MVP N5 (bảng kana, thẻ từ vựng).

## Công nghệ
Next.js (App Router, TypeScript) + Supabase (Postgres, Auth, RLS).

## Chạy thử
```bash
npm install
npm run dev
npm test                     # test logic ôn tập và dữ liệu mẫu
```

## Phân quyền và bảo mật
- Vai trò: learner, premium, editor (soạn + duyệt), admin (thêm xuất bản và quản lý người dùng). Ma trận quyền ở `src/data/datasample.js`, logic ở `src/lib/permissions.ts`.
- Hiện dùng người dùng mẫu và đăng nhập thử (cookie phiên ký HMAC, httpOnly). Production mặc định tắt đăng nhập thử (`ALLOW_SAMPLE_LOGIN`). Đăng nhập Google sẽ nối qua Supabase Auth.
- Kiểm tra quyền ở từng trang qua `src/lib/auth.ts`; `middleware.ts` chỉ chuyển hướng sớm, không phải lớp bảo vệ chính.
- Khi nối DB: áp dụng `supabase/migrations/0002_roles_permissions.sql` và BẬT Custom Access Token Hook. Khóa `service_role` chỉ dùng ở server.
- Header bảo mật (CSP, HSTS, X-Frame-Options...) ở `next.config.mjs`.

## Dashboard thống kê (chỉ admin)
- Đường dẫn `/admin/dashboard` (Tổng quan, Người dùng, Nội dung, Hoạt động học). Mỗi trang tự gọi `requirePermission("users.manage")`.
- Số liệu lấy qua `src/lib/stats.ts`. Hiện: người dùng và nội dung là số thật từ dữ liệu mẫu; hoạt động học là MÔ PHỎNG (`SIMULATED_ACTIVITY` trong `datasample.js`), giao diện luôn gắn nhãn.
- Biểu đồ dùng `chart.js` + `react-chartjs-2`, có bảng số thay thế. Khi nối DB: áp dụng `0003_admin_stats.sql` và đổi thân `getDashboardStats`.

## Dữ liệu hiện tại
Tạm thời mọi trang lấy nội dung từ `src/data/datasample.js` qua `src/lib/content.ts`. Chưa nối CSDL; khi nối chỉ sửa `content.ts`.

## Cơ sở dữ liệu (chưa nối)
1. Chạy `supabase/migrations/0001_n5_schema.sql` trên dự án Supabase.
2. Chạy `supabase/seed.sql` (sinh từ `src/data`). Kana là `published`; từ vựng và câu ví dụ là `draft` cho đến khi người rà soát tiếng Nhật duyệt.

## Nguyên tắc nội dung
- Mọi câu hỏi, đoạn văn, kịch bản nghe do nhóm tự soạn; không sao chép hay chỉnh sửa đề JLPT thật.
- Mỗi bản ghi nội dung có `source`, `license`, `review_status`; người học chỉ thấy `published`.
- Cấu trúc đề N5 chưa xác minh từ nguồn chính thức (`exam_templates.verified = false`).
- Không liên kết với kỳ thi JLPT.

## Trạng thái kiểm chứng
Đã chạy test logic (`npm test`). Chưa chạy được `next build`, typecheck và SQL trên Postgres thật.
