import { useReducedMotion } from "motion/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { targetFor, viewOrder, type Control } from "../3d/Scene";
import { photosFor } from "../lib/media";
import type { Color, Product, View } from "../types";
import { ProductImage } from "./ProductImage";

const Scene = lazy(() => import("../3d/Scene"));

const labels: Record<View, string> = { front: "Front", right: "Right", back: "Back", left: "Left" };

function hasWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

const tab = "min-h-11 px-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-150 hover:bg-soft aria-pressed:bg-ink aria-pressed:text-paper";

export function ProductViewer({ product, color }: { product: Product; color: Color }) {
  const reduced = useReducedMotion() ?? false;
  const photos = photosFor(product.slug, color.name);
  const photoViews = viewOrder.filter((v) => photos[v]);
  const [mode, setMode] = useState<"photos" | "3d">(photoViews.length ? "photos" : "3d");
  const [view, setView] = useState<View>("front");
  const [ready, setReady] = useState(false);
  const [spinning, setSpinning] = useState(!reduced);
  const [webgl] = useState(hasWebGL);
  const control = useRef<Control>({ target: { current: 0 }, spin: { current: !reduced } }).current;
  const drag = useRef<{ x: number } | null>(null);

  useEffect(() => {
    if (photoViews.length) setMode("photos");
    else setMode("3d");
    setView("front");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id, color.name, photoViews.length]);

  const stopSpin = () => {
    control.spin.current = false;
    setSpinning(false);
  };

  const goTo = (next: View) => {
    stopSpin();
    control.target.current = targetFor(next, control.target.current);
    setView(next);
  };

  const step = (direction: 1 | -1) => goTo(viewOrder[(viewOrder.indexOf(view) + direction + 4) % 4]!);

  const showPhotos = mode === "photos" && photoViews.length > 0;
  const photoView = photos[view] ? view : photoViews[0]!;
  const use3d = !showPhotos && webgl;

  return (
    <div>
      <div
        role="group"
        aria-label={`${product.name} in ${color.name}. Drag to turn it, or use the arrow keys.`}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onPointerDown={(e) => {
          if (!use3d) return;
          drag.current = { x: e.clientX };
          e.currentTarget.setPointerCapture(e.pointerId);
          stopSpin();
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          control.target.current += (e.clientX - drag.current.x) * 0.012;
          drag.current.x = e.clientX;
        }}
        onPointerUp={() => {
          if (!drag.current) return;
          drag.current = null;
          control.target.current = Math.round(control.target.current / (Math.PI / 2)) * (Math.PI / 2);
        }}
        style={{ touchAction: "pan-y" }}
        className={`relative aspect-[4/5] select-none overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#f7f3ec,#e4dac8)] outline-offset-2 ${use3d ? "cursor-grab active:cursor-grabbing" : ""}`}
      >
        {showPhotos ? (
          <img key={photoView} src={photos[photoView]} alt={`${product.name}, ${color.name}, ${labels[photoView].toLowerCase()} view`} width={600} height={750} className="size-full animate-[fade_300ms_ease-out] object-cover" />
        ) : use3d ? (
          <>
            {!ready && <ProductImage product={product} color={color.name} eager className="absolute inset-0" />}
            <Suspense fallback={null}>
              <Scene kind={product.kind} color={color.hex} options={product.options} control={control} instant={reduced} onView={setView} onReady={() => setReady(true)} />
            </Suspense>
          </>
        ) : (
          <ProductImage product={product} color={color.name} view={view === "back" ? "back" : "front"} eager className="absolute inset-0" />
        )}
        <p aria-live="polite" className="pointer-events-none absolute left-3 top-3 bg-paper px-2 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em]">
          {labels[showPhotos ? photoView : view]}
        </p>
      </div>

      <div className="mt-px flex flex-wrap gap-px bg-line">
        {(showPhotos ? photoViews : viewOrder).map((v) => (
          <button key={v} aria-pressed={v === (showPhotos ? photoView : view)} onClick={() => goTo(v)} className={`${tab} flex-1 bg-paper`}>
            {labels[v]}
          </button>
        ))}
        {use3d && (
          <button
            aria-pressed={spinning}
            onClick={() => {
              control.spin.current = !control.spin.current;
              setSpinning(control.spin.current);
            }}
            className={`${tab} bg-paper`}
          >
            Spin
          </button>
        )}
        {photoViews.length > 0 && webgl && (
          <button aria-pressed={showPhotos} onClick={() => setMode(showPhotos ? "3d" : "photos")} className={`${tab} bg-paper`}>
            {showPhotos ? "3D" : "Photos"}
          </button>
        )}
      </div>
    </div>
  );
}
