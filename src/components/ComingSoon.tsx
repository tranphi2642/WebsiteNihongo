// Trang giữ chỗ cho mục đã có trong wireframe nhưng chưa làm. Nói rõ là chưa có, không giả vờ có tính năng.
export default function ComingSoon({ title, note }: { title: string; note: string }) {
  return (
    <div className="panel" style={{ maxWidth: 560 }}>
      <h1>{title}</h1>
      <p className="lead">Tính năng này chưa có trong bản hiện tại.</p>
      <p>{note}</p>
    </div>
  );
}
