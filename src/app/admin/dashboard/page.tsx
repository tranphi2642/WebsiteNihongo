import { DataTable, Kpi, RangeSelect } from "@/components/admin/Parts";
import LineChart from "@/components/charts/LineChart";
import { requirePermission } from "@/lib/auth";
import { getDashboardStats } from "@/lib/stats";
import { parseRange } from "@/lib/stats-calc";

export default async function Overview({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await requirePermission("users.manage", "/admin/dashboard");
  const range = parseRange((await searchParams).range);
  const s = await getDashboardStats(range);
  const change = s.activity.activeUsersChangePct;
  return (
    <>
      <div className="head">
        <div>
          <h1>Tổng quan</h1>
          <p className="lead">Số liệu tổng hợp theo {range} ngày gần nhất.</p>
        </div>
        <RangeSelect current={range} basePath="/admin/dashboard" />
      </div>
      <div className="kpis">
        <Kpi kind="real" label="Người dùng" value={String(s.users.total)} sub={`${s.users.byRole.length} vai trò`} />
        <Kpi kind="real" label="Nội dung đã xuất bản" value={String(s.content.published)} sub="Kana; từ vựng còn ở draft" />
        <Kpi kind="sim" label="Người hoạt động 7 ngày" value={String(s.activity.activeUsers7d)} sub={change === null ? undefined : `${change >= 0 ? "+" : ""}${change}% so với 7 ngày trước`} />
      </div>
      <div className="panel chart-card">
        <h2>Lượt ôn mỗi ngày <span className="badge sim">Mô phỏng</span></h2>
        <p className="cap">{range} ngày gần nhất</p>
        <LineChart labels={s.activity.labels} values={s.activity.reviews} seriesName="Lượt ôn" ariaLabel={`Biểu đồ đường lượt ôn mỗi ngày trong ${range} ngày gần nhất`} />
        <DataTable labels={s.activity.labels} values={s.activity.reviews} header={["Ngày", "Lượt ôn"]} />
      </div>
    </>
  );
}
