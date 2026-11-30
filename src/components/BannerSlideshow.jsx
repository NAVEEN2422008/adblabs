import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const PRODUCT_BANNERS = [
  {
    id: 'ps1-commercial-flagship',
    badge: 'FLAGSHIP COMMERCIAL · PS1 SERIES',
    title: 'ADB LABS PS1 Power Station',
    subtitle: 'All-in-one commercial pure sine inverter + automotive LiFePO₄ system engineered for continuous Indian retail & solar duty cycles.',
    image: '/images/products/ps1_studio_official.jpg',
    specs: [
      { label: 'Capacity', value: '6.144 kWh LFP' },
      { label: 'AC Output', value: '3.0 kW (6 kW Surge)' },
      { label: 'Solar Input', value: '2× 720W (1.44 kWp)' },
      { label: 'Launch Price', value: '₹1,99,900' }
    ],
    ctaText: 'Explore ADB PS1',
    ctaLink: '/power-stations/adb-ps1'
  },
  {
    id: 'ps1-16kwh-offgrid',
    badge: 'OFF-GRID SYSTEM · 16.1 kWh + 50A CHARGER',
    title: 'ADB PS1 16.1 kWh Off-Grid Package',
    subtitle: '51.4V 314Ah touchscreen LFP battery paired with the 3 kW PS1 inverter and 51.4V 50A intelligent industrial charger.',
    image: '/images/products/ps1_16kwh_offgrid.jpg',
    specs: [
      { label: 'Battery Bank', value: '16.1 kWh (314 Ah)' },
      { label: 'Inverter', value: '3.0 kW PS1 Pure Sine' },
      { label: 'Charger', value: '51.4V · 50A Included' },
      { label: 'Warranty', value: '5 Years Comprehensive' }
    ],
    ctaText: 'View Configuration',
    ctaLink: '/power-stations'
  },
  {
    id: 'ps-1000w-allterrain',
    badge: 'ALL-TERRAIN SERIES · 1000W / 1024Wh',
    title: 'Power Anywhere. Live More.',
    subtitle: 'Compact brushed aluminum field power station with smart cooling airflow, 100W USB-C PD, and < 1.5% THD pure sine AC.',
    image: '/images/products/adb_1000w_allterrain.jpg',
    specs: [
      { label: 'Capacity', value: '1,024 Wh LiFePO₄' },
      { label: 'AC Output', value: '1,000W Pure Sine' },
      { label: 'USB-C / DC', value: '100W PD + 12V 120W' },
      { label: 'Footprint', value: '420×210×250 mm' }
    ],
    ctaText: 'Explore Lineup',
    ctaLink: '/power-stations'
  },
  {
    id: 'residential-edition',
    badge: 'RESIDENTIAL EDITION · 1500W / 1152Wh',
    title: 'Power Cuts End. Comfort Doesn’t.',
    subtitle: 'Engineered in India for silent home backup—powering Wi-Fi, laptops, TVs, fans, refrigerators, and emergency EV scooter top-up.',
    image: '/images/products/adb_residential_1152wh.jpg',
    specs: [
      { label: 'Capacity', value: '1,152 Wh (14.8V)' },
      { label: 'Inverter', value: '1500W (3000W Peak)' },
      { label: 'Recharge', value: 'AC / Car / 200W Solar' },
      { label: 'Lifespan', value: '3,000+ Cycles · 13.5kg' }
    ],
    ctaText: 'Home Backup Specs',
    ctaLink: '/energy-solutions#backup'
  },
  {
    id: 'godown-edition',
    badge: 'GODOWN & RETAIL · 500W / 512Wh',
    title: 'Keep Your Business Running',
    subtitle: 'Zero downtime & zero restart hassles—instant UPS backup keeping billing POS, CCTV security, pharmacies, and warehouses online.',
    image: '/images/products/adb_godown_512wh.jpg',
    specs: [
      { label: 'Capacity', value: '512 Wh (12.8V LFP)' },
      { label: 'Inverter', value: '500W (1000W Peak)' },
      { label: 'POS / CCTV', value: 'Up to 8–12 Hrs Run' },
      { label: 'Switchover', value: 'Instant UPS Backup' }
    ],
    ctaText: 'Retail Backup Info',
    ctaLink: '/power-stations'
  },
  {
    id: 'modular-solar-stack',
    badge: 'MODULAR ECOSYSTEM · UP TO 2.88 kWp',
    title: 'Scalable Clean Energy Stack',
    subtitle: 'Plug-and-play DC battery expansion modules paired with coastal bifacial solar arrays for extended multi-day commercial autonomy.',
    image: '/images/products/pillar_modular_power.jpg',
    specs: [
      { label: 'Dual Tower', value: '12.288 kWh Total' },
      { label: 'Solar Array', value: '4× 720W (2.88 kWp)' },
      { label: 'Chiller Run', value: '39.5 Hrs Verified' },
      { label: 'Fuel Saved', value: '₹14,000+/mo Saved' }
    ],
    ctaText: 'Request Custom Quote',
    ctaLink: '/get-a-quote'
  }
];

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? '100%' : '-100%',
    opacity: 0.35,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (dir) => ({
    x: dir > 0 ? '-100%' : '100%',
    opacity: 0.35,
  }),
};

export default function BannerSlideshow({ banners = PRODUCT_BANNERS, compact = false, fullBleed = false }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = right-to-left (advancing forward)
  const [isPaused, setIsPaused] = useState(false);

  const count = banners.length;

  const nextSlide = useCallback(() => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % count);
  }, [count]);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goToSlide = (targetIdx) => {
    setDirection(targetIdx >= index ? 1 : -1);
    setIndex(targetIdx);
  };

  useEffect(() => {
    if (isPaused || reduced || count <= 1) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, reduced, count, nextSlide]);

  const prevIndex = (index - 1 + count) % count;
  const nextIndex = (index + 1) % count;
  const current = banners[index];
  const prevBanner = banners[prevIndex];
  const nextBanner = banners[nextIndex];

  if (fullBleed) {
    return (
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="ADB Labs Power Station Product Banners"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative w-full overflow-hidden bg-transparent pt-3 sm:pt-5 pb-4 select-none"
      >
        {/* 3-Panel Peek-a-Boo Image Strip: [Prev Peek] | [Compact Active 16:9] | [Next Peek] */}
        <div className="relative w-full overflow-hidden touch-pan-y">
          <div className="flex items-stretch justify-center gap-2.5 sm:gap-4 lg:gap-5 px-0">
            {/* Left Side Peek: Previous Slide */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label={`Previous slide: ${prevBanner.title}`}
              className="relative w-[10vw] sm:w-[15vw] lg:w-[19vw] xl:w-[22vw] shrink-0 rounded-r-xl sm:rounded-r-2xl overflow-hidden bg-[#0E0E10] border border-l-0 border-white/10 opacity-45 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-[#A3FF35] group"
            >
              <img
                src={prevBanner.image}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-right scale-[1.02] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#050506]/70 via-[#050506]/30 to-transparent pointer-events-none" />
            </button>

            {/* Center Active Slide: Compact Exact 16:9 Aspect Ratio (Whole Image Fits Comfortably in Viewport) */}
            <div className="relative w-[76vw] sm:w-[66vw] md:w-[60vw] lg:w-[56vw] max-w-[820px] shrink-0 aspect-[16/9] rounded-xl sm:rounded-2xl overflow-hidden bg-[#0C0C0E] border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
              <AnimatePresence initial={false} custom={direction} mode="popLayout">
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={reduced ? undefined : slideVariants}
                  initial={reduced ? { opacity: 0 } : 'enter'}
                  animate={reduced ? { opacity: 1 } : 'center'}
                  exit={reduced ? { opacity: 0 } : 'exit'}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -45) nextSlide();
                    else if (info.offset.x > 45) prevSlide();
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}: ${current.title}`}
                  className="absolute inset-0 w-full h-full bg-[#0C0C0E]"
                >
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover object-center"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  {/* Subtle Top-Left Pill Inside Active Frame */}
                  <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 z-10 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#A3FF35] bg-[#050506]/80 backdrop-blur-md border border-white/15 px-2.5 sm:px-3 py-1 rounded-full font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF35]" />
                      <span className="truncate max-w-[200px] sm:max-w-none">{current.badge}</span>
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Prev / Next Navigation Buttons */}
              <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2 sm:px-3 pointer-events-none z-20">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous slide"
                  className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#050506]/75 hover:bg-[#A3FF35] text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35] touch-manipulation"
                >
                  <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next slide"
                  className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#050506]/75 hover:bg-[#A3FF35] text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35] touch-manipulation"
                >
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>

            {/* Right Side Peek: Next Slide */}
            <button
              type="button"
              onClick={nextSlide}
              aria-label={`Next slide: ${nextBanner.title}`}
              className="relative w-[10vw] sm:w-[15vw] lg:w-[19vw] xl:w-[22vw] shrink-0 rounded-l-xl sm:rounded-l-2xl overflow-hidden bg-[#0E0E10] border border-r-0 border-white/10 opacity-45 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-[#A3FF35] group"
            >
              <img
                src={nextBanner.image}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover object-left scale-[1.02] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-l from-[#050506]/70 via-[#050506]/30 to-transparent pointer-events-none" />
            </button>
          </div>
        </div>

        {/* Active Slide Specs, Title & Controls Bar Below Center Image (Zero Text Covering Hardware!) */}
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-5">
          <div className="rounded-2xl bg-[#121215]/95 border border-white/10 p-4 sm:p-5 shadow-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-left">
              <div className="space-y-1.5 min-w-0 flex-1">
                {index === 0 ? (
                  <h1 className="text-xl sm:text-3xl font-black font-heading text-white leading-tight break-words">
                    {current.title}
                  </h1>
                ) : (
                  <h2 className="text-xl sm:text-3xl font-black font-heading text-white leading-tight break-words">
                    {current.title}
                  </h2>
                )}
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2">
                  {current.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Link
                  to={current.ctaLink}
                  className="inline-flex items-center gap-1.5 bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-5 py-2.5 rounded-full transition shadow-[0_0_20px_rgba(163,255,53,0.28)] font-heading whitespace-nowrap"
                >
                  <span>{current.ctaText}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/get-a-quote"
                  className="inline-flex items-center gap-1.5 bg-[#1A1A1E] hover:bg-zinc-800 text-white border border-white/15 font-semibold text-xs px-4 py-2.5 rounded-full transition whitespace-nowrap"
                >
                  <span>Request Quote</span>
                </Link>
              </div>
            </div>

            {current.specs && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mt-4 pt-3.5 border-t border-white/10 text-left">
                {current.specs.map((sp) => (
                  <div key={sp.label} className="rounded-xl bg-[#0B0B0D] border border-zinc-800/90 px-3 py-2 min-w-0">
                    <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 truncate">{sp.label}</div>
                    <div className="text-xs font-bold text-white mt-0.5 truncate">{sp.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Carousel Controls Row */}
            <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsPaused((p) => !p)}
                  aria-label={isPaused ? 'Play banner slideshow' : 'Pause banner slideshow'}
                  className="w-8 h-8 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-zinc-200 flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35]"
                >
                  {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                </button>
                <span className="text-[11px] font-mono text-zinc-400">
                  {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
                </span>
              </div>

              <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Choose a banner slide">
                {banners.map((b, i) => {
                  const active = i === index;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => goToSlide(i)}
                      aria-label={`Go to slide ${i + 1}: ${b.title}`}
                      aria-current={active ? 'true' : undefined}
                      className="p-2 -m-1 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#A3FF35] rounded-full touch-manipulation"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          active ? 'w-7 sm:w-8 bg-[#A3FF35] shadow-[0_0_10px_#A3FF35]' : 'w-2 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>

              <div className="hidden md:block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                Click Side Previews or Arrows
              </div>
            </div>
          </div>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          Showing slide {index + 1} of {count}: {current.title}
        </p>
      </div>
    );
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="ADB Labs Power Station Product Banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={
        fullBleed
          ? 'relative w-full overflow-hidden bg-[#050506] select-none'
          : 'relative w-full max-w-6xl mx-auto rounded-3xl overflow-hidden bg-[#0C0C0E] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.85)] select-none'
      }
    >
      {/* Full-Bleed Left-to-Right Sliding Editorial Stage */}
      <div
        className={`relative w-full overflow-hidden touch-pan-y bg-[#050506] ${
          fullBleed
            ? 'min-h-[540px] sm:min-h-[600px] lg:h-[78vh] lg:min-h-[540px] lg:max-h-[760px]'
            : compact
              ? 'min-h-[540px] sm:min-h-[520px] lg:min-h-[400px]'
              : 'min-h-[610px] sm:min-h-[600px] lg:min-h-[440px]'
        }`}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current.id}
            custom={direction}
            variants={reduced ? undefined : slideVariants}
            initial={reduced ? { opacity: 0 } : 'enter'}
            animate={reduced ? { opacity: 1 } : 'center'}
            exit={reduced ? { opacity: 0 } : 'exit'}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50) nextSlide();
              else if (info.offset.x > 50) prevSlide();
            }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${count}`}
            className="absolute inset-0 w-full h-full bg-[#050506]"
          >
            {fullBleed ? (
              <>
                {/* Full-Bleed Hardware Image Filling Left-to-Right Edge-to-Edge */}
                <img
                  src={current.image}
                  alt={current.title}
                  className="absolute inset-0 w-full h-full object-cover object-center sm:object-[68%_center]"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />

                {/* Greyish-Black Architectural Blend Overlays */}
                <div className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#050506]/95 via-[#050506]/65 to-black/10 pointer-events-none" />
                <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#050506] via-[#050506]/75 to-black/25 pointer-events-none" />

                {/* Left Editorial Typographic Overlay */}
                <div className="relative z-10 h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex items-end lg:items-center pb-8 lg:pb-0">
                  <div className="max-w-xl space-y-3 sm:space-y-4 text-left">
                    <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#A3FF35] bg-zinc-900/85 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF35]" />
                      {current.badge}
                    </span>

                    {index === 0 ? (
                      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading text-white leading-[1.03] tracking-tight drop-shadow-[0_6px_25px_rgba(0,0,0,0.85)]">
                        {current.title}
                      </h1>
                    ) : (
                      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black font-heading text-white leading-[1.03] tracking-tight drop-shadow-[0_6px_25px_rgba(0,0,0,0.85)]">
                        {current.title}
                      </h2>
                    )}

                    <p className="text-xs sm:text-sm lg:text-base text-zinc-300 leading-relaxed max-w-lg line-clamp-2 sm:line-clamp-3">
                      {current.subtitle}
                    </p>

                    {current.specs && (
                      <div className="grid grid-cols-2 gap-2 pt-1 max-w-md">
                        {current.specs.map((sp) => (
                          <div key={sp.label} className="rounded-xl bg-zinc-900/80 backdrop-blur-md border border-white/10 px-3 py-2">
                            <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-400">{sp.label}</div>
                            <div className="text-xs font-bold text-white mt-0.5 truncate">{sp.value}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        to={current.ctaLink}
                        className="inline-flex items-center gap-1.5 bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs sm:text-sm px-6 py-3 rounded-full transition shadow-[0_0_25px_rgba(163,255,53,0.3)] font-heading"
                      >
                        <span>{current.ctaText}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <Link
                        to="/get-a-quote"
                        className="inline-flex items-center gap-1.5 bg-zinc-900/85 hover:bg-zinc-800 text-white border border-white/15 backdrop-blur-md font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition"
                      >
                        <span>Request Quote</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="w-full h-full grid grid-cols-1 lg:grid-cols-12 items-stretch">
                {/* Left Info & Brochure Specs Panel */}
                <div className="lg:col-span-5 order-2 lg:order-1 p-5 sm:p-8 lg:pl-14 lg:pr-6 flex flex-col justify-center text-left z-10 bg-[#050506]">
                  <div className="space-y-3 sm:space-y-4">
                    <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-[#A3FF35] bg-[#141417] border border-white/15 px-3 py-1 rounded-full font-bold">
                      {current.badge}
                    </span>

                    <h3 className="text-xl sm:text-3xl font-black font-heading text-white leading-tight">
                      {current.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-2 sm:line-clamp-3">
                      {current.subtitle}
                    </p>

                    {current.specs && (
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {current.specs.map((sp) => (
                          <div key={sp.label} className="rounded-xl bg-[#121215] border border-zinc-800 px-3 py-2">
                            <div className="text-[9px] font-mono uppercase tracking-wider text-zinc-500">{sp.label}</div>
                            <div className="text-xs font-bold text-[#F5F7F2] mt-0.5 truncate">{sp.value}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-1">
                      <Link
                        to={current.ctaLink}
                        className="inline-flex items-center gap-1.5 bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-5 py-2.5 rounded-full transition shadow-[0_0_20px_rgba(163,255,53,0.28)] font-heading"
                      >
                        <span>{current.ctaText}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Right Full-Bleed 16:9 Hardware Showcase Viewport */}
                <div className="lg:col-span-7 order-1 lg:order-2 relative aspect-[16/9] lg:aspect-auto w-full h-full overflow-hidden bg-[#050506]">
                  <img
                    src={current.image}
                    alt={current.title}
                    className="w-full h-full object-cover object-center"
                    loading={index === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                  />
                  {/* Subtle Edge Feathers Blending Cleanly into Dark Stage */}
                  <div className="hidden lg:block absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050506] to-transparent pointer-events-none" />
                  <div className="lg:hidden absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#050506] to-transparent pointer-events-none" />
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Left / Right Navigation Overlay Buttons */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-2.5 sm:px-4 pointer-events-none z-20">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="pointer-events-auto w-11 h-11 rounded-full bg-zinc-900/80 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35] touch-manipulation"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="pointer-events-auto w-11 h-11 rounded-full bg-zinc-900/80 hover:bg-white text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35] touch-manipulation"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Carousel Footer Bar: Controls + Progress Markers */}
      <div className="bg-[#0B0B0D]/95 border-t border-white/10">
        <div className={`${fullBleed ? 'max-w-7xl mx-auto px-4 sm:px-8' : 'px-4 sm:px-6'} py-3 flex items-center justify-between gap-4`}>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Play banner slideshow' : 'Pause banner slideshow'}
              className="w-9 h-9 rounded-full bg-zinc-900 hover:bg-zinc-800 border border-white/15 text-zinc-200 flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35]"
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>
            <span className="text-[11px] font-mono text-zinc-400">
              {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          {/* Slide Marker Dots */}
          <nav className="flex items-center gap-2" aria-label="Choose a banner slide">
            {banners.map((b, i) => {
              const active = i === index;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => goToSlide(i)}
                  aria-label={`Go to slide ${i + 1}: ${b.title}`}
                  aria-current={active ? 'true' : undefined}
                  className="p-2 -m-1 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#A3FF35] rounded-full touch-manipulation"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      active ? 'w-8 bg-[#A3FF35] shadow-[0_0_10px_#A3FF35]' : 'w-2.5 bg-white/25 hover:bg-white/50'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          <div className="hidden sm:block text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
            Swipe or Click to Browse
          </div>
        </div>
      </div>

      {/* Screen Reader Status */}
      <p className="sr-only" role="status" aria-live="polite">
        Showing slide {index + 1} of {count}: {current.title}
      </p>
    </div>
  );
}
