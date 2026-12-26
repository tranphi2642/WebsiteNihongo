"use client";

import StateCard from "@/components/StateCard";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <StateCard icon="!" title="Không tải được nội dung">
      <p>Kiểm tra kết nối mạng rồi thử lại. Tiến độ của bạn không bị mất.</p>
      <button type="button" className="btn primary" onClick={reset}>Thử lại</button>
    </StateCard>
  );
}
