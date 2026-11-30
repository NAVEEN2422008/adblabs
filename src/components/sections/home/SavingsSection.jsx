import React from 'react';
import { motion } from 'framer-motion';

export default function SavingsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-site-grid">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
            TOP-TIER SAVINGS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
            Save More. <span className="text-[#A3FF35]">Pay Back Faster.</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-4 leading-relaxed">
            Intelligent solar-first self-consumption: rooftop &amp; bifacial PV powers your active loads first, then charges the LiFePO₄ bank for after-dark operation—eliminating diesel fuel burn.
          </p>
          <ul className="mt-6 space-y-2.5 text-sm text-zinc-300">
            {[
              'Work With The Grid — zero peak-tariff grid dependence',
              'High-Efficiency Solar Input — up to 2.88 kWp dual MPPT',
              'Full Output Power — continuous AC while solar charging'
            ].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#A3FF35] flex-shrink-0" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="rounded-2xl bg-[#141417] border border-white/10 p-3.5 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-black font-heading text-zinc-300">10+ yrs</div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase mt-1">LiFePO₄ Design Lifespan</div>
            </div>
            <div className="rounded-2xl bg-[#141417] border border-[#A3FF35]/40 p-3.5 sm:p-4 text-center">
              <div className="text-xl sm:text-2xl font-black font-heading text-[#A3FF35]">~14–24 mos</div>
              <div className="text-[10px] font-mono text-zinc-400 uppercase mt-1">Commercial Fuel Payback</div>
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#141417] border border-white/10 p-4 sm:p-5 flex items-center justify-center overflow-hidden shadow-2xl"
        >
          <img
            src="/images/solar_harvest_hq.jpg"
            alt="ADB Labs High-Efficiency Monocrystalline Solar Harvest Array"
            className="w-full h-64 sm:h-80 object-cover rounded-2xl border border-white/10"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
