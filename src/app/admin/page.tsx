import Link from "next/link";
import { requirePermission } from "@/lib/auth";
import { ROLE_LABEL, permissionsOf } from "@/lib/permissions";
import { listUsers } from "@/lib/users";

export default async function AdminPage() {
  await requirePermission("users.manage", "/admin");
  const users = await listUsers();
  return (
    <>
      <h1>Quản trị người dùng</h1>
      <p className="lead">Chỉ xem. Đổi vai trò sẽ làm khi nối CSDL, và chỉ qua server (service role), không qua trình duyệt.</p>
      <p><Link href="/admin/dashboard" className="btn primary">Xem thống kê</Link></p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Tên</th><th>Email</th><th>Vai trò</th><th>Quyền</th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.displayName}</td>
                <td>{u.email}</td>
                <td>{ROLE_LABEL[u.role]}</td>
                <td><small>{permissionsOf(u.role).join(", ") || "Chỉ nội dung miễn phí"}</small></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
