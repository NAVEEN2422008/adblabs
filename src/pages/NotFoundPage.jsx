import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, Home, Zap } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="bg-white text-[#0B1310] min-h-[85vh] flex items-center justify-center px-4 selection:bg-[#16A34A] selection:text-white">
      <div className="max-w-2xl mx-auto text-center space-y-6">
        
        {/* Error Code Pill */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F4F7F5] border border-slate-200 text-xs text-[#16A34A] font-mono">
          <AlertTriangle className="w-3.5 h-3.5" />
          <span>ERROR // 404_BUS_OFFLINE</span>
        </div>

        {/* Big Code */}
        <h1 className="text-7xl sm:text-9xl font-black font-heading text-[#0B1310] tracking-tighter">
          4<span className="text-[#16A34A]">0</span>4
        </h1>

        {/* Message */}
        <h2 className="text-2xl sm:text-3xl font-bold font-heading text-[#0B1310]">
          Circuit Not Found.
        </h2>
        <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
          The requested engineering coordinate does not exist or has been relocated to another subsystem.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            to="/"
            className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs px-6 py-3 rounded-full transition shadow-[0_0_20px_rgba(22,163,74,0.25)] flex items-center gap-2 group font-heading"
          >
            <Home className="w-4 h-4" />
            <span>Return to Main Platform</span>
          </Link>
          <Link
            to="/power-stations/adb-ps1"
            className="bg-[#F4F7F5] hover:bg-[#EDF2EF] text-[#0B1310] border border-slate-200 px-6 py-3 rounded-full text-xs font-semibold transition flex items-center gap-2"
          >
            <span>Explore PS1 Hardware</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#16A34A]" />
          </Link>
        </div>

      </div>
    </div>
  );
}
