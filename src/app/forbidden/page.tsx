import Link from "next/link";
import StateCard from "@/components/StateCard";
import { HOME_PATH } from "@/lib/session";

export default function Forbidden() {
  return (
    <StateCard icon="!" title="Không đủ quyền truy cập">
      <p>Tài khoản của bạn chưa có quyền xem trang này.</p>
      <Link href={HOME_PATH} className="btn primary">Về trang chủ</Link>
    </StateCard>
  );
}
