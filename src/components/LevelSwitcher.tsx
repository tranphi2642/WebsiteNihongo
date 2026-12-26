"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LEVELS, levelFromPath, switchLevelPath } from "@/lib/levels";
import { useLevel } from "@/lib/useLevel";

const PANEL_ID = "level-panel";

// Popover API: trình duyệt lo phần đóng bằng Esc, bấm ra ngoài và trả focus, không cần tự viết.
export default function LevelSwitcher({ summaries }: { summaries: Record<string, string> }) {
  const pathname = usePathname();
  const current = useLevel();
  // Layout không bị dựng lại khi chuyển trang nên phải tự đóng bảng.
  const close = () => document.getElementById(PANEL_ID)?.hidePopover();

  return (
    <>
      <button type="button" className="level-btn" popoverTarget={PANEL_ID} aria-label={`Chọn cấp độ, đang là ${current.name}`}>
        {current.name} ▾
      </button>
      <div id={PANEL_ID} popover="auto" className="panel level-panel" role="dialog" aria-label="Chọn nội dung học">
        <h2>Chọn nội dung học</h2>
        <p className="cap">Từ vựng, Kanji, Ngữ pháp, Nghe và Luyện thi đổi theo cấp độ. Kana dùng chung cho mọi cấp.</p>
        <div className="level-grid">
          {LEVELS.map((l) => {
            const selected = l.id === current.id;
            const body = (
              <>
                <span className="level-head">
                  <b>{l.name}</b>
                  <span className="badge">{!l.open ? "Đang soạn" : selected ? "Đang học" : "Chọn"}</span>
                </span>
                <strong>{l.kind}</strong>
                <small>{l.desc}</small>
                <span className="level-sum">{summaries[l.id] ?? "Chưa có nội dung"}</span>
              </>
            );
            if (!l.open) return <button key={l.id} type="button" className="level-card" disabled>{body}</button>;
            // Trang không thuộc cấp nào (vd /kana) thì giữ nguyên đường dẫn.
            const href = levelFromPath(pathname) ? switchLevelPath(pathname, l) : pathname;
            return (
              <Link key={l.id} href={href} className="level-card" aria-current={selected ? "true" : undefined} onClick={close}>
                {body}
              </Link>
            );
          })}
        </div>
        <p className="foot">Tiến độ của mỗi cấp được tính riêng. Đổi cấp không làm mất tiến độ đã học.</p>
      </div>
    </>
  );
}
