import { motion } from "motion/react";
import { Gallery } from "../components/gallery/Gallery";
import { brand } from "../data/brand";

const micro = "text-[10px] font-medium uppercase tracking-[0.28em]";

export function LookbookPage() {
  return (
    <div className="-mt-px bg-[#ECE7DE] px-4 pb-28 pt-14 md:px-10 md:pt-20">
      <title>{`Lookbook | ${brand.name}`}</title>
      <meta name="description" content="The campaign: outfits to shop, and close-ups of the cloth." />
      <header className="mb-16 md:mb-28">
        <div className={`mb-6 flex items-center justify-between ${micro}`}>
          <span>Campaign 01</span>
          <span>Shop the look</span>
        </div>
        <h1 className="overflow-hidden text-[clamp(4.5rem,19vw,18rem)] font-semibold leading-[0.8] tracking-tighter">
          <motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}>Lookbook</motion.span>
        </h1>
        <p className="mt-8 max-w-sm text-sm leading-relaxed text-ink/70">Tap the dots on the campaign photo to see each piece and add it to your bag. Hover any image for a close-up of the cloth, or open it full screen to zoom in.</p>
      </header>
      <Gallery />
    </div>
  );
}
