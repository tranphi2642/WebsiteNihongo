import Link from "next/link";
import { RANGES, barWidths, type RangeDays } from "@/lib/stats-calc";

// Các mảnh giao diện dùng chung cho dashboard. Đều là server component: chỉ hiển thị, không cần JS ở client.

export function Badge({ kind }: { kind: "real" | "sim" | "later" }) {
  const text = kind === "real" ? "Thật" : kind === "sim" ? "Mô phỏng" : "Sau";
  return <span className={`badge ${kind}`}>{text}</span>;
}

export function Kpi({ label, value, sub, kind }: { label: string; value: string; sub?: string; kind: "real" | "sim" }) {
  return (
    <div className="panel kpi">
      <div className="label">{label} <Badge kind={kind} /></div>
      <p className="value">{value}</p>
      {sub && <span className="sub">{sub}</span>}
    </div>
  );
}

// Chọn khoảng thời gian qua tham số URL (?range=): chạy được không cần JS và chia sẻ được đường dẫn.
export function RangeSelect({ current, basePath }: { current: RangeDays; basePath: string }) {
  return (
    <div className="range" role="group" aria-label="Khoảng thời gian">
      {RANGES.map((r) => (
        <Link key={r} href={`${basePath}?range=${r}`} className="btn" aria-current={r === current ? "true" : undefined}>
          {r} ngày
        </Link>
      ))}
    </div>
  );
}

export function Bars({ rows, tone = "gray" }: { rows: { label: string; value: number; tone?: "gray" | "ok" | "accent" }[]; tone?: "gray" | "ok" | "accent" }) {
  const widths = barWidths(rows.map((r) => r.value));
  return (
    <ul className="bars">
      {rows.map((r, i) => (
        <li key={r.label} className="bar">
          <span>{r.label}</span>
          <span className="track"><span className={`fill ${r.tone ?? tone}`} style={{ width: `${widths[i]}%` }} /></span>
          <span className="num">{r.value}</span>
        </li>
      ))}
    </ul>
  );
}

// Bảng số thay thế cho biểu đồ canvas, để người dùng trình đọc màn hình và người muốn xem số chính xác.
export function DataTable({ labels, values, header }: { labels: string[]; values: number[]; header: [string, string] }) {
  return (
    <details className="datatable">
      <summary>Xem dưới dạng bảng số</summary>
      <div className="table-wrap">
        <table>
          <thead><tr><th scope="col">{header[0]}</th><th scope="col" className="num">{header[1]}</th></tr></thead>
          <tbody>
            {labels.map((l, i) => (
              <tr key={`${l}-${i}`}><td>{l}</td><td className="num">{values[i]}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
