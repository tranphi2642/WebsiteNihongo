import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getMindmapTemplates } from "@/lib/content";
import MindmapList from "@/components/mindmap/MindmapList";

export default async function MindmapListPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  return <MindmapList key={level.id} templates={await getMindmapTemplates(level.name)} />;
}
