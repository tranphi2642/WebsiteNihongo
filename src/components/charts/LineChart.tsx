"use client";

import { useEffect, useState } from "react";
import { CategoryScale, Chart as ChartJS, LinearScale, LineElement, PointElement, Tooltip } from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

type Colors = { accent: string; muted: string; line: string };
const FALLBACK: Colors = { accent: "#b3261e", muted: "#5b6475", line: "#dcd9d0" };

// Canvas không đọc được biến CSS, nên lấy màu thật từ :root rồi đọc lại khi đổi giao diện sáng/tối.
function readColors(): Colors {
  const s = getComputedStyle(document.documentElement);
  const get = (name: string, fb: string) => s.getPropertyValue(name).trim() || fb;
  return { accent: get("--accent", FALLBACK.accent), muted: get("--muted", FALLBACK.muted), line: get("--line", FALLBACK.line) };
}

export default function LineChart({ labels, values, ariaLabel, seriesName }: {
  labels: string[]; values: number[]; ariaLabel: string; seriesName: string;
}) {
  const [colors, setColors] = useState<Colors>(FALLBACK);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    setColors(readColors());
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(motion.matches);
    const onDark = () => setColors(readColors());
    const onMotion = () => setReduceMotion(motion.matches);
    dark.addEventListener("change", onDark);
    motion.addEventListener("change", onMotion);
    return () => {
      dark.removeEventListener("change", onDark);
      motion.removeEventListener("change", onMotion);
    };
  }, []);

  return (
    <div className="chart-box">
      <Line
        aria-label={ariaLabel}
        role="img"
        data={{
          labels,
          datasets: [{ label: seriesName, data: values, borderColor: colors.accent, backgroundColor: colors.accent, borderWidth: 3, pointRadius: values.length > 40 ? 0 : 3, tension: 0.25 }],
        }}
        options={{
          responsive: true,
          maintainAspectRatio: false,
          animation: reduceMotion ? false : undefined,
          plugins: { legend: { display: false } },
          scales: {
            x: { ticks: { color: colors.muted, maxTicksLimit: 8 }, grid: { display: false } },
            y: { beginAtZero: true, ticks: { color: colors.muted }, grid: { color: colors.line } },
          },
        }}
      />
    </div>
  );
}
