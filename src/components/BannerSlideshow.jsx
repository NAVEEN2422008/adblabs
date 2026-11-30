import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const PRODUCT_BANNERS = [
  {
    id: 'ps-1000w-poster',
    badge: 'OFFICIAL POSTER · 1000W / 1024Wh',
    title: 'Power Anywhere. Live More.',
    subtitle: '1000W Pure Sine Power · 1024Wh LiFePO₄ · Compact 420×210×250mm Aluminium Build',
    image: '/images/products/banner_ps_1000w.jpg',
    ctaText: 'Explore Lineup',
    ctaLink: '/power-stations',
    fit: 'contain'
  },
  {
    id: 'ps1-commercial-flagship',
    badge: 'FLAGSHIP COMMERCIAL · 3.0 kW / 6.144 kWh',
    title: 'ADB LABS PS1 Power Station',
    subtitle: '6.144 kWh Automotive LiFePO₄ · 3.0 kW Continuous (6 kW Surge) · Dual 12V–150V MPPT Solar',
    image: '/images/products/ps1_studio_official.jpg',
    ctaText: 'Explore ADB PS1',
    ctaLink: '/power-stations/adb-ps1',
    fit: 'cover'
  },
  {
    id: 'ps1-16kwh-offgrid',
    badge: 'OFF-GRID SYSTEM · 16.1 kWh + 50A CHARGER',
    title: 'ADB PS1 16.1 kWh Off-Grid Package',
    subtitle: '51.4V 314Ah Smart Battery + 3 kW PS1 Inverter + 50A Intelligent Charger · 5-Year Warranty',
    image: '/images/products/ps1_16kwh_offgrid.jpg',
    ctaText: 'View Configuration',
    ctaLink: '/power-stations',
    fit: 'contain'
  },
  {
    id: 'residential-edition',
    badge: 'RESIDENTIAL EDITION · 1500W / 1152Wh',
    title: 'Power Cuts End. Comfort Doesn’t.',
    subtitle: 'Silent indoor whole-room backup running fans, Wi-Fi, laptops, refrigerators & emergency EV top-up.',
    image: '/images/products/banner_residential_home.jpg',
    ctaText: 'Home Backup Specs',
    ctaLink: '/energy-solutions#backup',
    fit: 'cover'
  },
  {
    id: 'godown-edition',
    badge: 'GODOWN & RETAIL · 500W / 512Wh',
    title: 'Keep Your Business Running',
    subtitle: 'Uninterrupted backup for billing POS, CCTV security, pharmacy refrigeration & warehouse routers.',
    image: '/images/products/adb_godown_512wh.jpg',
    ctaText: 'Retail Backup Info',
    ctaLink: '/power-stations',
    fit: 'contain'
  },
  {
    id: 'modular-solar-stack',
    badge: 'MODULAR ECOSYSTEM · UP TO 2.88 kWp',
    title: 'Scalable Clean Energy Ecosystem',
    subtitle: 'Stackable high-density LFP battery racks paired with high-efficiency bifacial solar generation.',
    image: '/images/products/banner_solar_stack.jpg',
    ctaText: 'Request Custom Quote',
    ctaLink: '/get-a-quote',
    fit: 'cover'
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

export default function BannerSlideshow({ banners = PRODUCT_BANNERS, compact = false }) {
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

  const current = banners[index];

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="ADB Labs Power Station Product Banners"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full max-w-6xl mx-auto rounded-3xl overflow-hidden bg-[#091310] border border-white/15 shadow-[0_25px_60px_rgba(0,0,0,0.85)] select-none"
    >
      {/* Main Sliding Poster Stage */}
      <div className={`relative w-full overflow-hidden touch-pan-y ${compact ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[4/3] sm:aspect-[16/8.2]'}`}>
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
            className="absolute inset-0 w-full h-full bg-[#050B0A] flex items-center justify-center"
          >
            <img
              src={current.image}
              alt={current.title}
              className={`w-full h-full ${current.fit === 'contain' ? 'object-contain' : 'object-cover'} object-center`}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
            />

            {/* Bottom Gradient Legibility Scrim + Caption Banner */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050B0A] via-[#050B0A]/80 to-transparent pt-16 pb-5 sm:pb-7 px-5 sm:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
              <div className="space-y-1.5 max-w-2xl">
                <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-[#A3FF35] bg-[#101C17]/90 border border-[#A3FF35]/30 px-2.5 py-0.5 rounded-full font-bold">
                  {current.badge}
                </span>
                <h3 className="text-xl sm:text-3xl font-black font-heading text-white leading-tight drop-shadow">
                  {current.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#D1DCD4] line-clamp-2">
                  {current.subtitle}
                </p>
              </div>

              <Link
                to={current.ctaLink}
                className="self-start sm:self-end shrink-0 bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-5 py-2.5 rounded-full transition shadow-[0_0_20px_rgba(163,255,53,0.3)] flex items-center gap-1.5 font-heading"
              >
                <span>{current.ctaText}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Left / Right Navigation Overlay Buttons */}
        <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-3 sm:px-4 pointer-events-none z-20">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="pointer-events-auto w-11 h-11 rounded-full bg-[#050B0A]/75 hover:bg-[#A3FF35] text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35] touch-manipulation"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="pointer-events-auto w-11 h-11 rounded-full bg-[#050B0A]/75 hover:bg-[#A3FF35] text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35] touch-manipulation"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Carousel Footer Bar: Controls + Progress Markers */}
      <div className="bg-[#091310] border-t border-white/10 px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Play banner slideshow' : 'Pause banner slideshow'}
            className="w-9 h-9 rounded-full bg-[#101C17] hover:bg-white/10 border border-white/15 text-[#A3FF35] flex items-center justify-center transition focus-visible:outline-2 focus-visible:outline-[#A3FF35]"
          >
            {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          </button>
          <span className="text-[11px] font-mono text-[#A3ADA5]">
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

        <div className="hidden sm:block text-[10px] font-mono text-[#68776D] uppercase tracking-wider">
          Swipe or Click to Browse
        </div>
      </div>

      {/* Screen Reader Status */}
      <p className="sr-only" role="status" aria-live="polite">
        Showing slide {index + 1} of {count}: {current.title}
      </p>
    </div>
  );
}
