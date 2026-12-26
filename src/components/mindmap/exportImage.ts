import { toPng } from "html-to-image";
import type { Rect } from "@xyflow/react";

const PADDING = 40;

// Chụp toàn bộ sơ đồ (kể cả phần ngoài khung nhìn) theo ví dụ "Download image" của React Flow.
export function renderPng(canvas: HTMLElement, bounds: Rect): Promise<string> {
  const viewport = canvas.querySelector<HTMLElement>(".react-flow__viewport")!;
  const width = Math.ceil(bounds.width) + PADDING * 2;
  const height = Math.ceil(bounds.height) + PADDING * 2;
  return toPng(viewport, {
    width, height, pixelRatio: 2,
    backgroundColor: getComputedStyle(canvas).getPropertyValue("--card").trim() || "#ffffff",
    style: { width: `${width}px`, height: `${height}px`, transform: `translate(${PADDING - bounds.x}px, ${PADDING - bounds.y}px) scale(1)` },
    filter: (el) => !(el instanceof HTMLElement && el.classList.contains("react-flow__handle")),
  });
}
