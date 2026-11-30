import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';
import PS1ProductViewer from '../components/product/PS1ProductViewer';
import ItelHardwareExplorer from '../components/ItelHardwareExplorer';
import BannerSlideshow from '../components/BannerSlideshow';
import CleanWaveformComparison from '../components/CleanWaveformComparison';
import RuntimeCalculator from '../components/RuntimeCalculator';

export default function PS1ProductPage() {
  const [openFaq, setOpenFaq] = useState(null);

  const specCategories = [
    {
      name: 'Battery System & Chemistry',
      specs: [
        { label: 'Nominal Core Capacity', value: '6.144 kWh (51.2V 120Ah) · Up to 16.1 kWh' },
        { label: 'Expanded Dual-Stack Capacity', value: '12.288 kWh (via DC coupling bus)' },
        { label: 'Cell Chemistry', value: 'Automotive-grade LiFePO₄ (Lithium Iron Phosphate)' },
        { label: 'Cycle Life', value: '3,500+ full cycles to 80% initial capacity (>10 years)' },
        { label: 'Safe Depth of Discharge (DoD)', value: '90% continuous usable capacity' },
        { label: 'Battery Management System', value: 'Active CAN-bus BMS with micro-second cell balancing' },
        { label: 'Thermal Protection Limits', value: '-10°C to +55°C operating threshold' }
      ]
    },
    {
      name: 'Inverter & AC Output Power',
      specs: [
        { label: 'Continuous AC Power', value: '3,000 Watts (3.0 kW)' },
        { label: 'Peak Inrush Surge Power', value: '6,000 Watts (6.0 kW surge buffer)' },
        { label: 'Waveform Geometry', value: 'Pure Sine Wave (Total Harmonic Distortion THD < 1.4%)' },
        { label: 'Output Nominal Voltage', value: '230 V AC ±1% solid regulation' },
        { label: 'Frequency Stability', value: '50.0 Hz crystal-synchronized' },
        { label: 'Automatic Transfer Speed', value: '< 15 ms seamless UPS automatic switchover' }
      ]
    },
    {
      name: 'Solar & Grid Ingestion Charging',
      specs: [
        { label: 'Maximum Solar PV Input', value: '2,880 Wp (Dual MPPT controllers)' },
        { label: 'Solar Voltage Input Range', value: '12 V – 150 V DC wide tracking' },
        { label: 'Full Solar Recharge Duration', value: '~2.5 to 3.5 hours under peak tropical sunshine' },
        { label: 'Grid / AC Charging Input', value: '230 V AC, 16A fast-charge (or 51.4V 50A option)' },
        { label: 'Concurrent Solar + Grid Mode', value: 'Yes, intelligent hybrid priority routing' }
      ]
    },
    {
      name: 'Chassis, Dimensions & Mechanics',
      specs: [
        { label: 'Chassis Construction', value: 'High-strength aluminum alloy structural unibody' },
        { label: 'Mobility System', value: '4x 360° locking heavy-duty industrial caster base' },
        { label: 'Caster Load Rating', value: '350 kg dynamic rated capacity' },
        { label: 'Marine Corrosion Resistance', value: 'Salt-spray resistant gaskets & sealed vent paths' },
        { label: 'Lifting & Transport Handles', value: 'Flush-recessed ergonomic aluminum grip handles' },
        { label: 'Expansion Coupling', value: 'Quick-latch CAN-linked high-amp DC bus port' }
      ]
    }
  ];

  const faqs = [
    {
      q: 'Can the ADB Labs PS1 start a commercial deep freezer or high-surge waffle iron?',
      a: 'Yes. With a 3.0 kW continuous rating and a massive 6.0 kW instant inrush surge capacity, the PS1 effortlessly absorbs the heavy inductive motor-start currents from commercial waffle irons (1.5kW), deep freezer compressors (up to 1.6kW surge), blenders, and air conditioners without voltage sags or brownouts.'
    },
    {
      q: 'How does the modular expansion bus work to reach 12.288 kWh or 16.1 kWh?',
      a: 'The PS1 features a rear high-amp DC bus coupling port. A secondary 6.144 kWh expansion module (or our 51.4V 314Ah 16.1 kWh bank) links directly via integrated CAN-bus communication. The dual BMS units automatically synchronize cell states and multiply continuous runtime without any external inverter or rewiring.'
    },
    {
      q: 'What solar panels are recommended for daylight stall operation?',
      a: 'We recommend paired 720W bifacial solar panels (2 panels for 1.44 kWp on Shop 1 Single Unit, or 4 panels for 2.88 kWp on Shop 2 Dual Stack). In Chennai coastal conditions, 2.88 kWp generates 12–14 kWh of clean solar electricity per day, providing 100% daytime autonomous operation plus full night reserve charging.'
    },
    {
      q: 'Is the PS1 safe for indoor placement and food stalls?',
      a: 'Completely safe. Unlike diesel generators that emit toxic nitrogen oxides, carbon monoxide, and soot, the PS1 uses sealed automotive LiFePO₄ chemistry that emits 0 grams of CO₂ and operates at whisper-quiet levels (< 30 dB). It can be placed directly underneath dining counters or inside retail kiosks.'
    },
    {
      q: 'What is the expected lifespan of the battery cells?',
      a: 'The automotive LiFePO₄ prismatic cells are rated for over 3,500 full charge-discharge cycles down to 80% remaining capacity. For a commercial food stall cycling once per day, this represents over 10 years of reliable daily service before significant degradation.'
    }
  ];

  return (
    <div className="bg-site-grid text-[#F5F7F2] min-h-screen selection:bg-[#A3FF35] selection:text-black">
      
      {/* SECTION 1: CINEMATIC PRODUCT HERO & BANNER SLIDESHOW */}
      <section className="relative pt-16 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b border-white/10 text-center overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-b from-[#A3FF35]/12 via-[#141417]/30 to-transparent rounded-full blur-[160px] pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#141417] border border-white/15 text-xs font-mono text-[#A3FF35] tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-[#A3FF35] animate-ping"></span>
            <span>FLAGSHIP PORTABLE POWER STATION</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black font-heading text-white tracking-tight leading-[0.98]">
            ADB LABS <span className="text-[#A3FF35]">PS1</span>
          </h1>

          <p className="text-xl sm:text-3xl font-heading text-zinc-400 max-w-3xl mx-auto font-light">
            Portable Power. <span className="text-white font-medium">Engineered for Possibility.</span>
          </p>

          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            3.0 kW pure sine inverter, 6.144 kWh automotive LiFePO₄ prismatic core, dual 12V–150V MPPT solar tracking, and modular expansion up to 16.1 kWh.
          </p>

          <div className="pt-2 pb-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/get-a-quote"
              className="bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-sm px-8 py-4 rounded-full transition shadow-[0_0_30px_rgba(163,255,53,0.3)] flex items-center gap-2 font-heading"
            >
              <span>Enquire Direct</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#specs"
              className="bg-[#141417] hover:bg-[#1E1E22] text-white border border-white/15 font-semibold text-sm px-8 py-4 rounded-full transition"
            >
              <span>Request Specifications</span>
            </a>
          </div>

          {/* Right-to-Left Product Poster Banner Slideshow (with 1000W poster & PS1 renders) */}
          <div className="pt-4">
            <BannerSlideshow />
          </div>
        </div>
      </section>

      {/* SECTION 2: INTERACTIVE 3D & 5-ANGLE PRODUCT VIEWER */}
      <section id="cad" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0E0E10]/85">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              PRECISION HARDWARE INSPECTION
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Interactive Product Exploration.
            </h2>
            <p className="text-zinc-400 text-base mt-3">
              Switch between 5-angle photographic CAD views and live interactive Three.js 3D WebGL orbit canvas.
            </p>
          </div>

          <PS1ProductViewer />
        </div>
      </section>

      {/* SECTION 3: HARDWARE SUBSYSTEM ANATOMY + WAVEFORM COMPARISON */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-site-grid">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              ENGINEERING ANATOMY
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Modular Subsystem Architecture.
            </h2>
          </div>

          <ItelHardwareExplorer />
          <CleanWaveformComparison />
        </div>
      </section>

      {/* SECTION 4: LOAD CALCULATION TOOL */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#0E0E10]/85">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              DYNAMIC AUTONOMY ESTIMATOR
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Calculate Your Operational Autonomy.
            </h2>
            <p className="text-zinc-400 text-base mt-3">
              Toggle specific commercial appliance loads or select presets to view real-world hours for Single (6.1 kWh) vs Dual Stack (12.3 kWh).
            </p>
          </div>

          <RuntimeCalculator />
        </div>
      </section>

      {/* SECTION 5: COMPLETE TECHNICAL SPECIFICATION MATRIX */}
      <section id="specs" className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-site-grid">
        <div className="max-w-6xl mx-auto">
          <div className="text-left max-w-3xl mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              ENGINEERING DATASHEET
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Technical Specifications.
            </h2>
            <p className="text-zinc-400 text-base mt-2">
              All electrical ratings and chemical attributes reflect verified specifications from ADB Labs engineering documentation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {specCategories.map((cat, idx) => (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-[#141417] border border-white/10 text-left space-y-4 shadow-xl"
              >
                <div className="flex items-center gap-3 pb-3 border-b border-white/10">
                  <div className="w-2 h-2 rounded-full bg-[#A3FF35]"></div>
                  <h3 className="font-heading font-bold text-lg text-white">
                    {cat.name}
                  </h3>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  {cat.specs.map((s, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:justify-between py-1.5 border-b border-white/5 gap-1">
                      <span className="text-zinc-400 font-normal">{s.label}</span>
                      <span className="text-white font-semibold sm:text-right">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: FREQUENTLY ASKED QUESTIONS & FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#0E0E10]/85">
        <div className="max-w-4xl mx-auto text-left space-y-16">
          <div>
            <div className="text-center mb-12">
              <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
                TECHNICAL CLARIFICATIONS
              </span>
              <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
                Frequently Asked Questions.
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-[#141417] border border-white/10 overflow-hidden transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-heading font-bold text-base text-white hover:text-[#A3FF35] transition"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown className={`w-5 h-5 flex-shrink-0 text-[#A3FF35] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-sm text-zinc-400 leading-relaxed border-t border-white/10 pt-4">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 text-center space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block">
              READY FOR DEPLOYMENT AUDIT
            </span>
            <h2 className="text-4xl sm:text-6xl font-black font-heading text-white tracking-tight">
              Let’s find the right power configuration.
            </h2>
            <p className="text-zinc-400 text-base max-w-xl mx-auto">
              Speak directly with an ADB Labs commercial energy specialist in Chennai to review load sizing and hardware availability.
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
                className="bg-[#141417] hover:bg-[#1E1E22] text-white border border-white/15 font-semibold text-sm px-8 py-4 rounded-full transition"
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
