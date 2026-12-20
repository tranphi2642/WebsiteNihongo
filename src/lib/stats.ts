import { SIMULATED_ACTIVITY } from "@/data/datasample.js";
import { KANA } from "@/data/kana";
import { VOCAB } from "@/data/vocab";
import { ROLE_LABEL, isRole } from "@/lib/permissions";
import { countByRole, dayLabels, lastValues, pctChange, type RangeDays } from "@/lib/stats-calc";
import { listUsers } from "@/lib/users";

// Cổng duy nhất lấy số liệu cho dashboard. Hiện đọc datasample.js; khi nối DB chỉ đổi thân hàm này
// (gọi các hàm trong 0003_admin_stats.sql). Chỉ trả số TỔNG HỢP, không trả dữ liệu từng người học.
// Gọi hàm này chỉ SAU requirePermission("users.manage").

export type DashboardStats = {
  users: { total: number; byRole: { role: string; label: string; count: number }[] };
  content: { items: { label: string; status: "published" | "draft" | "reviewed"; count: number }[]; published: number };
  activity: {
    simulated: true;
    labels: string[];
    reviews: number[];
    reviewsToday: number;
    activeUsers7d: number;
    activeUsersChangePct: number | null;
    forgetRateToday: number;
    topForgotten: { id: string; lemma: string; reading: string; meaningVi: string; forgetRate: number; reviews: number }[];
  };
};

export async function getDashboardStats(range: RangeDays, now = new Date()): Promise<DashboardStats> {
  const users = await listUsers();
  const byRole = countByRole(users).map((r) => ({
    ...r,
    label: isRole(r.role) ? ROLE_LABEL[r.role] : r.role,
  }));

  // Kana là dữ liệu chung, đánh dấu published. Từ vựng mẫu do AI hỗ trợ soạn, chưa duyệt nên là draft.
  const content = {
    items: [
      { label: "Kana", status: "published" as const, count: KANA.length },
      { label: "Từ vựng", status: "draft" as const, count: VOCAB.length },
      { label: "Từ vựng", status: "reviewed" as const, count: 0 },
    ],
    published: KANA.length,
  };

  const reviews = lastValues(SIMULATED_ACTIVITY.dailyReviews, range);
  const byId = new Map(VOCAB.map((v) => [v.id, v]));
  const topForgotten = SIMULATED_ACTIVITY.topForgotten.flatMap((t) => {
    const v = byId.get(t.vocabId);
    return v ? [{ id: v.id, lemma: v.lemma, reading: v.reading, meaningVi: v.meaningVi, forgetRate: t.forgetRate, reviews: t.reviews }] : [];
  });

  return {
    users: { total: users.length, byRole },
    content,
    activity: {
      simulated: true,
      labels: dayLabels(reviews.length, now),
      reviews,
      reviewsToday: reviews[reviews.length - 1] ?? 0,
      activeUsers7d: SIMULATED_ACTIVITY.activeUsers7d,
      activeUsersChangePct: pctChange(SIMULATED_ACTIVITY.activeUsers7d, SIMULATED_ACTIVITY.activeUsersPrev7d),
      forgetRateToday: SIMULATED_ACTIVITY.forgetRateToday,
      topForgotten,
    },
  };
}
