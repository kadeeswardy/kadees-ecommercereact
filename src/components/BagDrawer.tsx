import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { findLine, formatMoney } from "../lib/order";
import { useStore } from "../store";
import { BagLines } from "./BagLines";
import { Magnetic } from "./Magnetic";

export function BagDrawer() {
  const { bagOpen, setBagOpen, lines, currency } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => setBagOpen(false);

  const subtotal = lines.reduce((sum, l) => sum + (findLine(l)?.product.price[currency] ?? 0) * l.quantity, 0);
  const spring = useSpring(subtotal, { stiffness: 140, damping: 22 });
  const text = useTransform(spring, (v) => formatMoney(Math.round(v), currency));
  useEffect(() => spring.set(subtotal), [subtotal, spring]);

  useEffect(() => {
    if (bagOpen && !ref.current?.open) ref.current?.showModal();
  }, [bagOpen]);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => e.target === ref.current && close()}
      aria-label="Your bag"
      className="m-0 ml-auto h-dvh max-h-none w-full max-w-md overflow-hidden bg-transparent backdrop:bg-ink/30 backdrop:backdrop-blur-sm"
    >
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: bagOpen ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 260, damping: 32 }}
        onAnimationComplete={() => !bagOpen && ref.current?.close()}
        className="glass flex h-full flex-col border-y-0 border-r-0 text-ink shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 pt-5">
          <h2 className="text-3xl">Your bag</h2>
          <button className="min-h-11 text-xs font-semibold uppercase tracking-[0.16em]" onClick={close}>Close</button>
        </div>
        <div className="flex-1 overflow-y-auto px-5">
          {lines.length ? <BagLines /> : <p className="py-8 text-muted">Your bag is empty.</p>}
        </div>
        {lines.length > 0 && (
          <div className="border-t border-ink/10 bg-paper/50 p-5">
            <div className="mb-1 flex items-baseline justify-between">
              <span className="text-sm text-muted">Subtotal</span>
              <motion.span aria-live="polite" className="font-display text-2xl font-semibold">{text}</motion.span>
            </div>
            <p className="mb-4 text-xs text-muted">Shipping is added at checkout. Pay with cash on delivery.</p>
            <Magnetic className="w-full"><Link to="/cart" onClick={close} className="btn w-full">View bag and checkout</Link></Magnetic>
          </div>
        )}
      </motion.div>
    </dialog>
  );
}
