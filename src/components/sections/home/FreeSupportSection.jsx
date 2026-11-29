import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function FreeSupportSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200 bg-[#F8FAF9]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono uppercase tracking-widest text-[#16A34A] font-bold block mb-2">FREE INSTALLATION SUPPORT</span>
          <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#0B1310] tracking-tight">Direct Engineering &amp; Commissioning Support</h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Plan before you deploy. Complimentary site load profiling and live engineering guidance after delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#F4F7F5] border border-slate-200 p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold font-heading text-[#0B1310]">On-Site Load Assessment</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our hardware engineers profile your peak surge loads, PV array sizing, and enclosure placement before commissioning.
            </p>
            <Link to="/get-a-quote" className="inline-flex items-center gap-2 text-[#16A34A] text-sm font-bold hover:underline">
              <span>Request Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="rounded-3xl bg-[#F4F7F5] border border-slate-200 p-6 sm:p-8 space-y-4">
            <h3 className="text-lg font-bold font-heading text-[#0B1310]">Official Live Installation Support</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Direct engineering quotation, scheduled commissioning, and real-time technical support from our Chennai R&amp;D lab.
            </p>
            <div className="text-xs text-slate-500 space-y-1">
              <div>Email: engineering@adblabs.in</div>
              <div>Call: +91 8310704488</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}