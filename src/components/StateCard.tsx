// Khung chung cho các trạng thái: không tìm thấy, lỗi, không đủ quyền, cấp chưa mở.
export default function StateCard({ icon, title, children }: { icon: string; title: string; children: React.ReactNode }) {
  return (
    <div className="panel state-card">
      <div className="skill-icon" aria-hidden="true">{icon}</div>
      <h1>{title}</h1>
      {children}
    </div>
  );
}
