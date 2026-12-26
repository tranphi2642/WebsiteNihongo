import LevelLocked from "@/components/LevelLocked";
import { requireLevel, type LevelParams } from "@/lib/level-route";

// Một chỗ chặn cho mọi trang học: cấp lạ trả 404, cấp chưa mở hiện màn "đang soạn".
export default async function LevelLayout({ children, params }: LevelParams & { children: React.ReactNode }) {
  const level = await requireLevel(params);
  return level.open ? children : <LevelLocked level={level} />;
}
