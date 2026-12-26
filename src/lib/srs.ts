// Logic ôn tập lặp lại dạng hộp (Leitner đơn giản), thuần hàm để test không cần React.
// Mỗi từ có một "hộp" 0..5. Hộp >= 3 coi là đã thuộc và ra khỏi lượt ôn.
// Sau này thay bằng FSRS (bảng srs_cards đã có stability/difficulty) mà không đổi giao diện gọi.

export type Rating = 1 | 2 | 3 | 4; // 1 Quên, 2 Khó, 3 Tốt, 4 Dễ
export type Boxes = Record<string, number>;

export const MAX_BOX = 5;
export const MASTERED_BOX = 3;

export function nextBox(box: number, rating: Rating): number {
  if (rating === 1) return 0;
  if (rating === 2) return Math.max(1, box);
  if (rating === 3) return Math.min(MAX_BOX, box + 1);
  return Math.min(MAX_BOX, box + 2);
}

// Vị trí chèn lại thẻ vào hàng đợi; null nghĩa là thẻ rời lượt ôn.
// Quên và Khó quay lại sớm; Tốt và Dễ chỉ quay lại khi chưa đạt mức đã thuộc.
export function reinsertPosition(rating: Rating, queueLength: number, newBox: number): number | null {
  if (rating === 1) return Math.min(2, queueLength);
  if (rating === 2) return Math.min(5, queueLength);
  if (newBox >= MASTERED_BOX) return null;
  return Math.min(8, queueLength);
}

// Nhãn dưới nút chấm: nói đúng điều hộp Leitner sẽ làm (đếm theo thẻ, chưa có lịch theo ngày).
export function ratingHint(rating: Rating, queueLength: number, box: number): string {
  const position = reinsertPosition(rating, queueLength - 1, nextBox(box, rating));
  if (position === null) return "xong lượt này";
  return position === 0 ? "gặp lại ngay" : `sau ${position} thẻ`;
}

// Hàng đợi ban đầu: các thẻ chưa thuộc, hộp thấp ôn trước, cùng hộp giữ thứ tự gốc.
export function buildQueue(ids: string[], boxes: Boxes): string[] {
  return ids
    .map((id, index) => ({ id, index, box: boxes[id] ?? 0 }))
    .filter((x) => x.box < MASTERED_BOX)
    .sort((a, b) => a.box - b.box || a.index - b.index)
    .map((x) => x.id);
}

export function review(queue: string[], boxes: Boxes, rating: Rating): { queue: string[]; boxes: Boxes } {
  const [head, ...rest] = queue;
  if (head === undefined) return { queue, boxes };
  const newBox = nextBox(boxes[head] ?? 0, rating);
  const position = reinsertPosition(rating, rest.length, newBox);
  const nextQueue = [...rest];
  if (position !== null) nextQueue.splice(position, 0, head);
  return { queue: nextQueue, boxes: { ...boxes, [head]: newBox } };
}

// Bỏ tiến độ của một nhóm thẻ, giữ nguyên các thẻ khác.
export function withoutIds(boxes: Boxes, ids: string[]): Boxes {
  const drop = new Set(ids);
  return Object.fromEntries(Object.entries(boxes).filter(([id]) => !drop.has(id)));
}
