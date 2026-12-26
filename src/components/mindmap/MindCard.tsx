import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import type { MindData } from "@/lib/mindmap";

export default function MindCard({ data, selected }: NodeProps<Node<MindData>>) {
  return (
    <div className={`mind-card kind-${data.kind} color-${data.color}${selected ? " selected" : ""}`}>
      <Handle type="target" position={Position.Left} />
      <b lang="ja">{data.label || "(trống)"}</b>
      {data.sub && <span>{data.sub}</span>}
      <Handle type="source" position={Position.Right} />
    </div>
  );
}
