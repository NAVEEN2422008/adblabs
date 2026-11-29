import React from 'react';

const badges = [
  { title: 'IS / IEC 62619', desc: 'Industrial LiFePO₄ cell & pack safety architecture' },
  { title: 'IP65 Coastal', desc: 'Salt-mist & monsoon-sealed enclosure design' },
  { title: 'LiFePO₄', desc: 'Grade-A prismatic cells, 3,500+ cycles' },
  { title: '3.0 kW', desc: 'Pure sine inverter, <15 ms UPS transfer' },
  { title: '2.88 kWp', desc: 'Dual MPPT 12V–150V solar input' },
  { title: '90% DoD', desc: 'Continuous usable cycle capacity' },
];

export default function TrustBadgesSection() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-[#F8FAF9]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {badges.map((b) => (
            <div key={b.title} className="rounded-2xl bg-[#F4F7F5] border border-slate-200 p-4 text-center">
              <div className="text-sm font-black font-heading text-[#16A34A]">{b.title}</div>
              <div className="text-[10px] text-slate-500 mt-1 leading-tight">{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}