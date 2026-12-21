import { getGrammar } from "@/lib/content";
import SpeakButton from "@/components/SpeakButton";

export default async function GrammarPage() {
  const grammar = await getGrammar();
  return (
    <>
      <h1>Ngữ pháp N5</h1>
      <p className="lead">{grammar.length} mẫu câu cơ bản, mỗi mẫu có một câu ví dụ để nghe.</p>
      <p><small>Nội dung mẫu ở trạng thái bản nháp, chưa được người biết tiếng Nhật duyệt.</small></p>
      <div className="grammar-list">
        {grammar.map((g) => (
          <article key={g.id} className="panel">
            <h2 lang="ja" className="grammar-pattern">{g.pattern}</h2>
            <p><b>{g.meaningVi}</b></p>
            <p>{g.explanationVi}</p>
            <p lang="ja" className="grammar-ex">{g.exampleJa}<br /><small>{g.exampleKana}</small></p>
            <p><small>{g.exampleVi}</small></p>
            <SpeakButton text={g.exampleKana} label="Nghe ví dụ" />
          </article>
        ))}
      </div>
    </>
  );
}
