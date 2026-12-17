import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">{word}</motion.span>;
}

/** Words light up one by one as the paragraph scrolls into view. */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const reduced = useReducedMotion();
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) =>
        reduced ? (
          <span key={i} className="mr-[0.25em] inline-block">{word}</span>
        ) : (
          <Word key={i} word={word} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ),
      )}
    </p>
  );
}
