import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PageTransition({ children }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className="relative">{children}</div>;
  }

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Sleek emerald-lime scanline sweep accent */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[9996] pointer-events-none bg-gradient-to-r from-transparent via-[#A3FF35] to-transparent origin-left"
        initial={{ scaleX: 0, opacity: 0.9 }}
        animate={{ scaleX: [0, 1, 0], opacity: [0.9, 1, 0] }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], times: [0, 0.5, 1] }}
      />
      {children}
    </motion.div>
  );
}
