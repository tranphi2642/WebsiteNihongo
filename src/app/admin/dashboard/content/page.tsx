import { Bars, Badge } from "@/components/admin/Parts";
import { requirePermission } from "@/lib/auth";
import { getDashboardStats } from "@/lib/stats";

const STATUS_TONE = { published: "ok", reviewed: "gray", draft: "accent" } as const;

export default async function ContentStats() {
  await requirePermission("users.manage", "/admin/dashboard/content");
  const s = await getDashboardStats(30);
  return (
    <>
      <h1>Nội dung</h1>
      <p className="lead">Số bản ghi theo trạng thái duyệt. Người học chỉ thấy bản published.</p>
      <div className="panel">
        <h2>Theo trạng thái <Badge kind="real" /></h2>
        <Bars rows={s.content.items.map((i) => ({ label: `${i.label}, ${i.status}`, value: i.count, tone: STATUS_TONE[i.status] }))} />
      </div>
    </>
  );
}
