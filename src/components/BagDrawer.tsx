import { motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Link } from "react-router";
import { useStore } from "../store";
import { BagLines } from "./BagLines";

export function BagDrawer() {
  const { bagOpen, setBagOpen, lines } = useStore();
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => setBagOpen(false);

  useEffect(() => {
    if (bagOpen) ref.current?.showModal();
    else ref.current?.close();
  }, [bagOpen]);

  return (
    <dialog ref={ref} onClose={close} aria-label="Your bag" className="m-0 ml-auto h-dvh max-h-none w-full max-w-md bg-transparent backdrop:bg-ink/60">
      {bagOpen && (
        <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} transition={{ duration: 0.25, ease: "easeOut" }} className="h-full overflow-y-auto bg-paper p-4 text-ink">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Your bag</h2>
            <button className="min-h-11 underline" onClick={close}>Close</button>
          </div>
          {lines.length ? (
            <>
              <BagLines />
              <Link to="/cart" onClick={close} className="btn w-full">View bag and checkout</Link>
            </>
          ) : (
            <p className="py-8">Your bag is empty.</p>
          )}
        </motion.div>
      )}
    </dialog>
  );
}
