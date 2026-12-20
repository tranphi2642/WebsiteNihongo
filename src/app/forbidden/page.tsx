import Link from "next/link";

export default function Forbidden() {
  return (
    <>
      <h1>Không đủ quyền truy cập</h1>
      <p className="lead">Tài khoản của bạn chưa có quyền xem trang này.</p>
      <Link href="/" className="btn">Về trang chủ</Link>
    </>
  );
}
