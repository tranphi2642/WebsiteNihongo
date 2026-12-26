// Nơi duy nhất khai báo cấp độ. Mở cấp mới: thêm dữ liệu rồi đổi `open` thành true.
// File không import gì để test chạy thẳng bằng node.
export const LEVELS = [
  { id: "n5", name: "N5", open: true, kind: "Cơ bản", desc: "Tiếng Nhật cơ bản, học trên lớp" },
  { id: "n4", name: "N4", open: false, kind: "Cơ bản", desc: "Tiếng Nhật cơ bản, học trên lớp" },
  { id: "n3", name: "N3", open: false, kind: "Trung cấp", desc: "Cầu nối giữa N4–N5 và N1–N2" },
  { id: "n2", name: "N2", open: false, kind: "Nâng cao", desc: "Dùng trong nhiều tình huống đời thường" },
  { id: "n1", name: "N1", open: false, kind: "Nâng cao", desc: "Dùng trong nhiều tình huống đời thường" },
] as const;

export type Level = (typeof LEVELS)[number];
export type LevelName = Level["name"];

export const DEFAULT_LEVEL: Level = LEVELS[0];

export function findLevel(id: string): Level | undefined {
  return LEVELS.find((l) => l.id === id);
}

export function levelFromPath(pathname: string): Level | undefined {
  return findLevel(pathname.split("/")[1] ?? "");
}

// Đổi cấp nhưng ở lại đúng mục đang học; trang không thuộc cấp nào (vd /kana) giữ nguyên.
export function switchLevelPath(pathname: string, level: Level): string {
  const current = levelFromPath(pathname);
  return current ? `/${level.id}${pathname.slice(current.id.length + 1)}` : pathname;
}
