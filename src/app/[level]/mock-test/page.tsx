import { requireLevel, type LevelParams } from "@/lib/level-route";
import ComingSoon from "@/components/ComingSoon";

export default async function Page({ params }: LevelParams) {
  const { name } = await requireLevel(params);
  return <ComingSoon title={`Luyện thi ${name}`} note={`Cần bộ đề tự soạn theo cấu trúc đề; cấu trúc ${name} chính thức chưa được xác minh nên chưa làm.`} />;
}
