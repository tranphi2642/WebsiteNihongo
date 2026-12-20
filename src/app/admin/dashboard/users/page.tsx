import { Bars, Badge } from "@/components/admin/Parts";
import { requirePermission } from "@/lib/auth";
import { getDashboardStats } from "@/lib/stats";

export default async function UsersStats() {
  await requirePermission("users.manage", "/admin/dashboard/users");
  const s = await getDashboardStats(30);
  return (
    <>
      <h1>Người dùng</h1>
      <p className="lead">Tổng {s.users.total} tài khoản mẫu. Danh sách chi tiết ở trang Quản trị.</p>
      <div className="panel">
        <h2>Theo vai trò <Badge kind="real" /></h2>
        <Bars rows={s.users.byRole.map((r) => ({ label: r.label, value: r.count }))} />
      </div>
    </>
  );
}
