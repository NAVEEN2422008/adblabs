import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Battery, Lock, ArrowRight, Layers, ShieldCheck, Zap, Sun } from 'lucide-react';

const CONFIGS = [
  {
    id: 'godown',
    tab: 'GoDown 512Wh',
    badge: 'RETAIL & GODOWN EDITION',
    name: 'ADB Smart Backup Station (512 Wh)',
    capacity: '0.512 kWh (12.8V 4S3P LFP)',
    inverter: '500W Pure Sine (1000W Peak)',
    solar: 'Max 200W Solar (12–24V) + SMPS AC',
    runtimeHeadline: '10–12 Hrs',
    runtimeSub: '4-Camera CCTV + Wi-Fi Router',
    savingsHeadline: '1 Year',
    savingsSub: 'Comprehensive Warranty',
    image: '/images/products/adb_godown_512wh.jpg',
    desc: 'Compact warehouse and pharmacy backup built to run billing POS terminals (6–8 hrs), CCTV routers, and retail lighting seamlessly during outages.',
    modules: [
      { code: '01', title: '512 Wh LiFePO₄ Backup Core', sub: '12.8V 4S3P · 3,000+ Cycles · Instant UPS' },
    ]
  },
  {
    id: 'residential',
    tab: 'Residential 1152Wh',
    badge: 'HOME & OUTDOOR EDITION',
    name: 'ADB Smart Power Station (1,152 Wh)',
    capacity: '1.152 kWh (14.8V 4S3P LFP)',
    inverter: '1500W Pure Sine (3000W Peak)',
    solar: '200W Solar + Wall AC + 12V Car',
    runtimeHeadline: '5–6 Hrs',
    runtimeSub: '150W Refrigerator + TV/Wi-Fi',
    savingsHeadline: '25–30%',
    savingsSub: 'EV Scooter Emergency Top-Up',
    image: '/images/products/adb_residential_1152wh.jpg',
    desc: 'Portable 13.5 kg Indian household station powering refrigerators, fans (14–16 hrs), laptops, microwaves (45–50 mins), and camping equipment.',
    modules: [
      { code: '01', title: '1.152 kWh LFP Home Core', sub: '1500W Continuous · 2x AC + 2x USB-C + 2x USB-A' },
    ]
  },
  {
    id: 'ps1-single',
    tab: 'PS1 (6.144 kWh)',
    badge: 'SHOP 1 COMMERCIAL CORE',
    name: 'ADB Labs PS1 Single Unit',
    capacity: '6.144 kWh (51.2V 120Ah LFP)',
    inverter: '3.0 kW Continuous (6.0 kW Surge)',
    solar: '1.44 kWp (2x 720W Bifacial Solar)',
    runtimeHeadline: '19.7 Hrs',
    runtimeSub: '280W Commercial Deep Chiller',
    savingsHeadline: '₹1,99,900',
    savingsSub: 'Shop 1 Launch Price (MRP ₹2,14,900)',
    image: '/images/products/ps1_studio_official.jpg',
    desc: 'Flagship commercial station engineered for juice stalls, waffle counters, and food kiosks needing high inductive surge absorption.',
    modules: [
      { code: '01', title: 'PS1 Master Unit', sub: '3.0 kW Pure Sine · Dual MPPT · 6.144 kWh Core' },
    ]
  },
  {
    id: 'ps2-dual',
    tab: 'PS2 Dual (12.288 kWh)',
    badge: 'SHOP 2 EXPANDED TOWER ★',
    name: 'ADB Labs PS2 Dual-Stack Tower',
    capacity: '12.288 kWh (Dual Stack LFP)',
    inverter: '3.0 kW Continuous (6.0 kW Surge)',
    solar: '2.88 kWp (4x 720W Bifacial Solar)',
    runtimeHeadline: '39.5 Hrs',
    runtimeSub: 'Continuous Coastal Deep Chiller',
    savingsHeadline: '₹2,99,900',
    savingsSub: 'Shop 2 Launch Price (MRP ₹3,24,900)',
    image: '/images/ps1_dual_stack_titan.jpg',
    desc: 'Validated Besant Nagar commercial off-grid tower combining master PS1 with a secondary 6.144 kWh pack via direct high-amp DC latch bus.',
    modules: [
      { code: '01', title: 'PS1 Master Station', sub: '3.0 kW Pure Sine · Dual MPPT · 6.144 kWh' },
      { code: '02', title: 'Secondary 6.144 kWh Pack', sub: 'Auto-Syncing CAN BMS · +6.144 kWh Expansion' }
    ]
  },
  {
    id: 'ps1-16kwh',
    tab: '16.1 kWh Off-Grid',
    badge: 'ENTERPRISE OFF-GRID PACKAGE',
    name: 'ADB PS1 16.1 kWh Full System',
    capacity: '16.1 kWh (51.4V, 314Ah LFP)',
    inverter: '3.0 kW PS1 Inverter + 51.4V 50A Charger',
    solar: 'Compatible w/ Full Commercial Arrays',
    runtimeHeadline: '51+ Hrs',
    runtimeSub: 'Heavy Continuous Commercial Load',
    savingsHeadline: '₹2,80,000',
    savingsSub: 'Client Total (MRP ₹3,50,000) · 5-Yr Warranty',
    image: '/images/products/ps1_16kwh_offgrid.jpg',
    desc: 'Our highest-capacity quotation package: 16.1 kWh smart touchscreen LFP bank with mobile app, 3 kW PS1 inverter, 50A intelligent charger, and 5-year warranty.',
    modules: [
      { code: '01', title: 'ADB LABS PS1 3 kW Inverter', sub: '230V Pure Sine · Touchscreen + Mobile App' },
      { code: '02', title: '51.4V 314Ah (16.1 kWh) Battery', sub: 'Smart CAN Telemetry · 5-Year Warranty' },
      { code: '03', title: '51.4V 50A Intelligent Charger', sub: 'Rapid Industrial AC Recharging Included' }
    ]
  }
];

export default function ModularStackingSimulator({ onSelectPackage }) {
  const [selectedId, setSelectedId] = useState('ps1-16kwh');
  const active = CONFIGS.find((c) => c.id === selectedId) || CONFIGS[3];

  return (
    <div className="rounded-[32px] bg-[#101C17] border border-white/10 p-6 sm:p-10 shadow-2xl relative overflow-hidden text-left">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#A3FF35]/5 rounded-full blur-[130px] pointer-events-none" />

      {/* Top Header */}
      <div className="flex flex-col gap-6 pb-8 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#A3FF35]" />
            <span className="text-xs uppercase tracking-widest text-[#A3FF35] font-mono font-bold">
              MODULAR HARDWARE CONFIGURATOR // QUOTATION &amp; BROCHURE SERIES
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 font-heading">
            Configure Your Energy System
          </h3>
          <p className="text-[#A3ADA5] text-xs sm:text-sm mt-1">
            Select a hardware tier from our brochures and enterprise quotations to inspect capacity, inverter rating, and runtime.
          </p>
        </div>

        {/* Tier Selector Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {CONFIGS.map((cfg) => {
            const isSel = cfg.id === selectedId;
            return (
              <button
                key={cfg.id}
                type="button"
                onClick={() => setSelectedId(cfg.id)}
                className={`px-4 py-2.5 rounded-full text-xs font-mono font-bold transition flex items-center gap-1.5 ${
                  isSel
                    ? 'bg-[#A3FF35] text-black shadow-[0_0_20px_rgba(163,255,53,0.35)]'
                    : 'bg-[#050B0A] text-[#A3ADA5] hover:text-white border border-white/10'
                }`}
              >
                <Battery className="w-3.5 h-3.5" />
                <span>{cfg.tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-8"
        >
          {/* Left: Product Image & Stack Blocks */}
          <div className="lg:col-span-6 bg-[#050B0A] rounded-3xl border border-white/10 p-6 sm:p-8 flex flex-col justify-between relative min-h-[420px]">
            <div className="w-full flex items-center justify-between text-[10px] font-mono text-[#A3ADA5] pb-4 mb-4 border-b border-white/10">
              <span>{active.badge}</span>
              <span className="text-[#A3FF35] font-bold flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>ACTIVE CAN TELEMETRY</span>
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full rounded-2xl bg-[#091310] border border-white/10 flex items-center justify-center p-3 mb-5 overflow-hidden">
              <img
                src={active.image}
                alt={active.name}
                className="max-h-full max-w-full object-contain rounded-xl"
              />
            </div>

            <div className="space-y-2.5">
              {active.modules.map((m) => (
                <div
                  key={m.code}
                  className="w-full p-3.5 rounded-2xl bg-[#101C17] border border-white/10 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#050B0A] border border-[#A3FF35]/40 flex items-center justify-center text-[#A3FF35] font-mono font-bold text-xs">
                      {m.code}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block">{m.title}</span>
                      <span className="text-[10px] text-[#A3ADA5] font-mono">{m.sub}</span>
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-[#A3FF35] animate-pulse" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Specs & CTA */}
          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#091310] border border-white/10">
              <div className="text-xs font-mono uppercase text-[#A3FF35] font-bold mb-1">
                {active.name}
              </div>
              <div className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
                {active.capacity}
              </div>
              <p className="text-xs sm:text-sm text-[#A3ADA5] mt-2 leading-relaxed">
                {active.desc}
              </p>

              <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10 text-left">
                <div>
                  <span className="text-[10px] font-mono text-[#68776D] uppercase block">Benchmark Runtime</span>
                  <div className="text-2xl font-black text-[#A3FF35] font-mono mt-0.5">{active.runtimeHeadline}</div>
                  <span className="text-[10px] text-[#A3ADA5]">{active.runtimeSub}</span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-[#68776D] uppercase block">Pricing / Protection</span>
                  <div className="text-2xl font-black text-white font-mono mt-0.5">{active.savingsHeadline}</div>
                  <span className="text-[10px] text-[#A3ADA5]">{active.savingsSub}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-[#68776D] flex items-center gap-1.5"><Zap className="w-3.5 h-3.5 text-[#A3FF35]" /> INVERTER</span>
                  <span className="text-white font-bold">{active.inverter}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#68776D] flex items-center gap-1.5"><Sun className="w-3.5 h-3.5 text-[#A3FF35]" /> CHARGING / SOLAR</span>
                  <span className="text-[#A3FF35] font-bold">{active.solar}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-[#050B0A] border border-white/10">
              <div>
                <span className="text-xs font-bold text-white block">Ready for Site Assessment or Quotation?</span>
                <span className="text-[10px] text-[#A3ADA5] font-mono">Sholinganallur, Chennai · +91 8310704488</span>
              </div>
              {onSelectPackage ? (
                <button
                  type="button"
                  onClick={() => onSelectPackage(active.name)}
                  className="w-full sm:w-auto bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-6 py-3 rounded-full transition shadow-lg flex items-center justify-center gap-2 whitespace-nowrap font-heading"
                >
                  <span>Enquire Config</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <Link
                  to="/get-a-quote"
                  className="w-full sm:w-auto bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-6 py-3 rounded-full transition shadow-lg flex items-center justify-center gap-2 whitespace-nowrap font-heading"
                >
                  <span>Enquire Config</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
