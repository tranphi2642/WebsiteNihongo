import { requireLevel, type LevelParams } from "@/lib/level-route";
import { getListening } from "@/lib/content";
import ListeningBrowser from "@/components/ListeningBrowser";

export default async function ListeningPage({ params }: LevelParams) {
  const level = await requireLevel(params);
  const lessons = await getListening(level.name);
  return (
    <>
      <h1 className="sr-only">Luyện nghe {level.name}</h1>
      <ListeningBrowser key={level.id} lessons={lessons} />
    </>
  );
}
