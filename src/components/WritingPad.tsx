"use client";

import { useRef } from "react";

// Ô viết thử bằng chuột, bút hoặc ngón tay (Pointer Events). Người học tự so với chữ mẫu, không chấm nét.
// Đặt key theo ký tự ở nơi dùng để đổi chữ là có bảng trắng mới.
export default function WritingPad({ label }: { label: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  function point(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = e.currentTarget;
    const box = c.getBoundingClientRect();
    return [((e.clientX - box.left) * c.width) / box.width, ((e.clientY - box.top) * c.height) / box.height] as const;
  }

  function start(e: React.PointerEvent<HTMLCanvasElement>) {
    const c = e.currentTarget;
    const ctx = c.getContext("2d");
    if (!ctx || e.button !== 0) return;
    // Đặt độ phân giải theo kích thước thật ở lần vẽ đầu (đổi width sẽ xóa canvas).
    if (!c.dataset.sized) {
      const dpr = window.devicePixelRatio || 1;
      c.width = c.clientWidth * dpr;
      c.height = c.clientHeight * dpr;
      c.dataset.sized = "1";
    }
    c.setPointerCapture(e.pointerId);
    drawing.current = true;
    ctx.lineWidth = (6 * c.width) / c.clientWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = getComputedStyle(c).color;
    const [x, y] = point(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function move(e: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawing.current) return;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    ctx.lineTo(...point(e));
    ctx.stroke();
  }

  const stop = () => { drawing.current = false; };

  function clear() {
    const c = ref.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  }

  return (
    <div className="pad">
      <canvas
        ref={ref} role="img" aria-label={label}
        onPointerDown={start} onPointerMove={move} onPointerUp={stop} onPointerCancel={stop}
      />
      <button type="button" className="btn" onClick={clear}>Xóa</button>
    </div>
  );
}
