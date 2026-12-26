import Link from "next/link";
import StateCard from "@/components/StateCard";
import { HOME_PATH } from "@/lib/session";

export default function NotFound() {
  return (
    <StateCard icon="?" title="Không tìm thấy trang này">
      <p>Trang có thể đã chuyển hoặc đường dẫn gõ sai.</p>
      <Link href={HOME_PATH} className="btn primary">Về trang chủ</Link>
    </StateCard>
  );
}
