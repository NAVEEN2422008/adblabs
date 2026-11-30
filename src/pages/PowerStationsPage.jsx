import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Battery, 
  Sun, 
  ArrowRight, 
  ShieldCheck 
} from 'lucide-react';
import BannerSlideshow from '../components/BannerSlideshow';
import ModularStackingSimulator from '../components/ModularStackingSimulator';

export default function PowerStationsPage() {
  const powerLineup = [
    {
      id: 'ps1-16kwh-quotation',
      name: 'ADB Labs PS1 16.1 kWh Off-Grid System',
      tier: 'ENTERPRISE OFF-GRID QUOTATION',
      capacity: '16.1 kWh (51.4V 314Ah)',
      output: '3.0 kW PS1 Inverter',
      charger: '51.4V, 50A Smart Charger',
      warranty: '5-Year Warranty',
      image: '/images/products/ps1_16kwh_offgrid.jpg',
      desc: 'Flagship turnkey off-grid power stack featuring a 51.4V 314Ah (16.1 kWh) smart touchscreen battery with mobile telemetry, 3 kW PS1 inverter, and 50A industrial fast charger. Client Launch Price: ₹2,80,000 (MRP ₹3,50,000).',
      status: '5-Year Comprehensive Warranty'
    },
    {
      id: 'ps1-dual-shop2',
      name: 'ADB Labs PS2 Expanded Tower (Shop 2)',
      tier: 'HEAVY COMMERCIAL SOLAR PILOT',
      capacity: '12.288 kWh Dual Stack',
      output: '3.0 kW Continuous (6 kW Surge)',
      charger: '2.88 kWp (4x 720W Solar)',
      warranty: '39.5 Hrs Chiller Run',
      image: '/images/ps1_dual_stack_titan.jpg',
      desc: 'Expanded 2-tier tower pairing master PS1 with an additional 6.144 kWh battery pack and four 720W bifacial solar panels. Validated in Besant Nagar commercial pilot. Launch Price: ₹2,99,900.',
      status: 'Besant Nagar Coastal Validated'
    },
    {
      id: 'ps1-standard-shop1',
      name: 'ADB Labs PS1 Commercial Unit (Shop 1)',
      tier: 'COMMERCIAL KIOSK CORE',
      capacity: '6.144 kWh (51.2V 120Ah)',
      output: '3.0 kW Continuous (6 kW Surge)',
      charger: '1.44 kWp (2x 720W Solar)',
      warranty: '19.7 Hrs Chiller Run',
      image: '/images/products/ps1_studio_official.jpg',
      desc: 'Standalone all-in-one commercial power station with automotive LiFePO₄ cells, pure sine inverter, and integrated MPPT. Built for waffle stalls, juice counters, and food kiosks. Launch Price: ₹1,99,900.',
      status: 'Ready for Commercial Allocation'
    },
    {
      id: 'residential-1152',
      name: 'ADB Smart Power Station (Residential)',
      tier: 'HOME & OUTDOOR EDITION',
      capacity: '1,152 Wh LiFePO₄ (14.8V)',
      output: '1500W Continuous (3000W Peak)',
      charger: '200W Solar / AC / 12V Car',
      warranty: '3,000+ Cycles · 13.5 kg',
      image: '/images/products/adb_residential_1152wh.jpg',
      desc: 'Engineered in India for homes & creators: keeps refrigerators (5–6 hrs), TVs (8–9 hrs), Wi-Fi routers (80–90 hrs), fans, and emergency EV scooter top-up running silently through every power cut.',
      status: '1-Year Comprehensive Warranty'
    },
    {
      id: 'godown-512',
      name: 'ADB Smart Backup Station (Godown)',
      tier: 'RETAIL & WAREHOUSE EDITION',
      capacity: '512 Wh LiFePO₄ (12.8V)',
      output: '500W Continuous (1000W Peak)',
      charger: '230V SMPS / 200W Solar',
      warranty: '3,000+ Cycles · Instant UPS',
      image: '/images/products/adb_godown_512wh.jpg',
      desc: 'No downtime, no lost sales. Engineered for retail stores, pharmacies, godowns, and offices—powering CCTV (10–12 hrs), billing POS systems (6–8 hrs), desktop PCs, and Wi-Fi routers.',
      status: '1-Year Comprehensive Warranty'
    },
    {
      id: 'ps-1000w-poster-card',
      name: 'ADB Portable 1000W All-Terrain Unit',
      tier: 'FIELD & CREATOR SERIES',
      capacity: '1,024 Wh Large Capacity',
      output: '1000W Pure Sine Power',
      charger: '100W USB-C + 12V + AC',
      warranty: 'Aluminum Compact (210×420×250mm)',
      image: '/images/products/banner_ps_1000w.jpg',
      desc: 'Power Anywhere. Live More. Premium brushed aluminum build with smart cooling airflow, multi-layer safety protection, intelligent runtime LCD, and zero-emission field autonomy.',
      status: 'Field, Drone & Camping Ready'
    }
  ];

  return (
    <div className="bg-[#050B0A] text-[#F5F7F2] min-h-screen selection:bg-[#A3FF35] selection:text-black">
      
      {/* Hero with Right-to-Left Product Banner Slideshow */}
      <section className="relative pt-16 sm:pt-20 pb-16 px-4 sm:px-6 lg:px-8 border-b border-white/10 text-center overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-[#A3FF35]/10 rounded-full blur-[150px] pointer-events-none -z-10" />

        <div className="max-w-6xl mx-auto space-y-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block">
            PORTABLE ENERGY HARDWARE // ADB LABS
          </span>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading text-white tracking-tight">
            Power Without <span className="text-[#A3FF35]">Boundaries.</span>
          </h1>
          <p className="text-[#A3ADA5] text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            From 512 Wh retail UPS units and 1,024–1,152 Wh residential stations up to 16.1 kWh commercial off-grid installations — engineered for continuous Indian operating demands.
          </p>
          <div className="pt-2 pb-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/power-stations/adb-ps1"
              className="bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-sm px-8 py-3.5 rounded-full transition shadow-[0_0_25px_rgba(163,255,53,0.3)] flex items-center gap-2 font-heading"
            >
              <span>Explore Flagship PS1</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/get-a-quote"
              className="bg-[#101C17] hover:bg-[#162720] text-white border border-white/15 font-semibold text-sm px-8 py-3.5 rounded-full transition"
            >
              <span>Calculate Load Sizing</span>
            </Link>
          </div>

          {/* Right-to-Left Slideshow Matching Home Page */}
          <div className="pt-4">
            <BannerSlideshow />
          </div>
        </div>
      </section>

      {/* Modular Power Configurations (Official Quotation & Brochure Lineup) */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#091310]">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              BROCHURES &amp; QUOTATION LINEUP
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Modular Power <span className="text-[#A3FF35]">Configurations.</span>
            </h2>
            <p className="text-[#A3ADA5] text-sm sm:text-base mt-3">
              Complete ADB Labs product portfolio — spanning retail godown backup, residential smart stations, and heavy commercial off-grid solar systems.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {powerLineup.map((prod) => (
              <motion.div
                key={prod.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45 }}
                className="p-6 sm:p-7 rounded-3xl bg-[#101C17] border border-white/10 hover:border-[#A3FF35]/40 flex flex-col justify-between text-left relative overflow-hidden shadow-2xl transition group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#A3FF35] bg-[#A3FF35]/10 px-2.5 py-1 rounded-full border border-[#A3FF35]/30 font-bold">
                      {prod.tier}
                    </span>
                    <span className="text-[10px] font-mono text-[#A3ADA5]">
                      {prod.status}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white group-hover:text-[#A3FF35] transition">
                    {prod.name}
                  </h3>

                  <p className="text-[#A3ADA5] text-xs mt-2.5 leading-relaxed">
                    {prod.desc}
                  </p>

                  {/* Product Visual */}
                  <div className="my-5 aspect-[16/10] rounded-2xl overflow-hidden bg-[#050B0A] border border-white/10 flex items-center justify-center p-2">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-500 rounded-xl"
                      loading="lazy"
                    />
                  </div>

                  {/* Spec Matrix */}
                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-white/10 font-mono text-[11px]">
                    <div>
                      <div className="text-[9px] text-[#68776D] uppercase">CAPACITY</div>
                      <div className="text-xs font-bold text-white mt-0.5">{prod.capacity}</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-[#68776D] uppercase">OUTPUT</div>
                      <div className="text-xs font-bold text-[#A3FF35] mt-0.5">{prod.output}</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-[#68776D] uppercase">CHARGING / SOLAR</div>
                      <div className="text-xs font-bold text-white mt-0.5">{prod.charger}</div>
                    </div>
                    <div>
                      <div className="text-[9px] text-[#68776D] uppercase">LIFESPAN / RUN</div>
                      <div className="text-xs font-bold text-[#A3FF35] mt-0.5">{prod.warranty}</div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-2 flex items-center justify-between gap-3">
                  <Link
                    to="/power-stations/adb-ps1"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A3FF35] hover:text-white transition font-heading"
                  >
                    <span>Tech Breakdown</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    to="/get-a-quote"
                    className="bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-4 py-2 rounded-full transition font-heading shadow"
                  >
                    <span>Enquire</span>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Interactive Stacking Simulator */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-white/10 bg-[#050B0A]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              HARDWARE CONFIGURATOR
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-white tracking-tight">
              Build Your Modular Energy Stack.
            </h2>
            <p className="text-[#A3ADA5] text-sm sm:text-base mt-3">
              Compare GoDown 512Wh, Residential 1152Wh, PS1 Single 6.144 kWh, PS2 Dual 12.288 kWh, and PS1 16.1 kWh Off-Grid configurations.
            </p>
          </div>

          <ModularStackingSimulator />
        </div>
      </section>

      {/* Technical Applications */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#091310]">
        <div className="max-w-6xl mx-auto text-left">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white mb-10">
            Portable Energy Use Cases
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#101C17] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#050B0A] border border-white/10 flex items-center justify-center text-[#A3FF35]">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white">Commercial Retail &amp; Stalls</h3>
              <p className="text-xs text-[#A3ADA5] leading-relaxed">
                Run deep freezers, waffle irons, blenders, billing POS terminals, and CCTV cameras silently without generator emissions.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#101C17] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#050B0A] border border-white/10 flex items-center justify-center text-[#A3FF35]">
                <Sun className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white">Off-Grid Coastal Deployments</h3>
              <p className="text-xs text-[#A3ADA5] leading-relaxed">
                Marine salt-spray sealed aluminum alloy unibody engineered to thrive in humid coastal beach environments.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#101C17] border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#050B0A] border border-white/10 flex items-center justify-center text-[#A3FF35]">
                <Battery className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold font-heading text-white">Home &amp; Robotics Power</h3>
              <p className="text-xs text-[#A3ADA5] leading-relaxed">
                Sub-15ms residential UPS backup (including emergency EV scooter top-up) plus DC field charging for ORZO robotics platforms.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
