import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import BannerSlideshow from '../../BannerSlideshow';
import InfiniteMarquee from '../../home/InfiniteMarquee';

export default function HomeHero() {
  return (
    <section className="relative pt-14 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8 border-b border-white/10 text-center overflow-hidden bg-[#050B0A]">
      {/* Subtle Ambient Halo */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[520px] bg-gradient-to-b from-[#A3FF35]/12 via-[#101C17]/40 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#101C17] border border-white/15 text-xs font-mono text-[#A3FF35] tracking-widest uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-[#A3FF35] animate-ping" />
          <span>PORTABLE ENERGY · COMMERCIAL OFF-GRID · ROBOTICS</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-4xl sm:text-6xl lg:text-8xl font-black font-heading text-white tracking-tight leading-[1.02]"
        >
          <span className="text-[#A3FF35]">ADB</span> LABS PS1
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-lg sm:text-2xl lg:text-3xl font-heading text-[#A3ADA5] max-w-3xl mx-auto font-light"
        >
          Industrial Off-Grid Power, <span className="text-white font-semibold">Engineered Without Compromise.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          className="pt-2 pb-4 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/get-a-quote"
            className="bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-sm px-8 py-3.5 rounded-full transition shadow-[0_0_25px_rgba(163,255,53,0.3)] flex items-center gap-2 font-heading"
          >
            <span>Request Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/power-stations/adb-ps1"
            className="bg-[#101C17] hover:bg-[#162720] text-white border border-white/15 font-semibold text-sm px-8 py-3.5 rounded-full transition"
          >
            <span>Explore PS1 Hardware</span>
          </Link>
        </motion.div>

        {/* Right-to-Left Product Banner Poster Slideshow */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.28 }}
          className="pt-2"
        >
          <BannerSlideshow />
        </motion.div>
      </div>

      {/* Sliding Text Marquee Strip (Stars removed per feedback) */}
      <div className="mt-12 -mx-4 sm:-mx-6 lg:-mx-8">
        <InfiniteMarquee />
      </div>
    </section>
  );
}
