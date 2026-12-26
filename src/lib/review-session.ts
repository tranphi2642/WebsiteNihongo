// Thống kê một phiên ôn thẻ (từ lúc mở trang tới khi hết hàng đợi). Thuần hàm để test.
import type { Rating } from "./srs.ts";

export type ReviewSession = {
  startedAt: number;
  ratings: Record<Rating, number>;
  learned: string[]; // từ mới được chấm lần đầu trong phiên
  reviewed: string[]; // từ đã học từ trước
  forgotten: string[];
};

export const newSession = (startedAt = Date.now()): ReviewSession => ({
  startedAt, ratings: { 1: 0, 2: 0, 3: 0, 4: 0 }, learned: [], reviewed: [], forgotten: [],
});

const add = (list: string[], id: string) => (list.includes(id) ? list : [...list, id]);

export function addRating(s: ReviewSession, id: string, rating: Rating, isNew: boolean): ReviewSession {
  const known = s.learned.includes(id) || s.reviewed.includes(id);
  return {
    ...s,
    ratings: { ...s.ratings, [rating]: s.ratings[rating] + 1 },
    learned: !known && isNew ? add(s.learned, id) : s.learned,
    reviewed: !known && !isNew ? add(s.reviewed, id) : s.reviewed,
    forgotten: rating === 1 ? add(s.forgotten, id) : s.forgotten,
  };
}

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}
