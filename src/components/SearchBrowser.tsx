"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { search, type SearchEntry, type SearchKind } from "@/lib/search";
import { readLearned, type Learned } from "@/lib/progress";
import { MASTERED_BOX } from "@/lib/srs";
import { useLevel } from "@/lib/useLevel";
import SpeakButton from "./SpeakButton";

const KINDS: [SearchKind, string][] = [["vocab", "Từ vựng"], ["kanji", "Kanji"], ["grammar", "Mẫu ngữ pháp"], ["example", "Câu ví dụ"]];
const STATUSES = ["Mới", "Đang học", "Đã thuộc"] as const;
type Status = (typeof STATUSES)[number];
const OPEN: Record<SearchKind, [string, string]> = {
  vocab: ["vocab", "Mở thẻ"], kanji: ["kanji", "Mở kanji"], grammar: ["grammar", "Mở mẫu câu"], example: ["", ""],
};

function statusOf(e: SearchEntry, learned: Learned): Status | null {
  if (e.kind === "vocab") {
    const box = learned.boxes[e.id];
    return box === undefined ? "Mới" : box >= MASTERED_BOX ? "Đã thuộc" : "Đang học";
  }
  if (e.kind === "kanji") return learned.kanji.includes(e.id) ? "Đã thuộc" : "Mới";
  if (e.kind === "grammar") return learned.grammar.includes(e.id) ? "Đã thuộc" : "Mới";
  return null;
}

export default function SearchBrowser({ entries, initialQuery }: { entries: SearchEntry[]; initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [kinds, setKinds] = useState<SearchKind[]>(KINDS.map(([k]) => k));
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [learned, setLearned] = useState<Learned | null>(null);
  const base = `/${useLevel().id}`;

  useEffect(() => setLearned(readLearned()), []);

  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  const results = search(entries, query).filter((e) => {
    if (!kinds.includes(e.kind)) return false;
    if (!statuses.length || !learned) return true;
    const s = statusOf(e, learned);
    return s !== null && statuses.includes(s);
  });

  return (
    <div className="search-layout">
      <aside className="panel deck-options">
        <h2>Loại nội dung</h2>
        {KINDS.map(([kind, label]) => (
          <label key={kind}><input type="checkbox" checked={kinds.includes(kind)} onChange={() => setKinds(toggle(kinds, kind))} /> {label}</label>
        ))}
        <h2>Trạng thái của bạn</h2>
        {STATUSES.map((s) => (
          <label key={s}><input type="checkbox" checked={statuses.includes(s)} onChange={() => setStatuses(toggle(statuses, s))} /> {s}</label>
        ))}
      </aside>
      <div>
        <input className="search" type="search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Tìm kiếm" placeholder="Gõ kana, kanji, romaji hoặc tiếng Việt" />
        <p className="progress" role="status">
          {!query.trim() ? "Gõ từ khóa để tìm." : results.length ? `Tìm thấy ${results.length} kết quả cho "${query.trim()}".` : `Không có kết quả cho "${query.trim()}". Thử gõ bằng kana hoặc romaji, hoặc bỏ bớt bộ lọc.`}
        </p>
        <ul className="results">
          {results.map((e, i) => (
            <li key={`${e.kind}-${e.id}-${i}`} className="panel">
              <div>
                <b lang="ja">{e.title}</b> <small lang="ja">{e.sub}</small>
                <div>{e.meaning}</div>
              </div>
              <span className="badge">{KINDS.find(([k]) => k === e.kind)![1]}</span>
              {e.kind === "example" ? (
                <SpeakButton text={e.title} quiet />
              ) : (
                <Link className="btn" href={`${base}/${OPEN[e.kind][0]}?item=${encodeURIComponent(e.id)}`}>{OPEN[e.kind][1]}</Link>
              )}
            </li>
          ))}
        </ul>
        <small>Nội dung là bản nháp, chưa được người biết tiếng Nhật duyệt.</small>
      </div>
    </div>
  );
}
