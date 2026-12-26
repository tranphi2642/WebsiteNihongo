import Link from "next/link";
import type { RefObject } from "react";
import { useLevel } from "@/lib/useLevel";
import { KIND_LABEL, type MindData, type NodeColor, type NodeKind } from "@/lib/mindmap";

const COLORS: [NodeColor, string][] = [["white", "Trắng"], ["gray", "Xám"], ["pink", "Hồng"], ["red", "Đỏ"]];
const FIELDS: [keyof MindData, string][] = [["label", "Nội dung"], ["sub", "Cách đọc"], ["meaning", "Nghĩa"], ["note", "Ghi chú"]];
const PAGES: Partial<Record<NodeKind, [string, string]>> = {
  vocab: ["vocab", "Mở trang Từ vựng"], kanji: ["kanji", "Mở trang Kanji"], grammar: ["grammar", "Mở trang Ngữ pháp"],
};

type Props = {
  data: MindData;
  labelRef: RefObject<HTMLInputElement | null>;
  onEdit: (field: keyof MindData, value: string) => void;
  onEditEnd: () => void;
  onDelete: () => void;
};

export default function NodePanel({ data, labelRef, onEdit, onEditEnd, onDelete }: Props) {
  const page = PAGES[data.kind];
  const level = useLevel();
  return (
    <>
      <small>Loại: {KIND_LABEL[data.kind]}</small>
      {FIELDS.map(([field, label]) => (
        <label key={field} className="mind-field">
          {label}
          <input ref={field === "label" ? labelRef : undefined} value={data[field] ?? ""} onChange={(e) => onEdit(field, e.target.value)} onBlur={onEditEnd} />
        </label>
      ))}
      <small>Màu nút</small>
      <div className="mind-colors">
        {COLORS.map(([color, label]) => (
          <button key={color} type="button" className={`color-${color}`} title={label} aria-label={`Màu ${label}`} aria-pressed={data.color === color}
            onClick={() => { onEdit("color", color); onEditEnd(); }} />
        ))}
      </div>
      {page && <Link className="btn" href={`/${level.id}/${page[0]}?item=${encodeURIComponent(data.label)}`}>{page[1]}</Link>}
      <button type="button" className="btn" onClick={onDelete}>Xóa nút</button>
    </>
  );
}
