import { DataTable, Kpi, RangeSelect } from "@/components/admin/Parts";
import LineChart from "@/components/charts/LineChart";
import { requirePermission } from "@/lib/auth";
import { getDashboardStats } from "@/lib/stats";
import { parseRange, percent } from "@/lib/stats-calc";

export default async function ActivityStats({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  await requirePermission("users.manage", "/admin/dashboard/activity");
  const range = parseRange((await searchParams).range);
  const s = await getDashboardStats(range);
  const a = s.activity;
  return (
    <>
      <div className="head">
        <div>
          <h1>Hoạt động học</h1>
          <p className="lead">Toàn bộ số liệu trang này là mô phỏng cho tới khi nối CSDL.</p>
        </div>
        <RangeSelect current={range} basePath="/admin/dashboard/activity" />
      </div>
      <div className="kpis">
        <Kpi kind="sim" label="Lượt ôn hôm nay" value={a.reviewsToday.toLocaleString("vi-VN")} />
        <Kpi kind="sim" label='Tỷ lệ chọn "Quên"' value={percent(a.forgetRateToday)} />
      </div>
      <div className="panel chart-card">
        <h2>Lượt ôn mỗi ngày <span className="badge sim">Mô phỏng</span></h2>
        <p className="cap">{range} ngày gần nhất</p>
        <LineChart labels={a.labels} values={a.reviews} seriesName="Lượt ôn" ariaLabel={`Biểu đồ đường lượt ôn mỗi ngày trong ${range} ngày gần nhất`} />
        <DataTable labels={a.labels} values={a.reviews} header={["Ngày", "Lượt ôn"]} />
      </div>
      <div className="panel">
        <h2>Từ hay bị chọn "Quên" nhất <span className="badge sim">Mô phỏng</span></h2>
        <p className="cap">Giúp biên tập viên biết từ nào cần ví dụ hoặc giải thích rõ hơn.</p>
        <div className="table-wrap">
          <table>
            <thead><tr><th scope="col">Từ</th><th scope="col">Cách đọc</th><th scope="col">Nghĩa</th><th scope="col" className="num">Tỷ lệ Quên</th><th scope="col" className="num">Lượt ôn</th></tr></thead>
            <tbody>
              {a.topForgotten.map((t) => (
                <tr key={t.id}>
                  <td lang="ja" className="jp">{t.lemma}</td><td lang="ja">{t.reading}</td><td>{t.meaningVi}</td>
                  <td className="num">{percent(t.forgetRate)}</td><td className="num">{t.reviews}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
