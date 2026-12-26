"use client";

import { useState } from "react";
import { KIND_LABEL, makeData, type MindData, type NodeKind } from "@/lib/mindmap";

export type Choices = Record<"vocab" | "kanji" | "grammar", MindData[]>;
const ADDABLE: NodeKind[] = ["vocab", "kanji", "grammar", "note"];

export default function AddPanel({ choices, onAdd }: { choices: Choices; onAdd: (data: MindData) => void }) {
  const [open, setOpen] = useState<keyof Choices | null>(null);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = open ? choices[open].filter((d) => `${d.label} ${d.sub} ${d.meaning}`.toLowerCase().includes(q)) : [];

  return (
    <div className="lesson-list">
      <b>Thêm nút</b>
      {ADDABLE.map((kind) => (
        <button
          key={kind} type="button" aria-expanded={kind === "note" ? undefined : open === kind}
          onClick={() => {
            if (kind === "note") { setOpen(null); onAdd(makeData("note", "Ghi chú mới")); return; }
            setOpen(open === kind ? null : (kind as keyof Choices));
            setQuery("");
          }}
        >{KIND_LABEL[kind]}</button>
      ))}
      {open && (
        <div className="mind-picker">
          <input className="search" type="search" value={query} autoFocus aria-label={`Tìm ${KIND_LABEL[open]}`} placeholder="Tìm…" onChange={(e) => setQuery(e.target.value)} />
          <div className="lesson-list mind-results">
            {shown.map((d) => (
              <button key={d.label} type="button" onClick={() => onAdd(d)}>
                <b lang="ja">{d.label}</b> <small>{d.meaning}</small>
              </button>
            ))}
            {shown.length === 0 && <small>Không có mục khớp.</small>}
          </div>
        </div>
      )}
    </div>
  );
}
