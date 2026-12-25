import { getListening } from "@/lib/content";
import ListeningBrowser from "@/components/ListeningBrowser";

export default async function ListeningPage() {
  const lessons = await getListening();
  return (
    <>
      <h1 className="sr-only">Luyện nghe N5</h1>
      <ListeningBrowser lessons={lessons} />
    </>
  );
}
