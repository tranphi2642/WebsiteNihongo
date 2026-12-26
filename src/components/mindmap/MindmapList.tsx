"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { KIND_LABEL, duplicateDoc, isMindDoc, mainKind, type MindDoc } from "@/lib/mindmap";
import { KEYS, readJson } from "@/lib/progress";
import { useLevel } from "@/lib/useLevel";

// Ảnh thu nhỏ vẽ từ vị trí nút, không cần lưu thêm ảnh vào localStorage.
function Thumb({ doc }: { doc: MindDoc }) {
  if (!doc.nodes.length) return <div className="map-thumb" />;
  const xs = doc.nodes.map((n) => n.position.x), ys = doc.nodes.map((n) => n.position.y);
  const x = Math.min(...xs), y = Math.min(...ys);
  const at = new Map(doc.nodes.map((n) => [n.id, n.position]));
  return (
    <svg className="map-thumb" viewBox={`${x - 20} ${y - 20} ${Math.max(600, Math.max(...xs) - x + 180)} ${Math.max(220, Math.max(...ys) - y + 80)}`} aria-hidden="true">
      {doc.edges.map((e) => {
        const a = at.get(e.source), b = at.get(e.target);
        return a && b && <line key={e.id} x1={a.x + 70} y1={a.y + 20} x2={b.x + 70} y2={b.y + 20} />;
      })}
      {doc.nodes.map((n) => <rect key={n.id} x={n.position.x} y={n.position.y} width="140" height="40" rx="10" />)}
    </svg>
  );
}

export default function MindmapList({ templates }: { templates: MindDoc[] }) {
  const [maps, setMaps] = useState<MindDoc[] | null>(null);
  const [message, setMessage] = useState("");
  const base = `/${useLevel().id}/mindmap`;

  useEffect(() => {
    const list = readJson<unknown>(KEYS.mindmaps, []);
    setMaps(Array.isArray(list) ? list.filter(isMindDoc) : []);
  }, []);

  function save(next: MindDoc[]) {
    try { localStorage.setItem(KEYS.mindmaps, JSON.stringify(next)); setMaps(next); setMessage(""); }
    catch { setMessage("Trình duyệt không cho lưu."); }
  }

  if (!maps) return <p className="progress">Đang tải sơ đồ…</p>;

  return (
    <>
      <div className="head">
        <div>
          <h1>Mindmap của bạn</h1>
          <p className="lead">Mở, đổi tên, nhân bản hoặc xóa sơ đồ.</p>
        </div>
        <Link className="btn primary" href={`${base}?new=1`}>Sơ đồ trống</Link>
      </div>
      <p role="status" className="alert">{message}</p>
      {maps.length === 0 && <p>Bạn chưa có sơ đồ nào. Bắt đầu từ một mẫu bên dưới hoặc sơ đồ trống.</p>}
      <div className="skill-grid">
        {maps.map((m) => (
          <div key={m.id} className="panel map-card">
            <Thumb doc={m} />
            <b>{m.title}</b>
            <small>{KIND_LABEL[mainKind(m)]} · {m.nodes.length} nút</small>
            <div className="chips">
              <Link className="chip" href={`${base}?map=${encodeURIComponent(m.id)}`}>Mở</Link>
              <button type="button" className="chip" onClick={() => {
                const title = window.prompt("Tên sơ đồ", m.title)?.trim();
                if (title) save(maps.map((x) => (x.id === m.id ? { ...x, title } : x)));
              }}>Đổi tên</button>
              <button type="button" className="chip" onClick={() => save([duplicateDoc(m), ...maps])}>Nhân bản</button>
              <button type="button" className="chip" onClick={() => {
                if (window.confirm(`Xóa sơ đồ "${m.title}"? Không hoàn tác được.`)) save(maps.filter((x) => x.id !== m.id));
              }}>Xóa</button>
            </div>
          </div>
        ))}
      </div>
      {templates.length > 0 && (
        <>
          <h2 className="section-title">Bắt đầu từ mẫu</h2>
          <div className="skill-grid">
            {templates.map((t) => (
              <div key={t.title} className="panel map-card">
                <Thumb doc={t} />
                <b>{t.title}</b>
                <small>{KIND_LABEL[mainKind(t)]}</small>
                <div className="chips"><Link className="chip" href={`${base}?template=${encodeURIComponent(t.title)}`}>Dùng mẫu</Link></div>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
