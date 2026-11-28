import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Battery, 
  Cpu, 
  FolderGit2, 
  GraduationCap, 
  Info, 
  Phone, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronDown 
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Energy Solutions', path: '/energy-solutions' },
    { label: 'Power Stations', path: '/power-stations' },
    { label: 'Projects', path: '/projects' },
    { label: 'Robotics & R&D', path: '/robotics-rd' },
    { label: 'Internship', path: '/internship' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'px-4 pt-3' : 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80'}`}>
      <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14 px-5 rounded-full bg-white/95 backdrop-blur-2xl border border-slate-200 shadow-[0_8px_30px_rgba(0,0,0,0.08)]' : 'h-18 px-4 sm:px-6 lg:px-8'}`}>
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#16A34A] to-[#15803D] p-[1.5px] shadow-[0_4px_14px_rgba(22,163,74,0.25)]">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
              <span className="font-heading font-extrabold text-[#16A34A] text-sm tracking-tight">
                ADB
              </span>
            </div>
          </div>
          <div className="flex flex-col min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-heading font-extrabold text-base sm:text-lg tracking-tight text-[#0B1310] transition whitespace-nowrap">
                <span className="text-[#16A34A]">ADB</span> LABS
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse shrink-0"></span>
            </div>
            <span className="text-[8px] sm:text-[9px] font-mono tracking-wider sm:tracking-widest text-slate-500 uppercase -mt-0.5 whitespace-nowrap">
              ENERGY · ROBOTICS · R&amp;D
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6 text-xs font-medium text-slate-600">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`group relative py-2 transition hover:text-[#0B1310] ${
                  isActive ? 'text-[#0B1310] font-bold' : ''
                } ${link.highlight ? 'text-[#16A34A] font-semibold' : ''}`}
              >
                <span>{link.label}</span>
                {/* center-out hover underline */}
                <span className="absolute -bottom-1 left-1/2 h-[2px] w-full -translate-x-1/2 scale-x-0 bg-[#16A34A]/70 transition-transform duration-300 origin-center group-hover:scale-x-100" />
                {isActive && (
                  <motion.div
                    layoutId="desktopNavUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#16A34A] shadow-[0_0_8px_rgba(22,163,74,0.4)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Action Button: Get a Quote */}
        <div className="flex items-center gap-3">
          <Link
            to="/get-a-quote"
            className="bg-[#16A34A] hover:bg-[#15803D] text-white font-extrabold text-xs px-3.5 sm:px-5 py-2.5 rounded-full transition shadow-[0_4px_16px_rgba(22,163,74,0.28)] flex items-center gap-1.5 sm:gap-2 group font-heading whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">Start an Enquiry</span>
            <span className="sm:hidden">Enquire</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition shrink-0" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-slate-100 border border-slate-200 text-[#0B1310] hover:bg-slate-200 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#16A34A]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer (Phone / Tablet) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 72px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="xl:hidden fixed top-18 left-0 right-0 bg-white/95 backdrop-blur-3xl border-b border-slate-200 px-6 py-8 overflow-y-auto flex flex-col justify-between shadow-2xl"
          >
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-4 px-2">
                <span className="text-[#16A34A] font-bold">ADB</span> LABS SYSTEM DIRECTORY
              </div>

              {[
                { label: 'Home', path: '/', icon: Zap },
                { label: 'Energy Solutions', path: '/energy-solutions', icon: Battery },
                { label: 'Power Stations', path: '/power-stations', icon: Zap },
                { label: 'ADB PS1 Product Page', path: '/power-stations/adb-ps1', icon: Zap, highlight: true },
                { label: 'Projects & Case Studies', path: '/projects', icon: FolderGit2 },
                { label: 'Besant Nagar Case Study', path: '/projects/besant-nagar-off-grid-system', icon: FolderGit2 },
                { label: 'Robotics & R&D', path: '/robotics-rd', icon: Cpu },
                { label: 'Robotics & AI Internship', path: '/internship', icon: GraduationCap },
                { label: 'About ADB Labs', path: '/about', icon: Info },
                { label: 'Contact', path: '/contact', icon: Phone },
                { label: 'Smart Enquiry System', path: '/get-a-quote', icon: ArrowRight, cta: true }
              ].map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-between p-3.5 rounded-2xl transition font-medium text-sm ${
                      isActive 
                        ? 'bg-[#16A34A]/10 text-[#16A34A] font-bold border border-[#16A34A]/30' 
                        : item.cta
                        ? 'bg-[#16A34A] text-white font-extrabold mt-3'
                        : 'text-slate-600 hover:text-[#0B1310] hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#16A34A]' : item.cta ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]"></span>}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Footer Drawer Support */}
            <div className="mt-8 pt-6 border-t border-slate-200 space-y-3">
              <a
                href="tel:+918310704488"
                className="w-full bg-slate-100 border border-slate-200 text-[#0B1310] font-semibold text-xs py-3 rounded-full flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#16A34A]" />
                <span>Call Engineering: +91 8310704488</span>
              </a>
              <div className="text-[10px] font-mono text-center text-slate-500">
                CHENNAI, TAMIL NADU · REAL-WORLD R&amp;D
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
