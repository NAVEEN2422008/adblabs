import React from 'react';
import { motion } from 'framer-motion';

const rows = [
  { label: '5-Year Total Cost (TCO)', traditional: '₹4.8L+ Fuel & Maint.', adb: 'Up to 65% Lower TCO', note: 'Zero diesel refill or engine servicing overhead' },
  { label: 'Deployment Time', traditional: '30–60 Days Permitting', adb: 'Plug & Play / <7 Days', note: 'Pre-wired MPPT + 230V AC industrial bus' },
  { label: 'Intelligence', traditional: 'Manual Transfer & Noise', adb: 'Active CAN-Bus BMS', note: 'Sub-15 ms UPS switchover & live telemetry' },
  { label: 'Modular Scaling', traditional: 'Fixed Oversized Block', adb: '6.144 → 12.288 kWh', note: 'Quick-latch DC coupling without rewiring' },
];

export default function ComparisonSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-[#F8FAF9]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#16A34A] font-bold block mb-2">POWER ALMOST EVERYTHING</span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#0B1310] tracking-tight">Start for Less</h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Traditional whole-home backup vs. the ADB PS1 modular system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traditional */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-[#F4F7F5] border border-slate-200 p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold font-heading text-slate-600 mb-6">Traditional Systems</h3>
            <ul className="space-y-5">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                  <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-1">{r.label}</div>
                  <div className="text-xl sm:text-2xl font-black font-heading text-[#0B1310]">{r.traditional}</div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ADB */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-3xl bg-gradient-to-b from-[#16A34A]/10 to-white border border-[#16A34A]/30 p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold font-heading text-[#16A34A] mb-6">ADB PS1 Series</h3>
            <ul className="space-y-5">
              {rows.map((r) => (
                <li key={r.label} className="border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                  <div className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-1">{r.label}</div>
                  <div className="text-xl sm:text-2xl font-black font-heading text-[#0B1310]">{r.adb}</div>
                  {r.note && <div className="text-[10px] text-slate-500 mt-1">{r.note}</div>}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}