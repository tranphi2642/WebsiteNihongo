// Phần thuần hàm của trang Mindmap (không phụ thuộc React Flow) để kiểm thử được.
export type NodeKind = "root" | "vocab" | "kanji" | "grammar" | "note";
export type NodeColor = "white" | "gray" | "pink" | "red";
export type MindData = { kind: NodeKind; label: string; sub: string; meaning: string; note: string; color: NodeColor };
export type MindNode = { id: string; type: "card"; position: { x: number; y: number }; data: MindData; selected?: boolean };
export type MindEdge = { id: string; source: string; target: string; type: "smoothstep" };
export type MindDoc = { id: string; title: string; nodes: MindNode[]; edges: MindEdge[] };
export type TreeNode = { kind: NodeKind; label: string; sub?: string; meaning?: string; children?: TreeNode[] };

export const KIND_LABEL: Record<NodeKind, string> = { root: "Nút gốc", vocab: "Từ vựng", kanji: "Kanji", grammar: "Mẫu ngữ pháp", note: "Ghi chú" };
const DEFAULT_COLOR: Record<NodeKind, NodeColor> = { root: "pink", vocab: "white", kanji: "gray", grammar: "white", note: "white" };
export const HISTORY_LIMIT = 50;
// Khoảng cách cột phải lớn hơn bề rộng tối đa của thẻ (180px) cộng 40px, nếu không đường nối sẽ vòng ngược.
export const GAP_X = 240;
export const GAP_Y = 76;

export const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

export function makeData(kind: NodeKind, label: string, sub = "", meaning = ""): MindData {
  return { kind, label, sub, meaning, note: "", color: DEFAULT_COLOR[kind] };
}

export function makeNode(data: MindData, position: MindNode["position"], id = newId()): MindNode {
  return { id, type: "card", position, data };
}

export function makeEdge(source: string, target: string): MindEdge {
  return { id: `${source}-${target}`, source, target, type: "smoothstep" };
}

export const emptyDoc = (): MindDoc => ({ id: newId(), title: "Sơ đồ mới", nodes: [], edges: [] });

// Xếp cây từ trái sang phải: mỗi lá chiếm một hàng, nút cha nằm giữa các con.
export function layoutTree(title: string, root: TreeNode): MindDoc {
  const doc: MindDoc = { ...emptyDoc(), title };
  let row = 0;
  function place(t: TreeNode, depth: number): { id: string; y: number } {
    const id = `${doc.id}-${doc.nodes.length}`;
    const node = makeNode(makeData(t.kind, t.label, t.sub, t.meaning), { x: depth * GAP_X, y: 0 }, id);
    doc.nodes.push(node);
    const kids = (t.children ?? []).map((c) => place(c, depth + 1));
    node.position.y = kids.length ? (kids[0].y + kids[kids.length - 1].y) / 2 : row++ * GAP_Y;
    for (const k of kids) doc.edges.push(makeEdge(id, k.id));
    return { id, y: node.position.y };
  }
  place(root, 0);
  return doc;
}

export function pushHistory<T>(history: T[], entry: T): T[] {
  return [...history, entry].slice(-HISTORY_LIMIT);
}

// Dữ liệu trong localStorage có thể hỏng hoặc do bản cũ ghi, nên kiểm tra trước khi dùng.
export function isMindDoc(v: unknown): v is MindDoc {
  const d = v as MindDoc;
  return !!d && typeof d.id === "string" && typeof d.title === "string" && Array.isArray(d.edges) && Array.isArray(d.nodes)
    && d.nodes.every((n) => typeof n?.id === "string" && typeof n.position?.x === "number" && typeof n.position?.y === "number" && typeof n.data?.label === "string");
}

// Chỉ lưu phần cần thiết, bỏ trạng thái chọn và kích thước do thư viện đo.
export function toSaved({ id, title, nodes, edges }: MindDoc): MindDoc {
  return {
    id, title,
    nodes: nodes.map((n) => makeNode(n.data, n.position, n.id)),
    edges: edges.map((e) => makeEdge(e.source, e.target)),
  };
}

// Loại hiển thị của sơ đồ: loại nút xuất hiện nhiều nhất (không tính nút gốc và ghi chú).
export function mainKind(doc: MindDoc): NodeKind {
  const count = new Map<NodeKind, number>();
  for (const n of doc.nodes) if (n.data.kind !== "root" && n.data.kind !== "note") count.set(n.data.kind, (count.get(n.data.kind) ?? 0) + 1);
  return [...count].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "note";
}

export function duplicateDoc(doc: MindDoc): MindDoc {
  return { ...toSaved(doc), id: newId(), title: `${doc.title} (bản sao)` };
}
