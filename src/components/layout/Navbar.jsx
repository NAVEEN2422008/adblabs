import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Zap, 
  Battery, 
  Cpu, 
  FolderGit2, 
  Info, 
  Phone, 
  ArrowRight, 
  Menu, 
  X 
} from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Energy Solutions', path: '/energy-solutions' },
    { label: 'Power Stations', path: '/power-stations' },
    { label: 'ADB PS1', path: '/power-stations/adb-ps1', highlight: true },
    { label: 'Projects', path: '/projects' },
    { label: 'Robotics & R&D', path: '/robotics-rd' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'px-4 pt-3' : 'bg-[#050B0A]/90 backdrop-blur-xl border-b border-white/10'}`}>
      <div className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 ${scrolled ? 'h-14 px-5 rounded-full bg-[#091310]/95 backdrop-blur-2xl border border-white/15 shadow-[0_8px_30px_rgba(0,0,0,0.6)]' : 'h-18 px-4 sm:px-6 lg:px-8'}`}>
        
        {/* Official Wordmark Logo (No Standalone Icon) */}
        <Link to="/" className="flex items-center group focus:outline-none py-1" aria-label="ADB LABS Home">
          <img 
            src="/images/adblabs_logo.png" 
            alt="ADB LABS" 
            className="h-6 sm:h-7.5 w-auto object-contain hover:opacity-90 transition-opacity" 
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-6 text-xs font-medium text-[#A3ADA5]" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`group relative py-2 transition hover:text-white ${
                  isActive ? 'text-white font-bold' : ''
                } ${link.highlight && !isActive ? 'text-[#A3FF35] font-semibold' : ''}`}
              >
                <span>{link.label}</span>
                <span className="absolute -bottom-1 left-1/2 h-[2px] w-full -translate-x-1/2 scale-x-0 bg-[#A3FF35]/70 transition-transform duration-300 origin-center group-hover:scale-x-100" />
                {isActive && (
                  <motion.div
                    layoutId="desktopNavUnderline"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#A3FF35] shadow-[0_0_8px_rgba(163,255,53,0.6)]"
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
            className="bg-[#A3FF35] hover:bg-[#8ee827] text-black font-extrabold text-xs px-3.5 sm:px-5 py-2.5 rounded-full transition shadow-[0_4px_20px_rgba(163,255,53,0.28)] flex items-center gap-1.5 sm:gap-2 group font-heading whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline">Start an Enquiry</span>
            <span className="sm:hidden">Enquire</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition shrink-0" />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2.5 rounded-xl bg-[#101C17] border border-white/10 text-white hover:bg-white/10 transition"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#A3FF35]" /> : <Menu className="w-5 h-5" />}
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
            className="xl:hidden fixed top-18 left-0 right-0 bg-[#050B0A]/98 backdrop-blur-3xl border-b border-white/10 px-6 py-8 overflow-y-auto flex flex-col justify-between shadow-2xl"
          >
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#68776D] mb-4 px-2">
                <span className="text-[#A3FF35] font-bold">ADB</span> LABS SYSTEM DIRECTORY
              </div>

              {[
                { label: 'Home', path: '/', icon: Zap },
                { label: 'Energy Solutions', path: '/energy-solutions', icon: Battery },
                { label: 'Power Stations', path: '/power-stations', icon: Zap },
                { label: 'ADB PS1 Product Page', path: '/power-stations/adb-ps1', icon: Zap, highlight: true },
                { label: 'Projects & Case Studies', path: '/projects', icon: FolderGit2 },
                { label: 'Besant Nagar Case Study', path: '/projects/besant-nagar-off-grid-system', icon: FolderGit2 },
                { label: 'Robotics & R&D', path: '/robotics-rd', icon: Cpu },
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
                        ? 'bg-[#101C17] text-[#A3FF35] font-bold border border-[#A3FF35]/30' 
                        : item.cta
                        ? 'bg-[#A3FF35] text-black font-extrabold mt-3'
                        : 'text-[#A3ADA5] hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#A3FF35]' : item.cta ? 'text-black' : 'text-[#68776D]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF35]"></span>}
                  </Link>
                );
              })}
            </div>

            {/* Mobile Footer Drawer Support */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
              <a
                href="tel:+918310704488"
                className="w-full bg-[#101C17] border border-white/10 text-white font-semibold text-xs py-3 rounded-full flex items-center justify-center gap-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#A3FF35]" />
                <span>Call Engineering: +91 8310704488</span>
              </a>
              <div className="text-[10px] font-mono text-center text-[#68776D]">
                SHOLINGANALLUR, CHENNAI · REAL-WORLD R&amp;D
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
