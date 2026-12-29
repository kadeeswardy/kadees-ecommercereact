import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { GalleryImage } from "../../data/gallery";
import { ZoomInspector } from "./ZoomInspector";

const label = "text-[10px] font-medium uppercase tracking-[0.24em]";
const pad = (n: number) => String(n).padStart(2, "0");

export function Lightbox({ images, openId, onClose }: { images: GalleryImage[]; openId: string; onClose: () => void }) {
  const start = Math.max(0, images.findIndex((i) => i.id === openId));
  const [index, setIndex] = useState(start);
  const [direction, setDirection] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [studio, setStudio] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const image = images[index]!;
  const shown = studio ? image.detail ?? image.src : image.src ?? image.detail;

  const go = (to: number) => {
    const next = (to + images.length) % images.length;
    setDirection(to > index ? 1 : -1);
    setIndex(next);
    setZoomed(false);
    setStudio(false);
  };

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    root.current?.querySelector<HTMLElement>("[data-close]")?.focus();
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") zoomed ? setZoomed(false) : onClose();
      else if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
      else if (e.key === "Tab" && root.current) {
        const items = [...root.current.querySelectorAll<HTMLElement>("button:not([disabled])")];
        const first = items[0]!;
        const last = items[items.length - 1]!;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (!shown) return null;

  return (
    <motion.div ref={root} role="dialog" aria-modal="true" aria-label={`${image.label}, image ${index + 1} of ${images.length}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 z-50 flex flex-col bg-[#171412]/95 text-[#ECE7DE] backdrop-blur-md">
      <div className={`flex items-center justify-between px-4 py-3 md:px-8 ${label}`}>
        <span aria-live="polite">{pad(index + 1)} / {pad(images.length)}<span className="ml-4 hidden opacity-60 sm:inline">{image.label}</span></span>
        <div className="flex items-center gap-2">
          {image.src && image.detail && (
            <button aria-pressed={studio} onClick={() => setStudio(!studio)} className="min-h-11 px-3 transition-opacity hover:opacity-60 aria-pressed:underline aria-pressed:underline-offset-8">Studio</button>
          )}
          <button aria-pressed={zoomed} onClick={() => setZoomed(!zoomed)} className="min-h-11 px-3 transition-opacity hover:opacity-60 aria-pressed:underline aria-pressed:underline-offset-8">Zoom</button>
          <button data-close onClick={onClose} className="min-h-11 px-3 transition-opacity hover:opacity-60">Close</button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden px-4 md:px-24">
        <button aria-label="Previous image" onClick={() => go(index - 1)} className="absolute left-2 z-10 hidden size-12 items-center justify-center border border-white/30 transition-colors hover:bg-white/10 md:flex">←</button>
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={image.id}
            custom={direction}
            variants={{ enter: (d: number) => ({ x: d * 80, opacity: 0 }), center: { x: 0, opacity: 1 }, exit: (d: number) => ({ x: d * -80, opacity: 0 }) }}
            initial={index === start && direction === 0 ? false : "enter"}
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            drag={zoomed ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.3}
            onDragEnd={(_, info) => {
              if (info.offset.x < -80 || info.velocity.x < -500) go(index + 1);
              else if (info.offset.x > 80 || info.velocity.x > 500) go(index - 1);
            }}
            className="h-full max-h-full max-w-full py-2"
          >
            <motion.div layoutId={index === start ? `gallery-${image.id}` : undefined} className="h-full" transition={{ type: "spring", stiffness: 220, damping: 30 }}>
              <ZoomInspector src={shown} alt={image.alt} ratio={image.ratio} zoomed={zoomed} onZoom={setZoomed} />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <button aria-label="Next image" onClick={() => go(index + 1)} className="absolute right-2 z-10 hidden size-12 items-center justify-center border border-white/30 transition-colors hover:bg-white/10 md:flex">→</button>
      </div>

      <p className={`px-4 pt-2 text-center opacity-60 md:px-8 ${label}`}>{zoomed ? "Move or drag to explore" : "Hover for loupe, click to zoom, swipe to browse"}</p>
      <ul className="flex justify-center gap-2 overflow-x-auto px-4 py-3 md:px-8" aria-label="Thumbnails">
        {images.map((item, i) => (
          <li key={item.id}>
            <button onClick={() => go(i)} aria-label={`Image ${i + 1}, ${item.label}`} aria-current={i === index} className="relative block h-16 w-12 overflow-hidden bg-[#E8E4DC] opacity-50 outline-offset-2 transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:outline aria-[current=true]:outline-1 aria-[current=true]:outline-[#ECE7DE]">
              {(item.src ?? item.detail) && <img src={item.src ?? item.detail} alt="" width={48} height={64} loading="lazy" className="size-full object-cover" />}
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
