import React from 'react';
import { motion } from 'framer-motion';

export default function SavingsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#16A34A] font-bold block mb-2">TOP-TIER SAVINGS</span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#0B1310] tracking-tight">Save More. Pay Back Faster</h2>
          <p className="text-slate-600 text-sm sm:text-base mt-4 leading-relaxed">
            Intelligent solar-first self-consumption: rooftop PV powers your active loads first, then charges the PS1 LiFePO₄ bank for after-dark operation—eliminating diesel fuel burn.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-slate-600">
            {['Work With The Grid — buy less at peak rates', 'Rooftop-grade Solar Input — up to 2.88 kWp', 'Full Power, Lower Bills — even while charging'].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#F4F7F5] border border-slate-200 p-4 text-center">
              <div className="text-2xl font-black font-heading text-[#16A34A]">10+ yrs</div>
              <div className="text-[10px] text-slate-500 mt-1">Traditional Payback</div>
            </div>
            <div className="rounded-2xl bg-[#F4F7F5] border border-[#16A34A]/30 p-4 text-center">
              <div className="text-2xl font-black font-heading text-[#16A34A]">3 yrs</div>
              <div className="text-[10px] text-slate-500 mt-1">ADB PS1 Payback</div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl bg-[#F4F7F5] border border-slate-200 p-4 sm:p-6 flex items-center justify-center overflow-hidden">
          <img
            src="/images/sol_solar.png"
            alt="ADB Labs Dual MPPT Solar Hybrid Architecture"
            className="w-full h-64 sm:h-72 object-cover rounded-2xl border border-slate-200"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}