import { LEVELS } from "@/lib/levels";
import { requirePermission } from "@/lib/auth";
import { can } from "@/lib/permissions";
import { getVocab } from "@/lib/content";

export default async function EditorPage() {
  const user = await requirePermission("content.write", "/editor");
  // Người biên tập cần thấy từ của mọi cấp, không theo cấp đang học.
  const vocab = (await Promise.all(LEVELS.map((l) => getVocab(l.name)))).flat();
  return (
    <>
      <h1>Biên tập và duyệt nội dung</h1>
      <p className="lead">
        {vocab.length} từ vựng mẫu đang ở trạng thái draft, chờ người rà soát tiếng Nhật duyệt.
        {can(user.role, "content.publish") ? " Bạn có quyền xuất bản." : " Xuất bản do quản trị viên thực hiện."}
      </p>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Từ</th><th>Nghĩa</th><th>Trạng thái</th></tr></thead>
          <tbody>
            {vocab.map((v) => (
              <tr key={v.id}>
                <td lang="ja" className="jp">{v.lemma}</td>
                <td>{v.meaningVi}</td>
                <td><span className="badge">draft</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
