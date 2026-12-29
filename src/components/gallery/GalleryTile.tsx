import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import type { GalleryImage } from "../../data/gallery";
import { Hotspots } from "./Hotspots";
import { Skeleton } from "./Skeleton";

export interface TileProps {
  image: GalleryImage;
  /** Parallax travel in pixels. Zero disables it. */
  speed?: number;
  onOpen: (id: string) => void;
  /** Hidden while this image is open in the lightbox. */
  active?: boolean;
  priority?: boolean;
  hotspots?: boolean;
  className?: string;
}

const aspect = { "3/4": "aspect-[3/4]", "4/5": "aspect-[4/5]" } as const;

export function GalleryTile({ image, speed = 0, onOpen, active = false, priority = false, hotspots = false, className = "" }: TileProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [loaded, setLoaded] = useState(false);
  // Observe the figure, not the clipped box: a fully clipped element never counts as visible.
  const seen = useInView(ref, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [speed, -speed]);
  const refImg = (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth) setLoaded(true);
  };

  return (
    <motion.figure ref={ref} style={{ y }} className={`relative hover:z-30 focus-within:z-30 ${className}`}>
      <div className="relative">
      <motion.div
        initial={reduced ? false : { clipPath: "inset(100% 0 0 0)" }}
        animate={{ clipPath: seen || reduced ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" }}
        transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
        className={`group/tile relative overflow-hidden bg-[#E8E4DC] ${aspect[image.ratio]}`}
      >
        {!loaded && <Skeleton />}
        <motion.div layoutId={`gallery-${image.id}`} animate={{ opacity: active ? 0 : 1 }} transition={{ duration: 0.01 }} className="absolute inset-0">
          <motion.div initial={reduced ? false : { scale: 1.1 }} animate={{ scale: seen || reduced ? 1 : 1.1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }} className="absolute inset-0">
            {image.src && (
              <img ref={refImg} src={image.src} alt={image.alt} width={900} height={image.ratio === "3/4" ? 1200 : 1125} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} onLoad={() => setLoaded(true)} onError={() => setLoaded(true)} className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover/tile:scale-105 motion-reduce:transition-none" />
            )}
            {image.detail && (
              <img src={image.detail} alt="" aria-hidden width={600} height={750} loading="lazy" className="studio absolute inset-0 size-full object-contain p-[8%] opacity-0 transition-[opacity,transform] duration-700 ease-out group-hover/tile:scale-105 group-hover/tile:opacity-100 motion-reduce:transition-none" />
            )}
          </motion.div>
        </motion.div>
        <button onClick={() => onOpen(image.id)} aria-label={`Open ${image.label} full screen`} className="absolute inset-0 cursor-zoom-in focus-visible:outline-offset-[-4px]" />
      </motion.div>
      {hotspots && image.hotspots && <Hotspots hotspots={image.hotspots} />}
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-3 text-[10px] font-medium uppercase tracking-[0.24em] text-ink/70">
        <span>{image.label}</span>
        <span aria-hidden>{image.ratio.replace("/", ":")}</span>
      </figcaption>
    </motion.figure>
  );
}
