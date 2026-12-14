/* ============================================================
   SwipeCarousel — 全螢幕輪播（PROJECT、SHOP 共用）
   用 transform 移動，不靠瀏覽器的捲動吸附，手機（特別是 iPhone）
   滑動時不會停在兩張中間或卡住。
   - 手指左右滑：超過 18% 寬度或滑得夠快就換張
   - 上下滑不會被攔截
   - 從最後一張往後（或第一張往前）會直接接回另一端
   ============================================================ */
import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  count: number;
  index: number;
  onIndexChange: (i: number) => void;
  renderSlide: (i: number) => ReactNode;
  /** 點到照片以外的空白處 */
  onBackdropClick?: () => void;
  className?: string;
};

export default function SwipeCarousel({ count, index, onIndexChange, renderSlide, onBackdropClick, className = "" }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const g = useRef({ x: 0, y: 0, t: 0, lock: "" as "" | "x" | "y", moved: false, id: -1 });
  // 首尾互接（例如 最後一張 → 第一張）或一次跳很多張時直接跳過去，不要長距離滑動
  const shown = useRef(index);
  const noAnim = useRef({ i: index, at: performance.now() });
  if (Math.abs(index - shown.current) > 1) noAnim.current = { i: index, at: performance.now() };
  // 跳轉後短時間內的重繪也維持「不滑動」，避免瀏覽器把長距離位移補成動畫
  const jump = noAnim.current.i === index && performance.now() - noAnim.current.at < 400;
  useEffect(() => { shown.current = index; }, [index]);

  const width = () => wrap.current?.clientWidth || window.innerWidth;

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    g.current = { x: e.clientX, y: e.clientY, t: performance.now(), lock: "", moved: false, id: e.pointerId };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = g.current;
    if (s.id !== e.pointerId) return;
    const mx = e.clientX - s.x, my = e.clientY - s.y;
    if (!s.lock) {
      if (Math.abs(mx) < 8 && Math.abs(my) < 8) return;
      s.lock = Math.abs(mx) > Math.abs(my) ? "x" : "y";
      if (s.lock === "x") {
        setDragging(true);
        try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* ignore */ }
      }
    }
    if (s.lock !== "x") return;
    s.moved = true;
    // 第一張往右拉、最後一張往左拉時加一點阻力
    const edge = (index === 0 && mx > 0) || (index === count - 1 && mx < 0);
    setDx(edge ? mx * 0.35 : mx);
  };
  const finish = (e: React.PointerEvent) => {
    const s = g.current;
    if (s.id !== e.pointerId) return;
    g.current.id = -1;
    if (s.lock !== "x") { setDragging(false); setDx(0); return; }
    const mx = e.clientX - s.x;
    const v = mx / Math.max(1, performance.now() - s.t); // px/ms
    const w = width();
    let next = index;
    if (mx < -w * 0.18 || v < -0.45) next = index + 1;
    else if (mx > w * 0.18 || v > 0.45) next = index - 1;
    setDragging(false);
    setDx(0);
    if (next !== index) {
      if (next >= count) onIndexChange(0);
      else if (next < 0) onIndexChange(count - 1);
      else onIndexChange(next);
    }
  };

  return (
    <div
      ref={wrap}
      className={`relative h-full w-full overflow-hidden ${className}`}
      style={{ touchAction: "pan-y", userSelect: "none", WebkitUserSelect: "none" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={finish}
      onPointerCancel={finish}
      onClick={(e) => {
        if (g.current.moved) { g.current.moved = false; return; }
        if ((e.target as HTMLElement).dataset.slide !== undefined) onBackdropClick?.();
      }}
    >
      <div
        className="flex h-full"
        style={{
          transform: `translate3d(calc(${-index * 100}% + ${dx}px),0,0)`,
          transition: dragging || jump ? "none" : "transform .42s cubic-bezier(.2,.7,.2,1)",
          willChange: "transform",
        }}
      >
        {Array.from({ length: count }, (_, i) => (
          <div key={i} data-slide="" className="flex h-full w-full shrink-0 items-center justify-center px-[max(4vw,16px)]">
            {/* 只載入目前這張和前後各兩張，減少手機負擔 */}
            {Math.abs(i - index) <= 2 || (index === 0 && i === count - 1) || (index === count - 1 && i === 0) ? renderSlide(i) : null}
          </div>
        ))}
      </div>
    </div>
  );
}
