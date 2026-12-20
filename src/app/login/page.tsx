import { sampleLoginEnabled } from "@/lib/auth";
import { ROLE_LABEL } from "@/lib/permissions";
import { safeNextPath } from "@/lib/session";
import { listUsers } from "@/lib/users";
import { signIn } from "./actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  const users = await listUsers();
  const enabled = sampleLoginEnabled();
  return (
    <>
      <h1>Đăng nhập</h1>
      {enabled ? (
        <>
          <p className="lead">
            Chế độ thử: chọn một tài khoản mẫu để xem từng vai trò được làm gì. Đăng nhập Google sẽ được nối khi có Supabase.
          </p>
          {error && <p role="alert" className="alert">Tài khoản không hợp lệ.</p>}
          <div className="home-links">
            {users.map((u) => (
              <form key={u.id} action={signIn} className="user-card">
                <input type="hidden" name="userId" value={u.id} />
                <input type="hidden" name="next" value={safeNextPath(next)} />
                <strong>{u.displayName}</strong>
                <small>{u.email}</small>
                <span className="badge">{ROLE_LABEL[u.role]}</span>
                <button type="submit">Đăng nhập thử</button>
              </form>
            ))}
          </div>
        </>
      ) : (
        <p className="lead">Đăng nhập chưa khả dụng trên môi trường này.</p>
      )}
    </>
  );
}
