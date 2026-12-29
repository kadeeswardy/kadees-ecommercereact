import { AnimatePresence, LayoutGroup } from "motion/react";
import { useState } from "react";
import { gallery, type GalleryImage } from "../../data/gallery";
import { GalleryTile } from "./GalleryTile";
import { Lightbox } from "./Lightbox";
import { useMedia } from "./useMedia";

/**
 * Three staggered columns on large screens. On phones the same tiles become one horizontal snap carousel.
 * Swap the images in `src/data/gallery.ts` to use your own photography.
 */
const columns: { className: string; items: { id: string; speed: number; className?: string }[] }[] = [
  { className: "md:col-span-5", items: [{ id: "g1", speed: 24 }, { id: "g6", speed: 70, className: "md:w-3/4 md:ml-auto" }] },
  { className: "md:col-span-3 md:mt-40", items: [{ id: "g2", speed: 56 }, { id: "g3", speed: -30 }, { id: "g7", speed: 48 }] },
  { className: "md:col-span-4 md:mt-16", items: [{ id: "g4", speed: -24 }, { id: "g5", speed: 64, className: "md:w-4/5" }, { id: "g8", speed: -40 }] },
];

export function Gallery({ images = gallery }: { images?: GalleryImage[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const phone = useMedia("(max-width: 767px)");
  const byId = new Map(images.map((i) => [i.id, i]));

  return (
    <LayoutGroup>
      <div role="region" aria-roledescription={phone ? "carousel" : undefined} aria-label="Lookbook gallery" className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-12 md:gap-x-6 md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
        {columns.map((column, c) => (
          <div key={c} className={`contents md:flex md:flex-col md:gap-24 ${column.className}`}>
            {column.items.map(({ id, speed, className = "" }, i) => {
              const image = byId.get(id);
              if (!image) return null;
              return (
                <GalleryTile
                  key={id}
                  image={image}
                  speed={phone ? 0 : speed}
                  priority={c === 0 && i === 0}
                  hotspots={Boolean(image.hotspots)}
                  active={openId === id}
                  onOpen={setOpenId}
                  className={`w-[78vw] shrink-0 snap-center md:shrink md:snap-align-none ${phone ? "" : className} md:w-auto`}
                />
              );
            })}
          </div>
        ))}
      </div>
      <AnimatePresence>{openId && <Lightbox images={images} openId={openId} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </LayoutGroup>
  );
}
