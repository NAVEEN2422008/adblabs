import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KEY = 'adb_preloader_seen_v1';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem(KEY);
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    let raf;
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => {
          setVisible(false);
          try { sessionStorage.setItem(KEY, '1'); } catch {}
        }, 350);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] bg-[#050B0A] flex flex-col items-center justify-center"
        >
          <div className="flex items-center justify-center mb-8">
            <img 
              src="/images/adblabs_logo.png" 
              alt="ADB LABS" 
              className="h-10 w-auto object-contain" 
            />
          </div>
          <div className="w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#A3FF35]"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
          <div className="mt-3 text-[10px] font-mono text-[#68776D] tracking-widest">
            INITIALIZING SYSTEMS
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
