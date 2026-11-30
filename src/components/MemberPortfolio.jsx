import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  ArrowRight, 
  ArrowUpRight,
  Download,
  Mail, 
  Phone,
  MapPin, 
  ShieldCheck, 
  Briefcase, 
  Cpu, 
  Award, 
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Zap,
  BadgeCheck,
  Layers,
  Terminal,
  Wrench,
  BarChart3,
  Bot,
  Copy,
  Check,
  QrCode,
  FileText,
  Sparkles,
  Search,
  Target,
  PenTool,
  Code2,
  Rocket,
  Monitor,
  MousePointer2,
  Box,
  Globe,
  Users,
  Trophy,
  Lightbulb,
  X
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/teamData';

function LinkedInIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.67 1.67 0 1 0 0-3.34 1.67 1.67 0 0 0 0 3.34m1.39 9.74v-8.37H5.07v8.37h2.78Z" />
    </svg>
  );
}

function GitHubIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

// Helper to generate the authoritative Job Title watermark running behind the subject (matching official Canva ID cards & user instructions)
function getHeroJobTitle(member) {
  const map = {
    'ADB-446-001': 'CHIEF EXECUTIVE OFFICER', // Canva ID: CEO
    'ADB-446-002': 'CHIEF MARKETING OFFICER', // Canva ID: CMO
    'ADB-446-003': 'MANAGING DIRECTOR', // Canva ID: MD
    'ADB-446-004': 'IOT ENGINEER', // Canva ID: IoT Engineer
    'ADB-446-005': 'HARDWARE ENGINEER', // Canva ID: Hardware Engineer
    'ADB-446-006': 'COMMUNITY MANAGER', // Canva ID: Community Manager
    'ADB-446-007': 'INTERNS', // Canva ID & User: INTERNS
    'ADB-446-008': 'INTERNS', // Canva ID: INTERN
    'ADB-446-009': 'INTERNS', // Canva ID & User: INTERNS
    'ADB-446-010': 'INTERNS', // Canva ID & User: INTERNS
    'ADB-446-011': 'INTERNS', // Canva ID & User: INTERNS
    'ADB-446-012': 'INTERNS', // Canva ID & User: INTERNS
    'ADB-446-013': 'CAD DESIGNER' // Canva ID: CAD Designer
  };

  if (member?.id && map[member.id]) return map[member.id];
  return (member?.role || 'INTERNS').replace(/\(.*?\)/g, '').trim().toUpperCase();
}

// Capability Icon Helper (Dark Greyish Style)
function getCapabilityIcon(iconName) {
  const colorClass = "text-zinc-200";

  switch (iconName) {
    case 'PenTool':
    case 'Cpu': return <PenTool className={`w-5 h-5 ${colorClass}`} />;
    case 'Monitor':
    case 'Bot': return <Monitor className={`w-5 h-5 ${colorClass}`} />;
    case 'Sparkles':
    case 'Zap': return <Sparkles className={`w-5 h-5 ${colorClass}`} />;
    case 'MousePointer2':
    case 'Layers': return <MousePointer2 className={`w-5 h-5 ${colorClass}`} />;
    case 'Box':
    case 'Wrench': return <Box className={`w-5 h-5 ${colorClass}`} />;
    case 'BarChart3': return <BarChart3 className={`w-5 h-5 ${colorClass}`} />;
    case 'ShieldCheck': return <ShieldCheck className={`w-5 h-5 ${colorClass}`} />;
    case 'Terminal': return <Terminal className={`w-5 h-5 ${colorClass}`} />;
    case 'Award': return <Award className={`w-5 h-5 ${colorClass}`} />;
    default: return <Cpu className={`w-5 h-5 ${colorClass}`} />;
  }
}

// Visual Mockup for Projects (Unified Dark Greyish Industrial Style)
function ProjectMockup({ index }) {
  if (index === 0) {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between relative overflow-hidden border-b bg-[#0C0C0E] border-white/[0.08]">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-zinc-400" />
            <div className="w-2 h-2 rounded-full bg-white/20" />
            <div className="w-2 h-2 rounded-full bg-white/20" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400">
            01 // PLATFORM
          </span>
        </div>
        <div className="my-2 space-y-2">
          <div className="text-xl font-bold font-mono text-white tracking-tight">
            54.4V // 16S LFP
          </div>
          <div className="h-12 flex items-end gap-1.5 pt-2">
            {[40, 65, 30, 85, 55, 95, 70, 45, 90, 60, 100, 75].map((h, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm transition-colors bg-zinc-700/80 hover:bg-zinc-400"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
          <span>ADB BMS TELEMETRY</span>
          <span className="text-zinc-300">CAN-BUS ACTIVE</span>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="w-full h-full p-4 flex flex-col justify-between relative overflow-hidden border-b bg-[#0C0C0E] border-white/[0.08]">
        <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
          <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">ADB-OS // ROS2</span>
          <div className="flex items-center gap-2 text-[9px] font-mono text-zinc-500">
            <span>NODES</span>
            <span>SLAM</span>
            <span>MQTT</span>
          </div>
        </div>
        <div className="my-2 flex items-center justify-center relative">
          <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-tr from-zinc-700 via-zinc-400 to-zinc-900 shadow-[inset_0_0_20px_rgba(255,255,255,0.25)]">
            <div className="w-10 h-10 rounded-full bg-[#0C0C0E]" />
          </div>
        </div>
        <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
          <span>EDGE TELEMETRY</span>
          <span className="text-zinc-300">REAL-TIME SYNC</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full p-4 flex flex-col justify-between relative overflow-hidden border-b bg-[#0C0C0E] border-white/[0.08]">
      <div className="flex items-center justify-between border-b border-white/[0.06] pb-2">
        <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">COMPANION APP</span>
        <span className="w-2 h-2 rounded-full bg-zinc-400" />
      </div>
      <div className="my-1 mx-auto w-24 h-24 rounded-2xl p-2 flex flex-col items-center justify-center relative shadow-lg bg-[#141417] border border-zinc-700">
        <div className="w-14 h-14 rounded-full border-2 flex items-center justify-center border-zinc-700 border-t-zinc-200">
          <span className="text-xs font-mono font-bold text-white">
            72%
          </span>
        </div>
        <span className="text-[8px] font-mono text-zinc-400 mt-1">TELEMETRY</span>
      </div>
      <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500">
        <span>MOBILE INTERFACE</span>
        <span className="text-zinc-300">IOT CORE</span>
      </div>
    </div>
  );
}

export default function MemberPortfolio({ employeeCode, member: propMember, onBack, onSelectMember }) {
  const [copied, setCopied] = useState(false);
  const [showBarcodeModal, setShowBarcodeModal] = useState(false);

  // Find member index
  const currentIndex = TEAM_MEMBERS.findIndex(
    (m) => m.id.toLowerCase() === (employeeCode || '').toLowerCase()
  );

  const member = propMember || (currentIndex !== -1 ? TEAM_MEMBERS[currentIndex] : null);

  const prevMember = currentIndex > 0 
    ? TEAM_MEMBERS[currentIndex - 1] 
    : TEAM_MEMBERS[TEAM_MEMBERS.length - 1];

  const nextMember = currentIndex < TEAM_MEMBERS.length - 1 
    ? TEAM_MEMBERS[currentIndex + 1] 
    : TEAM_MEMBERS[0];

  // Unified Dark Greyish architectural style across all member profiles
  const handleCopyLink = () => {
    const url = window.location.href;
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!member) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-24 bg-site-grid text-white">
        <div className="max-w-md w-full bg-[#121215] border border-zinc-800 rounded-3xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-zinc-300">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-widest block mb-1">
            404 // Identity Record Not Found
          </span>
          <h2 className="text-2xl font-bold text-white mb-2">Employee ID Invalid</h2>
          <p className="text-sm text-zinc-400 mb-6">
            No active portfolio found matching identifier <code className="text-white bg-[#080809] px-2 py-0.5 rounded font-mono">{employeeCode}</code>.
          </p>
          <button
            onClick={onBack}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-wider transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse All Team Portfolios</span>
          </button>
        </div>
      </div>
    );
  }

  // Compute authoritative Job Title for the watermark behind subject
  const heroJobTitle = getHeroJobTitle(member);

  return (
    <div className="min-h-screen pt-4 pb-24 relative overflow-x-hidden transition-colors duration-500 font-body-portfolio bg-site-grid text-zinc-200 selection:bg-zinc-300 selection:text-black">
      
      {/* Dark Greyish Ambient Atmosphere */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-white/[0.025] rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-[35%] left-[-100px] w-[550px] h-[550px] bg-zinc-500/[0.04] rounded-full blur-[220px] pointer-events-none" />
      <div className="absolute bottom-[15%] right-[-50px] w-[600px] h-[600px] bg-zinc-800/20 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ======================================================== */}
        {/* TOP EDITORIAL NAV / CONTROLS                             */}
        {/* ======================================================== */}
        <header className="flex flex-col sm:flex-row items-center justify-between py-6 border-b border-white/[0.08] mb-8 gap-4">
          
          {/* Logo & ID */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => window.location.href = '/'}
              className="hover:opacity-80 transition-opacity flex items-center focus:outline-none"
            >
              <img 
                src="/images/adblabs_logo.png" 
                alt="ADB LABS" 
                className="h-5 sm:h-6 w-auto object-contain" 
              />
            </button>
            <span className="text-zinc-600">/</span>
            <span className="text-xs font-mono uppercase tracking-widest font-semibold text-zinc-300">
              {member.id}
            </span>
            <span className="text-zinc-600">•</span>
            <span className="text-xs text-zinc-400 hidden md:inline">
              {member.name}
            </span>
          </div>

          {/* Engineering Division Badge */}
          <div className="hidden md:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121215] border border-zinc-800 text-[11px] font-mono text-zinc-300 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
            <span>{member.department}</span>
          </div>

          {/* Member Switcher & Contact Pill */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => onSelectMember && onSelectMember(prevMember.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 text-xs font-mono transition-all"
              title={`Previous: ${prevMember.name}`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{prevMember.name.split(' ')[0]}</span>
            </button>

            <button
              onClick={() => onSelectMember && onSelectMember(nextMember.id)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/10 text-zinc-400 hover:text-white border border-white/10 text-xs font-mono transition-all"
              title={`Next: ${nextMember.name}`}
            >
              <span className="hidden lg:inline">{nextMember.name.split(' ')[0]}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <a
              href="#contact-section"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-md ml-1 bg-white hover:bg-zinc-200 text-black"
            >
              <span>LET'S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </a>
          </div>

        </header>

        {/* ======================================================== */}
        {/* HERO SECTION - OUTSIDE ANY BOUNDING BOX!                 */}
        {/* 1. Job Title runs horizontally behind the person's image */}
        {/* 2. Free-standing cutout centered in the middle           */}
        {/* 3. Flanked by editorial bio/signature (left) & quote (rt)*/}
        {/* 4. Person's Name is placed DIRECTLY BELOW subject image  */}
        {/* ======================================================== */}
        <section className="relative pt-4 pb-16 sm:pb-20 overflow-visible">
          
          {/* GIANT HORIZONTAL JOB TITLE BEHIND SUBJECT (Centered across background) */}
          <div className="absolute top-2 sm:top-4 lg:top-8 left-0 right-0 w-full flex justify-center select-none pointer-events-none z-0 overflow-hidden px-2 sm:px-4">
            <h2 className={`font-anton uppercase tracking-tight text-center leading-none break-words sm:whitespace-nowrap max-w-full drop-shadow-2xl ${
              heroJobTitle.length <= 10
                ? 'text-[14vw] sm:text-[13vw] lg:text-[12rem] text-zinc-300/[0.18] drop-shadow-[0_0_40px_rgba(255,255,255,0.06)]'
                : heroJobTitle.length <= 18
                  ? 'text-[10vw] sm:text-[9.5vw] lg:text-[8rem] xl:text-[9.5rem] text-zinc-300/[0.16] drop-shadow-[0_0_40px_rgba(255,255,255,0.06)]'
                  : 'text-[7vw] sm:text-[6.5vw] lg:text-[5.5rem] xl:text-[6.8rem] text-zinc-400/[0.15] drop-shadow-[0_0_40px_rgba(255,255,255,0.05)]'
            }`}>
              {heroJobTitle}
            </h2>
          </div>

          {/* MAIN HERO STAGE: Left Bio/Signature + Center Cutout + Right Philosophy */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end relative z-10 pt-12 sm:pt-16">
            
            {/* Left Column: Script greeting, Role Tag, Bio, and Signature */}
            <div className="lg:col-span-3 flex flex-col justify-end order-2 lg:order-1 pb-4 sm:pb-8">
              
              <div className="font-oswald font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] mb-2 text-zinc-400">
                HARDWARE &amp; SYSTEMS
              </div>

              {/* Handwritten Script Accent */}
              <span className="font-script text-3xl sm:text-4xl -rotate-3 mb-4 sm:mb-5 leading-snug inline-block origin-left select-none text-zinc-300">
                Hello, I'm
              </span>

              {/* Bio Summary Paragraph */}
              <p className="font-body-portfolio text-xs sm:text-sm text-zinc-400 font-normal leading-relaxed mb-6">
                {member.bio}
              </p>

              {/* Signature Accent */}
              <div className="pt-2 border-t border-white/[0.08]">
                <div className="font-script text-2xl sm:text-3xl text-zinc-200 mb-0.5 select-none">
                  {member.name}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                  {member.division || 'ADB LABS CREW'}
                </div>
              </div>

            </div>

            {/* Center Column: FREE-STANDING CUTOUT IMAGE */}
            <div className="lg:col-span-6 relative flex flex-col items-center justify-end order-1 lg:order-2 min-h-[440px] sm:min-h-[540px] lg:min-h-[620px]">
              
              {/* Centered Dark Greyish Halo Disc Behind Cutout */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[320px] sm:w-[440px] lg:w-[480px] h-[320px] sm:h-[440px] lg:h-[480px] rounded-full bg-gradient-to-tr from-[#0B0B0D] via-[#1C1C21] to-[#0A0A0C] border border-zinc-700/40 shadow-[0_0_120px_rgba(255,255,255,0.06)] pointer-events-none z-0" />
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[360px] sm:w-[500px] lg:w-[540px] h-[360px] sm:h-[500px] lg:h-[540px] rounded-full border border-zinc-800/60 pointer-events-none z-0" />

              {/* The Cutout Image (Outside any box) */}
              <div className="relative z-20 flex flex-col items-center">
                {member.image ? (
                  <div className="relative">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="h-[460px] sm:h-[540px] lg:h-[620px] w-auto max-w-full object-contain filter drop-shadow-[0_25px_50px_rgba(0,0,0,0.95)] select-none pointer-events-none transition-transform duration-500 hover:scale-[1.02]"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />

                    {/* Gradient fade at bottom so subject blends seamlessly into black canvas */}
                    <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none z-30 bg-gradient-to-t from-[#050506] via-[#050506]/60 to-transparent" />
                  </div>
                ) : (
                  <div className="w-64 sm:w-72 h-80 sm:h-96 rounded-3xl border flex flex-col items-center justify-center text-center p-6 z-20 bg-[#121215] border-zinc-800">
                    <div className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-extrabold text-white mb-4 bg-zinc-800 border border-zinc-700">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-lg font-bold text-white">{member.name}</span>
                    <span className="text-xs text-zinc-400 font-mono mt-1">{member.role}</span>
                  </div>
                )}
              </div>

            </div>

            {/* Right Column: Engineering Philosophy, Location & Availability */}
            <div className="lg:col-span-3 flex flex-col justify-end text-left lg:text-right order-3 pb-4 sm:pb-8">
              
              <div className="font-oswald font-bold text-xs uppercase tracking-widest text-zinc-300 mb-2">
                DESIGN THAT INSPIRES. CODE THAT PERFORMS.
              </div>

              {/* Philosophy Quote */}
              <p className="font-body-portfolio text-xs text-zinc-400 italic leading-relaxed mb-6">
                "{member.quote || "Building bold, uncompromising hardware engineered for the toughest real-world challenges."}"
              </p>

              {/* Location & Availability Badge */}
              <div className="space-y-2 pt-2 border-t border-white/[0.08]">
                <div className="text-[11px] font-mono text-zinc-400 flex items-center lg:justify-end gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                  <span>{member.location || 'Chennai, India'}</span>
                </div>
                <div className="text-xs font-bold tracking-wider uppercase font-mono text-zinc-300">
                  AVAILABLE FOR R&amp;D ↗
                </div>
              </div>

            </div>

          </div>

          {/* ======================================================== */}
          {/* PERSON'S NAME & ACTIONS - OVERLAYING BOTTOM OF CUTOUT    */}
          {/* ======================================================== */}
          <div className="mt-6 lg:-mt-28 text-center relative z-30 px-2 pointer-events-auto">
            
            {/* Person's Name in Anton with dramatic contrast drop-shadow */}
            <h1 className="font-anton text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-[6.8rem] uppercase text-white tracking-wide leading-none mb-3 select-none drop-shadow-[0_12px_35px_rgba(0,0,0,0.95)]">
              {member.name}
            </h1>

            {/* Role / Headline (Oswald Bold) */}
            <div className="font-oswald font-bold text-xs sm:text-sm md:text-base tracking-[0.2em] uppercase mb-6 flex items-center justify-center gap-2 flex-wrap drop-shadow-md text-zinc-300">
              <span>{member.role}</span>
              {member.department && (
                <>
                  <span className="text-zinc-600">//</span>
                  <span className="text-zinc-400 font-normal">{member.department}</span>
                </>
              )}
            </div>

            {/* Centered Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#featured-work"
                className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer bg-white hover:bg-zinc-200 text-black shadow-[0_0_30px_rgba(255,255,255,0.16)]"
              >
                <span>VIEW MY WORK</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              {member.resumeUrl && (
                <a
                  href={member.resumeUrl}
                  download={`${member.name.replace(/\s+/g, '_')}_Resume.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md bg-[#121215] hover:bg-[#1A1A1E] text-zinc-300 hover:text-white border border-zinc-700/80 hover:border-zinc-500"
                >
                  <Download className="w-4 h-4 text-zinc-400" />
                  <span>DOWNLOAD RESUME</span>
                </a>
              )}
            </div>

          </div>

        </section>

        {/* ======================================================== */}
        {/* STATS ROW                                                */}
        {/* ======================================================== */}
        <section className="mb-24 rounded-2xl sm:rounded-3xl backdrop-blur-xl p-6 sm:p-8 shadow-xl bg-[#121215]/95 border border-zinc-800 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-zinc-800">
            {(member.stats || [
              { label: 'YEARS EXPERIENCE', value: '6+' },
              { label: 'PROJECTS COMPLETED', value: '40+' },
              { label: 'HAPPY CLIENTS', value: '18+' },
              { label: 'COUNTRIES WORKED WITH', value: '12' }
            ]).map((st, idx) => (
              <div 
                key={idx} 
                className={`p-3 sm:p-6 text-center min-w-0 ${idx > 0 && idx % 2 === 0 ? 'border-t md:border-t-0' : ''}`}
              >
                <div className="inline-flex items-center justify-center gap-1.5 sm:gap-2 mb-2 max-w-full">
                  <div className="font-bebas text-3xl sm:text-5xl lg:text-6xl tracking-wide leading-none break-words text-white">
                    {st.value}
                  </div>
                </div>
                <div className="font-oswald font-bold text-[11px] sm:text-xs uppercase tracking-widest text-zinc-400">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* FEATURED PROJECTS (3 Horizontal Cards Grid)              */}
        {/* ======================================================== */}
        <section id="featured-work" className="mb-24 scroll-mt-24">
          <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b border-white/[0.08]">
            <h2 className="font-oswald font-bold text-sm uppercase tracking-[0.2em] text-zinc-400">
              FEATURED WORK
            </h2>
            <a 
              href="#contact-section"
              className="font-oswald font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors text-zinc-400 hover:text-white"
            >
              <span>EXPLORE ALL PROJECTS</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(member.featuredProjects || [
              { title: 'Veloce Bikes', tag: 'E-COMMERCE PLATFORM', desc: 'Crafting responsive, high-speed interactive commercial interfaces.' },
              { title: 'Woodcraft Furniture', tag: 'ARCHITECTURE & WEB', desc: 'Modern minimal product catalog with 3D product viewports.' },
              { title: 'Urbanic Editorial', tag: 'MAGAZINE & LIFESTYLE', desc: 'Editorial typography layout with interactive content feeds.' }
            ]).map((proj, pIdx) => (
              <div 
                key={pIdx}
                className="rounded-2xl transition-all duration-300 group flex flex-col justify-between overflow-hidden shadow-lg hover:-translate-y-1.5 bg-[#121215]/95 border border-zinc-800 hover:border-zinc-600 hover:shadow-[0_4px_25px_rgba(0,0,0,0.5)]"
              >
                <div>
                  {/* Mockup Preview Header */}
                  <div className="h-48 w-full relative overflow-hidden bg-[#0C0C0E]">
                    <ProjectMockup index={pIdx} />
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="text-xs font-mono uppercase tracking-wider mb-2 font-semibold text-zinc-400">
                      <span className="font-bebas text-base">0{pIdx + 1}</span> // {proj.tag}
                    </div>

                    <h3 className="font-oswald font-bold text-xl text-white mb-2 group-hover:text-zinc-200 transition-colors">
                      {proj.title}
                    </h3>

                    <p className="font-body-portfolio text-xs sm:text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {proj.desc}
                    </p>
                  </div>
                </div>

                {/* Circular Arrow Button */}
                <div className="p-6 pt-0 flex justify-end">
                  <div className="w-9 h-9 rounded-full border flex items-center justify-center transition-all bg-[#18181C] border-zinc-700 group-hover:border-white group-hover:bg-white text-zinc-300 group-hover:text-black">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* CORE CAPABILITIES + TOOLS & CERTIFICATIONS               */}
        {/* ======================================================== */}
        <section id="core-capabilities" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-24 scroll-mt-24">
          
          {/* Left: CORE CAPABILITIES */}
          <div className="lg:col-span-7">
            <div className="mb-8 pb-3 border-b border-white/[0.08]">
              <h2 className="font-oswald font-bold text-sm uppercase tracking-[0.2em] text-zinc-400">
                CORE CAPABILITIES
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {(member.capabilities || [
                { title: 'SYSTEM ARCHITECTURE', desc: 'Designing scalable hardware and software platforms for real-world loads.', icon: 'Cpu' },
                { title: 'HARDWARE ENGINEERING', desc: 'End-to-end schematic capture, enclosure durability, and testing.', icon: 'Box' },
                { title: 'FIRMWARE & TELEMETRY', desc: 'Deterministic CAN-bus communication and low-latency control loops.', icon: 'Terminal' },
                { title: 'R&D VALIDATION', desc: 'Stress testing, thermal profiling, and reliable field commissioning.', icon: 'ShieldCheck' }
              ]).map((cap, cIdx) => (
                <div key={cIdx} className="space-y-2 p-2">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 bg-[#141417] border border-zinc-800">
                    {getCapabilityIcon(cap.icon)}
                  </div>
                  <h3 className="font-oswald font-bold text-sm uppercase tracking-wider text-white">
                    {cap.title}
                  </h3>
                  <p className="font-body-portfolio text-xs text-zinc-400 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: TOOLS & TECH + CERTIFICATIONS */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="mb-6 pb-3 border-b border-white/[0.08]">
                <h3 className="font-oswald font-bold text-sm uppercase tracking-[0.2em] text-zinc-400">
                  TOOLS &amp; TECHNOLOGIES
                </h3>
              </div>
              <div className="p-6 rounded-2xl bg-[#121215]/95 border border-zinc-800 shadow-md">
                <div className="grid grid-cols-2 gap-4">
                  {(
                    (member.techStack && Object.values(member.techStack).flat()) ||
                    member.skills ||
                    ['SolidWorks', 'ROS2', 'Python', 'C++', 'KiCad', 'CAN-FD', 'Embedded C', 'MATLAB']
                  ).slice(0, 8).map((tool, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2.5 py-1 text-xs text-zinc-300">
                      <div className="w-2 h-2 rounded-full bg-zinc-400" />
                      <span className="font-medium text-white font-mono">{tool}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="mb-6 pb-3 border-b border-white/[0.08]">
                <h3 className="font-oswald font-bold text-sm uppercase tracking-[0.2em] text-zinc-400">
                  CERTIFICATIONS &amp; EDUCATION
                </h3>
              </div>
              <div className="p-6 rounded-2xl space-y-4 bg-[#121215]/95 border border-zinc-800 shadow-md">
                {(member.education || [
                  { degree: 'B.E. / B.Tech Engineering', institution: 'ADB Labs Research Fellow', period: '2026' }
                ]).map((edu, eduIdx) => (
                  <div key={eduIdx} className="flex items-start gap-3.5 pb-3 border-b border-white/[0.05] last:border-b-0 last:pb-0">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 bg-zinc-800/80 border border-zinc-700 text-zinc-300">
                      <Award className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-oswald font-bold text-sm text-white leading-snug">
                        {edu.degree}
                      </h4>
                      <p className="text-[11px] text-zinc-400 mt-0.5 font-mono">
                        {edu.institution} <span className="text-zinc-600">•</span> {edu.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </section>

        {/* ======================================================== */}
        {/* ENGINEERING WORKFLOW (Horizontal sequence)               */}
        {/* ======================================================== */}
        <section className="mb-16 sm:mb-24 rounded-2xl sm:rounded-3xl p-6 sm:p-8 bg-[#121215]/95 border border-zinc-800 shadow-md">
          <div className="mb-6 pb-4 border-b border-white/[0.08]">
            <h2 className="font-oswald font-bold text-sm uppercase tracking-[0.2em] text-zinc-400">
              ENGINEERING WORKFLOW
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { num: '01', title: 'ARCHITECTURE', desc: 'Defining power budgets, bus topologies, and system constraints.', icon: Search },
              { num: '02', title: 'SCHEMATICS & CAD', desc: 'Designing multi-layer PCBs, thermal enclosures, and harnesses.', icon: Target },
              { num: '03', title: 'FIRMWARE / ROS2', desc: 'Implementing deterministic RTOS, CAN-FD, and perception stacks.', icon: Code2 },
              { num: '04', title: 'BENCH VALIDATION', desc: 'Oscilloscope load testing, thermal profiling, and fault injection.', icon: PenTool },
              { num: '05', title: 'FIELD DEPLOYMENT', desc: 'Commissioning ruggedized hardware for real-world operation.', icon: Rocket }
            ].map((step, sIdx) => {
              const StepIcon = step.icon;
              return (
                <div key={sIdx} className="space-y-2">
                  <div className="font-oswald font-bold text-xs uppercase tracking-widest text-zinc-400">
                    <span className="font-bebas text-sm">{step.num}</span> // {step.title}
                  </div>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center my-2 bg-zinc-800/80 border border-zinc-700 text-zinc-300">
                    <StepIcon className="w-4 h-4" />
                  </div>
                  <p className="font-body-portfolio text-xs text-zinc-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ======================================================== */}
        {/* FOOTER CTA BANNER (Dark Greyish Style)                   */}
        {/* ======================================================== */}
        <section id="contact-section" className="rounded-3xl border p-8 sm:p-12 relative overflow-hidden shadow-2xl bg-gradient-to-r from-[#0E0E10] via-[#151518] to-[#0E0E10] border-zinc-800 shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Headline (Anton) */}
            <div className="lg:col-span-5">
              <h2 className="font-anton text-4xl sm:text-5xl uppercase tracking-normal text-white leading-[0.95]">
                BUILD WITH ADB LABS
              </h2>
            </div>

            {/* Middle: Blurb + Pill Button */}
            <div className="lg:col-span-3 flex flex-col items-start lg:items-center">
              <p className="font-body-portfolio text-xs text-zinc-400 mb-3 text-left lg:text-center">
                ADB Labs R&amp;D Division — Engineering off-grid power, firmware, and robotics.
              </p>
              {member.socials?.email && (
                <a
                  href={`mailto:${member.socials.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all shadow-lg bg-white hover:bg-zinc-200 text-black shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                >
                  <span>LET'S WORK TOGETHER</span>
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              )}
            </div>

            {/* Right: Contact details */}
            <div className="lg:col-span-4 space-y-2.5 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l lg:pl-8 text-xs font-mono border-zinc-800">
              {member.socials?.email && (
                <a 
                  href={`mailto:${member.socials.email}`}
                  className="flex items-center gap-2.5 text-zinc-300 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                  <span className="truncate">{member.socials.email}</span>
                </a>
              )}

              <div className="flex items-center gap-2.5 text-zinc-400">
                <Phone className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                <span>+91 83107 04488</span>
              </div>

              <div className="flex items-center gap-2.5 text-zinc-400">
                <MapPin className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                <span>{member.location || 'Sholinganallur, Chennai'}</span>
              </div>

              <div className="flex items-center gap-2.5 text-zinc-400">
                <Globe className="w-3.5 h-3.5 shrink-0 text-zinc-400" />
                <span>www.adblabs.in</span>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Social Icons Row */}
          <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 border-zinc-800">
            <div>
              © 2026 {member.name}. All Rights Reserved.
            </div>

            <div className="flex items-center gap-4">
              <span>LET'S CONNECT</span>
              {member.socials?.linkedin && (
                <a 
                  href={member.socials.linkedin} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
              )}
              {member.socials?.github && (
                <a 
                  href={member.socials.github} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
              )}
              <button 
                onClick={() => setShowBarcodeModal(true)} 
                className="hover:text-white transition-colors"
                title="View ID Badge"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>
          </div>

        </section>

      </div>

      {/* ======================================================== */}
      {/* SCANNABLE ID BADGE MODAL                                 */}
      {/* ======================================================== */}
      <AnimatePresence>
        {showBarcodeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setShowBarcodeModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#121215] border border-zinc-700 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-center relative shadow-2xl"
            >
              <button
                onClick={() => setShowBarcodeModal(false)}
                className="absolute top-4 right-4 text-zinc-400 hover:text-white p-1 rounded-lg bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white">
                <QrCode className="w-6 h-6" />
              </div>

              <h3 className="font-oswald font-bold text-xl text-white mb-1">
                Official ADB Labs ID
              </h3>
              <p className="text-xs text-zinc-400 mb-6 font-mono">
                {member.name} // {member.id}
              </p>

              {/* ID Card Mockup inside Modal */}
              <div className="bg-[#08080A] border border-white/10 rounded-2xl p-4 mb-6 text-left">
                <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                  <span className="font-bold text-white tracking-widest text-xs">ADB LABS</span>
                  <span className="text-[10px] font-mono text-zinc-400">SECURITY VERIFIED</span>
                </div>
                <div className="flex items-center gap-3 mb-3">
                  {member.image && (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-14 h-14 object-cover object-top rounded-lg bg-zinc-800"
                    />
                  )}
                  <div>
                    <div className="text-sm font-bold text-white">{member.name}</div>
                    <div className="text-xs font-mono text-zinc-300">{member.role}</div>
                    <div className="text-[10px] text-zinc-500 font-mono mt-0.5">{member.id}</div>
                  </div>
                </div>

                {/* Scannable Barcode Strip */}
                <div className="bg-white p-2 rounded flex flex-col items-center justify-center">
                  <div className="w-full h-8 flex items-center justify-between px-1">
                    {[3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7, 9, 3, 2, 3, 8, 4, 6, 2, 6, 4, 3, 3, 8, 3, 2, 7, 9, 5].map((w, i) => (
                      <div 
                        key={i} 
                        className="bg-black h-full" 
                        style={{ width: `${w * 1.5}px` }} 
                      />
                    ))}
                  </div>
                  <span className="text-[9px] font-mono text-black font-bold tracking-widest mt-1">
                    *{member.id}*
                  </span>
                </div>
              </div>

              <button
                onClick={() => setShowBarcodeModal(false)}
                className="w-full py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Close ID Badge
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
