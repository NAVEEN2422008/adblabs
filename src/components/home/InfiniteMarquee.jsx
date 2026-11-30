import React from 'react';

const ITEMS = ['LiFePO4', 'Pure Sine Wave', 'Dual MPPT', 'Active BMS', 'Zero Diesel', 'Modular Expansion', 'CAN-Bus', 'Solar Harvest'];

export default function InfiniteMarquee() {
  const row = (reverse) => (
    <div
      className="flex overflow-hidden group"
      onMouseEnter={(e) => e.currentTarget.classList.add('paused')}
      onMouseLeave={(e) => e.currentTarget.classList.remove('paused')}
    >
      <div className={`flex gap-14 whitespace-nowrap py-3.5 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} group-[.paused]:[animation-play-state:paused]`}>
        {[...ITEMS, ...ITEMS].map((it, i) => (
          <span
            key={i}
            className="text-xl sm:text-3xl font-black font-heading text-white/20 hover:text-[#A3FF35] transition-colors tracking-tight"
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <div className="py-6 border-t border-white/10 bg-[#0E0E10]/85/80 overflow-hidden" aria-label="Key technical capabilities">
      {row(false)}
      {row(true)}
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          @keyframes marqueeRev { from { transform: translateX(-50%); } to { transform: translateX(0); } }
          .animate-marquee { animation: marquee 28s linear infinite; }
          .animate-marquee-rev { animation: marqueeRev 28s linear infinite; }
        }
      `}</style>
    </div>
  );
}
