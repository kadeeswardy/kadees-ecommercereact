import React from "react";
import { motion, useReducedMotion } from "framer-motion";

const Reveal = ({ children, className = "", delay = 0, y = 24 }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div initial={{ opacity: 0, y: reduceMotion ? 0 : y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: reduceMotion ? 0.01 : 0.55, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
};

export default Reveal;
