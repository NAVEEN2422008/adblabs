import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Sun, Zap, Cpu, VolumeX } from 'lucide-react';

const CARDS = [
  {
    title: 'Modular Power',
    desc: 'LiFePO₄ storage scaling cleanly from 512 Wh up to 16.1 kWh via quick-latch DC coupling.',
    image: '/images/products/pillar_modular_power.jpg',
    tag: '0.5 – 16.1 kWh',
    icon: Layers
  },
  {
    title: 'Solar Harvest',
    desc: 'Dual 12V–150V MPPT tracking harvesting up to 2.88 kWp from bifacial solar arrays.',
    image: '/images/solar_coastal_hq.jpg',
    tag: 'Dual MPPT PV',
    icon: Sun
  },
  {
    title: 'Pure Sine',
    desc: 'Ultra-clean < 1.4% THD AC output safe for sensitive medical, lab, and computing loads.',
    image: '/images/products/ps1_studio_official.jpg',
    tag: '3.0 kW / 6 kW Surge',
    icon: Zap
  },
  {
    title: 'Active BMS',
    desc: 'Per-cell CAN-bus voltage balancing, thermal interlocks, and live smart app telemetry.',
    image: '/images/products/bms_battery_module.jpg',
    tag: '3,500+ Cycles',
    icon: Cpu
  },
  {
    title: 'Zero Diesel',
    desc: 'Whisper-quiet (< 30 dB), emission-free commercial backup replacing loud generators.',
    image: '/images/products/pillar_zero_diesel.jpg',
    tag: '₹14,000+/mo Saved',
    icon: VolumeX
  },
];

export default function HorizontalScroll() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0E0E10]/85">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 text-left">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              CORE HARDWARE PILLARS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Built From <span className="text-[#A3FF35]">First Principles.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
            Every subsystem inside ADB Labs energy storage is engineered for continuous tropical durability.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                className="group rounded-3xl bg-[#141417] border border-white/10 hover:border-[#A3FF35]/50 overflow-hidden flex flex-col justify-between shadow-xl transition-all duration-300 hover:-translate-y-1.5"
              >
                {/* Clean High-Res Feature Image */}
                <div className="relative aspect-[16/9] w-full bg-site-grid overflow-hidden border-b border-white/10">
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#050506]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono font-bold text-[#A3FF35]">
                    {c.tag}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 text-left flex-grow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono text-zinc-500">0{i + 1}</span>
                      <Icon className="w-4 h-4 text-[#A3FF35]" />
                    </div>
                    <h3 className="text-lg font-black font-heading text-white group-hover:text-[#A3FF35] transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
