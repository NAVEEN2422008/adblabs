import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import KineticHeadline from '../../home/KineticHeadline';

const HERO_IMG = '/images/ps1_titan_studio.jpg';

export default function HomeHero() {
  return (
    <section className="relative pt-24 sm:pt-28 pb-14 sm:pb-18 px-4 sm:px-6 lg:px-8 border-b border-slate-200 text-center overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-b from-[#16A34A]/10 via-[#16A34A]/5 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto space-y-5 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F4F7F5] border border-slate-200 text-xs font-mono text-[#16A34A] tracking-widest uppercase"
        >
          <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-ping" />
          <span>FLAGSHIP PORTABLE POWER STATION</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black font-heading text-[#0B1310] tracking-tight leading-[0.98]"
        >
          <span className="text-[#16A34A]">ADB</span> LABS PS1
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-xl sm:text-3xl font-heading text-slate-600 max-w-3xl mx-auto font-light"
        >
          Industrial Off-Grid Power, <span className="text-[#0B1310] font-medium">Engineered Without Compromise.</span>
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed"
        >
          Pure, silent, modular LiFePO₄ energy — 3.0 kW pure sine inverter (6.0 kW surge), 6.144 kWh automotive prismatic core, dual 12 V–150 V MPPT solar tracking, and hot-latch expansion to 12.288 kWh.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="pt-4 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            to="/get-a-quote"
            className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-sm px-8 py-4 rounded-full transition shadow-[0_0_30px_rgba(22,163,74,0.3)] flex items-center gap-2 font-heading"
          >
            <span>Buy Now</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/power-stations/adb-ps1"
            className="bg-[#F4F7F5] hover:bg-[#EDF2EF] text-[#0B1310] border border-slate-200 font-semibold text-sm px-8 py-4 rounded-full transition"
          >
            <span>Get Expert Help</span>
          </Link>
          <button
            type="button"
            className="flex items-center gap-2 text-slate-600 hover:text-[#0B1310] text-sm font-semibold transition"
            aria-label="Watch product video"
          >
            <span className="w-9 h-9 rounded-full border border-slate-300 flex items-center justify-center">
              <Play className="w-4 h-4 text-[#16A34A]" />
            </span>
            <span>Watch the Video</span>
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative mt-12 max-w-5xl mx-auto flex items-center justify-center"
        >
          <img
            src={HERO_IMG}
            alt="ADB Labs PS1 modular home battery"
            className="max-h-[480px] w-auto object-contain filter drop-shadow-[0_35px_60px_rgba(0,0,0,0.95)]"
            loading="eager"
          />
        </motion.div>
      </div>
    </section>
  );
}