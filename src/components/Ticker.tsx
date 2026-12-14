import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const words = ["Cotton", "Denim", "Fleece", "Linen blend", "Twill"];

/** Moves only while the visitor scrolls, so nothing animates on its own. */
export function Ticker() {
  const { scrollY } = useScroll();
  const x = useTransform(scrollY, [0, 2000], [0, -600]);
  const reduced = useReducedMotion();

  return (
    <div aria-hidden className="overflow-hidden bg-ink py-3 text-paper">
      <motion.p style={{ x: reduced ? 0 : x }} className="w-max whitespace-nowrap font-display text-3xl font-bold uppercase">
        {Array.from({ length: 4 }, () => words).flat().map((word, i) => (
          <span key={i} className="mx-4">{word} <span className="text-tomato">■</span></span>
        ))}
      </motion.p>
    </div>
  );
}
