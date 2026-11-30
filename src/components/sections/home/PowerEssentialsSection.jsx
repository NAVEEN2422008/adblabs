import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const essentials = [
  { name: '3-Ton AC / Commercial Chiller', watts: '3500W' },
  { name: 'Water Pump', watts: '2500W' },
  { name: 'Microwave Oven', watts: '1800W' },
  { name: 'Washing Machine', watts: '1200W' },
  { name: 'Refrigerator', watts: '300W' },
  { name: 'Television & Billing POS', watts: '110W' },
];

export default function PowerEssentialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0E0E10]/85">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
            POWER ALL YOUR ESSENTIALS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
            Whole-Site Power for <span className="text-[#A3FF35]">Everyday Demands.</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base mt-3">
            With 3.0 kW continuous (6.0 kW surge) pure sine output, the ADB PS1 powers heavy commercial freezers, pumps, and residential equipment without harmonic distortion.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <h3 className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-4">
              Verified Continuous &amp; Surge Equipment Loads
            </h3>
            <ul className="space-y-3">
              {essentials.map((e, i) => (
                <motion.li
                  key={e.name}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#141417] border border-white/10 hover:border-[#A3FF35]/40 px-4 sm:px-5 py-3.5 transition-colors"
                >
                  <span className="text-xs sm:text-sm font-semibold text-white min-w-0 break-words">{e.name}</span>
                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span className="text-xs sm:text-sm font-black font-heading text-[#A3FF35]">{e.watts}</span>
                    <CheckCircle2 className="w-4 h-4 text-[#A3FF35]" />
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-[#141417] border border-white/10 p-5 sm:p-6 flex flex-col items-center justify-center gap-4 overflow-hidden shadow-2xl">
            <img
              src="/images/home_backup.jpg"
              alt="ADB Labs PS1 Commercial and Residential Backup Power"
              className="w-full h-56 sm:h-64 object-cover rounded-2xl border border-white/10"
              loading="lazy"
            />
            <div className="grid grid-cols-2 gap-3 w-full">
              <div className="rounded-2xl bg-site-grid border border-white/10 p-3.5 text-center">
                <div className="text-xl font-black font-heading text-[#A3FF35]">3.0 kW</div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase mt-1">Continuous Pure Sine</div>
              </div>
              <div className="rounded-2xl bg-site-grid border border-white/10 p-3.5 text-center">
                <div className="text-xl font-black font-heading text-white">6.0 kW</div>
                <div className="text-[10px] font-mono text-zinc-400 uppercase mt-1">Peak Inrush Surge</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
