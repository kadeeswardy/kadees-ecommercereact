import { useRef, useState, type PointerEvent } from "react";

const LOUPE = 176;
const LOUPE_ZOOM = 3;
const CLICK_ZOOM = 2.6;

/**
 * Inspect fabric up close. Hover with a mouse for a magnifying loupe, or click and tap to zoom in
 * and move the pointer (or drag a finger) to pan around.
 */
export function ZoomInspector({ src, alt, ratio, zoomed, onZoom }: { src: string; alt: string; ratio: string; zoomed: boolean; onZoom: (zoomed: boolean) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [loupe, setLoupe] = useState<{ x: number; y: number } | null>(null);

  const locate = (e: PointerEvent) => {
    const r = box.current!.getBoundingClientRect();
    return { px: e.clientX - r.left, py: e.clientY - r.top, w: r.width, h: r.height };
  };

  const move = (e: PointerEvent) => {
    const { px, py, w, h } = locate(e);
    const inside = px >= 0 && py >= 0 && px <= w && py <= h;
    if (zoomed) {
      if (e.pointerType !== "touch" || e.buttons) setOrigin({ x: (px / w) * 100, y: (py / h) * 100 });
      setLoupe(null);
    } else if (e.pointerType === "mouse" && inside) setLoupe({ x: px, y: py });
  };

  const toggle = (e: PointerEvent) => {
    const { px, py, w, h } = locate(e);
    setOrigin({ x: (px / w) * 100, y: (py / h) * 100 });
    setLoupe(null);
    onZoom(!zoomed);
  };

  const rect = box.current?.getBoundingClientRect();

  return (
    <div
      ref={box}
      onPointerMove={move}
      onPointerLeave={() => setLoupe(null)}
      onPointerUp={toggle}
      style={{ aspectRatio: ratio, touchAction: zoomed ? "none" : "pan-y" }}
      className={`relative h-full max-w-full overflow-hidden bg-[#E8E4DC] ${zoomed ? "cursor-move" : "cursor-zoom-in"}`}
    >
      <img
        src={src}
        alt={alt}
        draggable={false}
        style={{ transformOrigin: `${origin.x}% ${origin.y}%`, transform: `scale(${zoomed ? CLICK_ZOOM : 1})` }}
        className="size-full select-none object-cover transition-transform duration-300 ease-out motion-reduce:transition-none"
      />
      {loupe && rect && (
        <div
          aria-hidden
          style={{
            width: LOUPE,
            height: LOUPE,
            left: loupe.x - LOUPE / 2,
            top: loupe.y - LOUPE / 2,
            backgroundImage: `url(${src})`,
            backgroundSize: `${rect.width * LOUPE_ZOOM}px ${rect.height * LOUPE_ZOOM}px`,
            backgroundPosition: `${LOUPE / 2 - loupe.x * LOUPE_ZOOM}px ${LOUPE / 2 - loupe.y * LOUPE_ZOOM}px`,
          }}
          className="pointer-events-none absolute rounded-full border border-white/70 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
        />
      )}
    </div>
  );
}
