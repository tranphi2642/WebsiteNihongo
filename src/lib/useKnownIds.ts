"use client";

import { useEffect, useState } from "react";
import { readJson, recordActivity } from "./progress.ts";

// Danh sách id "đã nhớ" lưu ở localStorage, dùng chung cho Kanji và Ngữ pháp.
export function useKnownIds(key: string) {
  const [known, setKnown] = useState<string[]>([]);

  // Đọc sau mount để HTML server và client khớp nhau (tránh lỗi hydration).
  useEffect(() => {
    const v = readJson<unknown>(key, []);
    setKnown(Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
  }, [key]);

  const isKnown = (id: string) => known.includes(id);

  function toggleKnown(id: string) {
    const next = isKnown(id) ? known.filter((x) => x !== id) : [...known, id];
    setKnown(next);
    if (!isKnown(id)) recordActivity(); // chỉ tính khi đánh dấu thêm, không tính khi bỏ đánh dấu
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* bị chặn: dùng được, không lưu */ }
  }

  // Chỉ thêm, không bỏ (ví dụ: nghe hết một bài). Đọc từ localStorage để gọi được cả trong callback cũ.
  function markKnown(id: string) {
    const saved = readJson<string[]>(key, []);
    if (saved.includes(id)) return;
    const next = [...saved, id];
    setKnown(next);
    recordActivity();
    try { localStorage.setItem(key, JSON.stringify(next)); } catch { /* bị chặn: dùng được, không lưu */ }
  }

  return { known, isKnown, toggleKnown, markKnown };
}
