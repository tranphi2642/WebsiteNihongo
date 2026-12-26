"use client";

import { useEffect, useRef, useState } from "react";
import { ReactFlow, ReactFlowProvider, useReactFlow, type OnEdgesChange, type OnNodesChange } from "@xyflow/react";
import "@xyflow/react/style.css";
import {
  GAP_X, GAP_Y, emptyDoc, isMindDoc, makeEdge, makeNode, pushHistory, toSaved,
  type MindData, type MindDoc, type MindEdge, type MindNode,
} from "@/lib/mindmap";
import { KEYS, readJson } from "@/lib/progress";
import AddPanel, { type Choices } from "./AddPanel";
import Link from "next/link";
import { useLevel } from "@/lib/useLevel";
import NodePanel from "./NodePanel";
import MindCard from "./MindCard";
import { renderPng } from "./exportImage";

const NODE_TYPES = { card: MindCard };
// Yêu cầu từ URL: mở sơ đồ đã lưu, dùng mẫu, sơ đồ trống, hoặc thêm một chữ kanji.
export type OpenRequest = { map?: string; template?: string; new?: string; add?: string };
type Props = { choices: Choices; templates: MindDoc[]; request: OpenRequest };

function write(key: string, value: unknown): boolean {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; }
}

function Editor({ choices, templates, request }: Props) {
  const flow = useReactFlow<MindNode, MindEdge>();
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<MindDoc[]>([]);
  const [doc, setDoc] = useState<MindDoc>(emptyDoc);
  const [dirty, setDirty] = useState(false);
  const [history, setHistory] = useState<MindDoc[]>([]);
  const [message, setMessage] = useState("");
  const [printImage, setPrintImage] = useState("");
  const editing = useRef(""); // ô đang sửa: cả một lượt gõ chỉ tạo một bước hoàn tác
  const canvas = useRef<HTMLDivElement>(null);
  const labelInput = useRef<HTMLInputElement>(null);
  const level = useLevel();
  const loaded = useRef(false);

  // Đọc sau mount. Bản nháp giữ lại thay đổi chưa lưu khi người học chuyển sang trang khác.
  useEffect(() => {
    if (loaded.current) return; // StrictMode chạy effect hai lần; không được hỏi và thêm nút hai lần
    loaded.current = true;
    const list = readJson<unknown>(KEYS.mindmaps, []);
    const maps = Array.isArray(list) ? list.filter(isMindDoc) : [];
    setSaved(maps);
    const draft = readJson<{ doc?: unknown; dirty?: boolean }>(KEYS.mindmapDraft, {});
    let next = isMindDoc(draft.doc) ? draft.doc : emptyDoc();
    let changed = !!draft.dirty;

    const template = templates.find((t) => t.title === request.template);
    const target = maps.find((m) => m.id === request.map)
      ?? (template ? { ...template, id: emptyDoc().id } : request.new ? emptyDoc() : undefined);
    // Đang có thay đổi chưa lưu thì hỏi trước khi thay bằng sơ đồ khác.
    if (target && target.id !== next.id && (!changed || window.confirm("Sơ đồ hiện tại chưa lưu. Bỏ các thay đổi?"))) {
      next = target;
      changed = !!template;
    }
    const added = choices.kanji.find((d) => d.label === request.add);
    if (added) {
      const n = next.nodes.length;
      next = { ...next, nodes: [...next.nodes, makeNode({ ...added }, { x: n * 24, y: n * 24 })] };
      changed = true;
    }
    setDoc(next);
    setDirty(changed);
    setReady(true);
    // Bỏ tham số để tải lại trang không lặp lại thao tác.
    if (Object.keys(request).length) window.history.replaceState(null, "", window.location.pathname);
  }, [choices, templates, request]);
  useEffect(() => { if (ready) write(KEYS.mindmapDraft, { doc: toSaved(doc), dirty }); }, [ready, doc, dirty]);

  const selected = doc.nodes.filter((n) => n.selected);
  const current = selected.length === 1 ? selected[0] : undefined;

  function snapshot() {
    setHistory((h) => pushHistory(h, toSaved(doc)));
  }

  function change(patch: (d: MindDoc) => Partial<MindDoc>) {
    setDoc((d) => ({ ...d, ...patch(d) }));
    setDirty(true);
    setMessage("");
  }

  // Một bước sửa có thể hoàn tác.
  function commit(patch: (d: MindDoc) => Partial<MindDoc>) {
    snapshot();
    editing.current = "";
    change(patch);
  }

  function edit(key: string, patch: (d: MindDoc) => Partial<MindDoc>) {
    if (editing.current !== key) { snapshot(); editing.current = key; }
    change(patch);
  }
  const endEdit = () => { editing.current = ""; };

  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    setHistory(history.slice(0, -1));
    editing.current = "";
    setDoc(last);
    setDirty(true);
  }

  const onNodesChange: OnNodesChange<MindNode> = (changes) => {
    setDoc((d) => ({ ...d, nodes: changes.applyTo(d.nodes) }));
    if (changes.toArray().some((c) => c.type === "position" || c.type === "remove")) setDirty(true);
  };
  const onEdgesChange: OnEdgesChange<MindEdge> = (changes) => {
    setDoc((d) => ({ ...d, edges: changes.applyTo(d.edges) }));
    if (changes.toArray().some((c) => c.type === "remove")) setDirty(true);
  };

  function connect(source: string, target: string) {
    if (source === target || doc.edges.some((e) => e.source === source && e.target === target)) return;
    commit((d) => ({ edges: [...d.edges, makeEdge(source, target)] }));
  }

  // Có nút đang chọn: thêm làm nút con (giữ nguyên nút cha để thêm tiếp). Không có: đặt giữa khung nhìn.
  function add(data: MindData) {
    let position;
    if (current) {
      const children = doc.edges.filter((e) => e.source === current.id).length;
      position = { x: current.position.x + GAP_X, y: current.position.y + children * GAP_Y };
    } else {
      const box = canvas.current!.getBoundingClientRect();
      const center = flow.screenToFlowPosition({ x: box.x + box.width / 2, y: box.y + box.height / 2 });
      position = { x: center.x - 60 + doc.nodes.length * 12, y: center.y - 30 + doc.nodes.length * 12 };
    }
    const node = { ...makeNode({ ...data }, position), selected: !current };
    commit((d) => ({ nodes: [...d.nodes, node], edges: current ? [...d.edges, makeEdge(current.id, node.id)] : d.edges }));
  }

  function save() {
    const next = [toSaved(doc), ...saved.filter((m) => m.id !== doc.id)];
    if (!write(KEYS.mindmaps, next)) { setMessage("Trình duyệt không cho lưu. Hãy xuất PNG để giữ sơ đồ."); return; }
    setSaved(next);
    setDirty(false);
    setMessage("Đã lưu trên trình duyệt này.");
  }

  function open(next: MindDoc, isNew = false) {
    if (dirty && !window.confirm("Sơ đồ hiện tại chưa lưu. Bỏ các thay đổi?")) return;
    setDoc(next);
    setDirty(isNew);
    setHistory([]);
    editing.current = "";
    setMessage("");
  }

  function removeMap() {
    if (!window.confirm(`Xóa sơ đồ "${doc.title}"? Không hoàn tác được.`)) return;
    const next = saved.filter((m) => m.id !== doc.id);
    write(KEYS.mindmaps, next);
    setSaved(next);
    setDoc(emptyDoc());
    setDirty(false);
    setHistory([]);
  }

  async function exportAs(kind: "png" | "pdf") {
    try {
      setDoc((d) => ({ ...d, nodes: d.nodes.map((n) => ({ ...n, selected: false })) }));
      await new Promise((r) => setTimeout(r, 50)); // chờ vẽ lại để ảnh không có viền chọn
      const url = await renderPng(canvas.current!, flow.getNodesBounds(doc.nodes));
      if (kind === "pdf") { setPrintImage(url); return; }
      const a = document.createElement("a");
      a.href = url;
      a.download = `${doc.title.replace(/[\\/:*?"<>|]/g, "-") || "mindmap"}.png`;
      a.click();
    } catch {
      setMessage("Không xuất được ảnh trên trình duyệt này.");
    }
  }

  // Ctrl/Cmd+Z ngoài ô nhập.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.shiftKey || e.key.toLowerCase() !== "z") return;
      if ((e.target as HTMLElement).closest("input, textarea, select")) return;
      e.preventDefault();
      undo();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!ready) return <p className="progress">Đang tải sơ đồ…</p>;
  const isSaved = saved.some((m) => m.id === doc.id);

  return (
    <>
      <div className="study-layout mind-layout">
        <aside className="panel lesson-side">
          <AddPanel choices={choices} onAdd={add} />
          <div className="lesson-list">
            <b>Mẫu có sẵn</b>
            {templates.map((t) => (
              <button key={t.title} type="button" onClick={() => open({ ...t, id: emptyDoc().id }, true)}>{t.title}</button>
            ))}
            <button type="button" disabled title="Sắp có: từ vựng chưa được chia chủ đề">Từ vựng theo chủ đề</button>
          </div>
          <small>Chọn một nút rồi thêm để tạo nút con. Kéo từ chấm bên phải sang nút khác để nối.</small>
        </aside>

        <section className="panel mind-main" aria-label="Sơ đồ">
          <div className="mind-toolbar">
            <input aria-label="Tên sơ đồ" value={doc.title} onChange={(e) => edit("title", () => ({ title: e.target.value }))} onBlur={endEdit} />
            <button type="button" onClick={undo} disabled={history.length === 0}>Hoàn tác</button>
            <button type="button" className="btn primary" onClick={save}>{dirty ? "Lưu *" : "Lưu"}</button>
          </div>
          <div className="mind-toolbar">
            <select aria-label="Sơ đồ đã lưu" value={isSaved ? doc.id : ""} onChange={(e) => { const m = saved.find((x) => x.id === e.target.value); if (m) open(m); }}>
              <option value="" disabled>Sơ đồ đã lưu ({saved.length})</option>
              {saved.map((m) => <option key={m.id} value={m.id}>{m.title}</option>)}
            </select>
            <button type="button" onClick={() => open(emptyDoc())}>Sơ đồ mới</button>
            <Link className="btn" href={`/${level.id}/mindmap/list`}>Danh sách</Link>
            <button type="button" onClick={removeMap} disabled={!isSaved}>Xóa sơ đồ</button>
          </div>
          <div
            className="mind-canvas" ref={canvas}
            onKeyDownCapture={(e) => { if (e.key.startsWith("Arrow") && !e.repeat && selected.length) snapshot(); }}
          >
            <ReactFlow<MindNode, MindEdge>
              key={doc.id}
              nodes={doc.nodes} edges={doc.edges} nodeTypes={NODE_TYPES}
              onNodesChange={onNodesChange} onEdgesChange={onEdgesChange}
              onConnect={(c) => connect(c.source, c.target)}
              onNodeDragStart={snapshot}
              onSelectionDragStart={snapshot}
              onBeforeDelete={async () => { snapshot(); setDirty(true); return true; }}
              onNodeDoubleClick={() => setTimeout(() => labelInput.current?.select(), 0)}
              deleteKeyCode={["Backspace", "Delete"]}
              zoomOnDoubleClick={false}
              fitView fitViewOptions={{ maxZoom: 1, padding: "24px" }}
            />
          </div>
          <small role="status">{message}</small>
        </section>

        <aside className="panel quiz mind-side">
          <h2>Nút đang chọn</h2>
          {current ? (
            <NodePanel
              data={current.data} labelRef={labelInput} onEditEnd={endEdit}
              onEdit={(field, value) => edit(`${current.id}.${field}`, (d) => ({
                nodes: d.nodes.map((n) => (n.id === current.id ? { ...n, data: { ...n.data, [field]: value } } : n)),
              }))}
              onDelete={() => { flow.deleteElements({ nodes: [{ id: current.id }] }); }}
            />
          ) : (
            <small>Bấm vào một nút để xem và sửa. Nhấp đúp để sửa nhanh nội dung.</small>
          )}
          <div className="mind-export">
            <button type="button" onClick={() => exportAs("png")} disabled={!doc.nodes.length}>Xuất PNG</button>
            <button type="button" onClick={() => exportAs("pdf")} disabled={!doc.nodes.length}>Xuất PDF</button>
          </div>
          <small>PDF: chọn "Lưu dưới dạng PDF" trong hộp thoại in.</small>
        </aside>
      </div>
      {printImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="print-image" src={printImage} alt={doc.title} onLoad={() => { window.print(); setPrintImage(""); }} />
      )}
    </>
  );
}

export default function MindmapEditor(props: Props) {
  return (
    <ReactFlowProvider>
      <Editor {...props} />
    </ReactFlowProvider>
  );
}
