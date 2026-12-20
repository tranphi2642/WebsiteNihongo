import type { Vocab } from "@/data/vocab";

// Server component: chỉ hiển thị, không cần JS ở client.
export default function VocabTable({ vocab }: { vocab: Vocab[] }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr><th>Từ</th><th>Cách đọc</th><th>Loại từ</th><th>Nghĩa</th><th>Ví dụ</th></tr>
        </thead>
        <tbody>
          {vocab.map((v) => (
            <tr key={v.id}>
              <td lang="ja" className="jp">{v.lemma}</td>
              <td lang="ja">{v.reading}<br /><small>{v.romaji}</small></td>
              <td>{v.pos}</td>
              <td>{v.meaningVi}</td>
              <td><span lang="ja">{v.exampleJa}</span><br /><small>{v.exampleVi}</small></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
