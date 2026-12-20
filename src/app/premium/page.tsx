import { requirePermission } from "@/lib/auth";

export default async function PremiumPage() {
  await requirePermission("content.read_premium", "/premium");
  return (
    <>
      <h1>Nội dung Premium</h1>
      <p className="lead">Chưa có nội dung. Khu vực này dành cho đề luyện thi và bài học trả phí sau này.</p>
    </>
  );
}
