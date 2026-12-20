import SideNav from "@/components/admin/SideNav";
import { requirePermission } from "@/lib/auth";

// Layout KHÔNG chạy lại khi chuyển trang con trong Next.js, nên mỗi page vẫn tự gọi requirePermission.
// Lần kiểm tra ở đây chỉ để chặn sớm lần vào đầu tiên.
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requirePermission("users.manage", "/admin/dashboard");
  return (
    <div className="dash-layout">
      <SideNav />
      <div className="dash-content">
        <div className="banner" role="note">
          <strong>Dữ liệu mô phỏng.</strong> Chỉ thẻ "Thật" lấy từ dữ liệu mẫu hiện có; thẻ "Mô phỏng" là số minh họa vì chưa có CSDL.
        </div>
        {children}
        <p className="foot">Mọi số liệu là tổng hợp, không hiển thị tiến độ từng người học.</p>
      </div>
    </div>
  );
}
