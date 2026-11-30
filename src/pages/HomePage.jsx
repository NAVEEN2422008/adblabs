import React, { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';

import HomeHero from '../components/sections/home/HomeHero';
import PowerEssentialsSection from '../components/sections/home/PowerEssentialsSection';
import SavingsSection from '../components/sections/home/SavingsSection';
import HorizontalScroll from '../components/home/HorizontalScroll';

const TrustAndComparisonSection = lazy(() => import('../components/TrustAndComparisonSection'));

export default function HomePage() {
  const lineup = [
    {
      title: 'ADB PS1 Commercial Unit',
      spec: '3.0 kW Continuous | 6.144 kWh LiFePO₄',
      desc: 'All-in-one commercial power station with pure sine inverter, dual MPPT solar, and active CAN-bus BMS.',
      img: '/images/products/ps1_studio_official.jpg',
      to: '/power-stations/adb-ps1',
      badge: 'FLAGSHIP CORE'
    },
    {
      title: 'PS1 Off-Grid 16.1 kWh System',
      spec: '51.4V 314Ah (16.1 kWh) + 3 kW PS1 + 50A Charger',
      desc: 'Complete heavy-duty off-grid battery bank with smart touch display, mobile telemetry, and 5-year warranty.',
      img: '/images/products/ps1_16kwh_offgrid.jpg',
      to: '/power-stations',
      badge: '5-YEAR WARRANTY'
    },
    {
      title: 'Residential & Outdoor Series',
      spec: '1500W Continuous | 1152Wh LiFePO₄',
      desc: 'Silent home & outdoor backup power station engineered in India for Wi-Fi, refrigerators, fans, and EV top-up.',
      img: '/images/products/adb_residential_1152wh.jpg',
      to: '/power-stations',
      badge: 'RESIDENTIAL · 1152Wh'
    },
    {
      title: 'GoDown Backup Edition',
      spec: '500W Pure Sine | 512Wh LiFePO₄',
      desc: 'Instant switchover backup keeping retail POS, CCTV cameras, pharmacies, and routers online seamlessly.',
      img: '/images/products/adb_godown_512wh.jpg',
      to: '/power-stations',
      badge: 'RETAIL & GODOWN'
    },
    {
      title: 'Dual-Stack Expansion',
      spec: '6.0 kW Peak Surge | 12.288 kWh Total',
      desc: 'Direct DC latch coupling expands storage to 12.288 kWh in seconds without complex external wiring.',
      img: '/images/ps1_dual_stack_titan.jpg',
      to: '/power-stations/adb-ps1',
      badge: 'MODULAR EXPANSION'
    },
    {
      title: 'Coastal Off-Grid Solar Pilot',
      spec: '2.88 kWp Bifacial Solar | 100% Diesel-Free',
      desc: 'Turnkey commercial solar canopy installation deployed in Besant Nagar eliminating ₹14,000/mo generator fuel.',
      img: '/images/solar_coastal_hq.jpg',
      to: '/projects/besant-nagar-off-grid-system',
      badge: 'COMMERCIAL PILOT'
    }
  ];

  return (
    <div className="bg-[#050B0A] text-[#F5F7F2] min-h-screen selection:bg-[#A3FF35] selection:text-black">
      
      {/* SECTION 1: HERO + RIGHT-TO-LEFT PRODUCT BANNER SLIDESHOW + CLEAN MARQUEE */}
      <HomeHero />

      {/* SECTION 2: ENERGY SYSTEMS SERIES & MODULAR LINEUP */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#050B0A]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 text-left">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-1">
                PRODUCT LINEUP
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
                Energy Systems <span className="text-[#A3FF35]">Series.</span>
              </h2>
            </div>
            <Link
              to="/power-stations"
              className="text-xs font-mono text-[#A3FF35] hover:underline font-bold self-start sm:self-auto flex items-center gap-1"
            >
              <span>View Full Product Catalogue &amp; Configurator &gt;</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {lineup.map((p, idx) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-3xl bg-[#101C17] border border-white/10 hover:border-[#A3FF35]/40 transition-all duration-300 p-6 flex flex-col justify-between group text-left shadow-xl hover:-translate-y-1"
              >
                <div>
                  <span className="text-[10px] font-mono text-[#A3FF35] bg-[#A3FF35]/10 border border-[#A3FF35]/25 px-2.5 py-1 rounded-full font-bold">
                    {p.badge}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black font-heading text-white mt-3 group-hover:text-[#A3FF35] transition-colors">
                    {p.title}
                  </h3>
                  <div className="text-xs font-mono text-[#A3ADA5] mt-1 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#A3FF35] shrink-0" />
                    <span>{p.spec}</span>
                  </div>
                  <div className="relative aspect-[16/10] my-4 rounded-2xl bg-[#050B0A] border border-white/10 flex items-center justify-center overflow-hidden p-2">
                    <img
                      src={p.img}
                      alt={p.title}
                      className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-xs text-[#A3ADA5] leading-relaxed">{p.desc}</p>
                </div>
                <div className="pt-5 mt-5 border-t border-white/10">
                  <Link
                    to={p.to}
                    className="w-full bg-[#050B0A] hover:bg-[#A3FF35] text-white hover:text-black border border-white/15 hover:border-[#A3FF35] font-bold text-xs py-3 rounded-xl transition flex items-center justify-center gap-1.5 font-heading"
                  >
                    <span>Explore Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: POWER ESSENTIALS (CLEAN LIST WITHOUT EMOJI ICONS) */}
      <PowerEssentialsSection />

      {/* SECTION 4: SAVE MORE. PAY BACK FASTER + HQ SOLAR ARRAY */}
      <SavingsSection />

      {/* SECTION 5: HARDWARE FEATURE BOXES (ALL POPULATED WITH HQ IMAGES) */}
      <HorizontalScroll />

      {/* SECTION 6: STANDARDS, BENCHMARK COMPARISON & DIRECT CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#050B0A] to-[#091310]">
        <div className="max-w-6xl mx-auto space-y-20">
          <Suspense fallback={<div className="py-12 text-center text-[#A3ADA5] font-mono text-sm">Syncing Benchmarks…</div>}>
            <TrustAndComparisonSection />
          </Suspense>

          <div className="pt-10 border-t border-white/10 text-center max-w-4xl mx-auto space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block">
              READY FOR DEPLOYMENT AUDIT
            </span>
            <h2 className="text-4xl sm:text-6xl font-black font-heading text-white tracking-tight">
              Let’s find the right power configuration.
            </h2>
            <p className="text-[#A3ADA5] text-base max-w-xl mx-auto leading-relaxed">
              Speak directly with an ADB Labs energy specialist in Chennai to review load sizing and commercial availability.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/get-a-quote"
                className="bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-sm px-8 py-4 rounded-full transition shadow-[0_0_25px_rgba(163,255,53,0.3)] flex items-center gap-2 font-heading"
              >
                <span>Enquire Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+918310704488"
                className="bg-[#101C17] hover:bg-[#162720] text-white border border-white/15 font-semibold text-sm px-8 py-4 rounded-full transition"
              >
                <span>Call: +91 8310704488</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
