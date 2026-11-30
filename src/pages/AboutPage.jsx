import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Bot, 
  Battery, 
  Cpu, 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  ExternalLink,
  Layers,
  Sparkles
} from 'lucide-react';
import { TEAM_MEMBERS } from '../data/teamData';

export default function AboutPage() {
  const focusAreas = [
    'Robotics & Autonomous Locomotion',
    'AI & Edge Computer Vision',
    'Embedded Systems & CAN Firmware',
    'Hardware Development & Rapid Machining',
    'Clean Energy Storage & LiFePO₄ Chemistry',
    'Product Development & CAD Kinematics',
    'Field Systems Deployment & Stress Audits'
  ];

  const founders = TEAM_MEMBERS.filter(m => m.id === 'ADB-446-001' || m.id === 'ADB-446-002');
  const otherMembers = TEAM_MEMBERS.filter(m => m.id !== 'ADB-446-001' && m.id !== 'ADB-446-002');

  return (
    <div className="bg-site-grid text-[#F5F7F2] min-h-screen selection:bg-[#A3FF35] selection:text-[#050506]">
      
      {/* Hero */}
      <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 text-center overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[500px] bg-white/[0.035] rounded-full blur-[150px] pointer-events-none -z-10"></div>

        <div className="max-w-5xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0E0E10]/85 border border-zinc-800 text-xs font-mono text-[#A3FF35] uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#A3FF35]" />
            <span>ABOUT ADB LABS // ENGINEERING &amp; R&amp;D INITIATIVE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black font-heading text-[#F5F7F2] tracking-tight leading-tight">
            Engineering Ideas <br />
            <span className="text-[#A3FF35]">Into Reality.</span>
          </h1>

          <p className="text-zinc-400 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            ADB LABS is an engineering and R&amp;D initiative focused on building practical energy, robotics, and intelligent engineering solutions — moving ideas from research and design to real-world deployment.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/get-a-quote"
              className="bg-[#A3FF35] hover:bg-[#b5ff5c] text-[#050506] font-extrabold text-sm px-8 py-3.5 rounded-full transition shadow-[0_0_25px_rgba(163,255,53,0.25)] flex items-center gap-2 font-heading"
            >
              <span>Work With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="bg-[#0E0E10]/85 hover:bg-[#141417] text-[#F5F7F2] border border-zinc-800 font-semibold text-sm px-8 py-3.5 rounded-full transition"
            >
              <span>Contact Lab Facility</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Engineering Philosophy & Focus Areas */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold">
              OUR ENGINEERING ETHOS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#F5F7F2]">
              Physical Products, Practical Deployments.
            </h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We reject the trend of building superficial software that never touches physical reality. Our work centers on real electrical current, mechanical kinematic loads, embedded microcontrollers, lithium battery electrochemistry, and real-world outdoor operating environments.
            </p>
            <p className="text-zinc-400 text-sm leading-relaxed">
              From our commercial off-grid solar installation at Besant Nagar to our ROS 2 autonomous robotics testbenches, every project is built to operate under real ambient temperatures, marine salt spray, and continuous commercial duty cycles.
            </p>

            <div className="p-6 rounded-2xl bg-[#0E0E10]/85 border border-zinc-800 space-y-3 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#A3FF35] font-bold">
                <MapPin className="w-4 h-4" />
                <span>R&amp;D Base: Sholinganallur, Chennai, India</span>
              </div>
              <p className="text-zinc-400 font-sans">
                Laboratory prototyping, firmware flashing benches, solar testing pads, and field robotics proving grounds.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold">
              DOMAINS OF WORK
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading text-[#F5F7F2]">
              Core Capabilities.
            </h2>

            <div className="grid grid-cols-1 gap-2.5">
              {focusAreas.map((area, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0E0E10]/85 border border-zinc-800 text-xs font-mono text-[#F5F7F2]">
                  <CheckCircle2 className="w-4 h-4 text-[#A3FF35] flex-shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Leadership & Engineering Founders */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-800 bg-[#0B0B0D]/75">
        <div className="max-w-7xl mx-auto text-left">
          <div className="max-w-3xl mb-16">
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold block mb-2">
              FOUNDERS &amp; TECHNICAL DIRECTORS
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#F5F7F2] tracking-tight">
              Leadership &amp; Engineering Team.
            </h2>
            <p className="text-zinc-400 text-base mt-2">
              Click any dossier to view verifiable technical competencies, patents, and project contributions.
            </p>
          </div>

          {/* Company Director & Mentor */}
          <div className="mb-12 p-6 sm:p-8 lg:p-10 rounded-3xl bg-[#121215] border border-zinc-700/80 shadow-2xl">
            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
              <div className="w-44 h-44 sm:w-52 sm:h-52 rounded-full overflow-hidden bg-black border border-zinc-700 flex-shrink-0 shadow-xl">
                <img
                  src="/images/dr_kishore_sonti.jpg"
                  alt="Dr. S. Kishore (Prof. V. J. K. Kishore Sonti)"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="flex-1 space-y-4 text-center lg:text-left">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <span className="inline-block text-[10px] font-mono uppercase tracking-widest text-zinc-200 bg-white/[0.08] px-3 py-1 rounded-full border border-zinc-600 font-bold">
                    Company Director &amp; Mentor
                  </span>
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    20+ Years Academic &amp; Research Leadership
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black font-heading text-[#F5F7F2] tracking-tight">
                    Dr. S. Kishore <span className="text-zinc-400 font-semibold text-lg sm:text-xl block sm:inline">(Prof. V. J. K. Kishore Sonti)</span>
                  </h3>
                  <p className="text-sm font-mono text-zinc-300 mt-1">
                    Pro Vice Chancellor &amp; Professor, Jeppiaar University (Since January 2026)
                  </p>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed max-w-4xl">
                  Serving as Company Director and Mentor at ADB Labs, Dr. S. Kishore brings over 20 years of teaching, research, and administrative leadership in higher education, guiding deep-tech R&amp;D across VLSI, microelectronics, embedded systems, IoT, and AI/ML.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 text-left">
                  <div className="p-3.5 rounded-2xl bg-black/50 border border-zinc-800">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 font-bold mb-1">
                      Previous Role
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Over 18 years at Sathyabama Institute of Science and Technology, most recently as Professor of Electronics and Communication Engineering and Director of CDOE.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/50 border border-zinc-800">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 font-bold mb-1">
                      Education
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Ph.D. in Microelectronics and M.Tech. in VLSI Design from Sathyabama University, alongside an M.Sc. in Psychology from the University of Madras.
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/50 border border-zinc-800">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 font-bold mb-1">
                      Research &amp; Honors
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Authored ~60 peer-reviewed publications, holds multiple patents, and received the Research Visionary Award (2026) and Teaching Excellence Award (2024).
                    </p>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-black/50 border border-zinc-800">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-300 font-bold mb-1">
                      Advisory Roles
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Serves as a Regional Mentor of Change for NITI Aayog&apos;s Atal Tinkering Labs (ATL) and approved Ph.D. research supervisor.
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex justify-center lg:justify-start">
                  <a
                    href="https://www.linkedin.com/in/dr-kishore-sonti-347b23133"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-zinc-700 text-xs font-mono font-bold text-zinc-200 transition"
                  >
                    <span>LinkedIn Profile</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Founders Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {founders.map((lead) => (
              <Link
                key={lead.id}
                to={`/about/${lead.id}`}
                className="p-6 sm:p-8 rounded-3xl bg-[#121215] border border-zinc-800 hover:border-zinc-500 transition group flex flex-col sm:flex-row items-center gap-6 shadow-2xl"
              >
                <div className="w-36 h-36 rounded-2xl overflow-hidden bg-black border border-zinc-800 flex-shrink-0">
                  <img
                    src={lead.image || lead.avatar}
                    alt={lead.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                  />
                </div>
                <div className="space-y-2 text-center sm:text-left">
                  <span className="inline-block text-[10px] font-mono uppercase tracking-wider text-zinc-300 bg-white/[0.06] px-2.5 py-0.5 rounded-full border border-zinc-700 font-bold">
                    {lead.id}
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-[#F5F7F2] group-hover:text-white transition">
                    {lead.name}
                  </h3>
                  <div className="text-xs font-mono text-zinc-400">
                    {lead.role}
                  </div>
                  <p className="text-xs text-zinc-500 line-clamp-2">
                    {lead.bio}
                  </p>
                  <div className="text-xs font-bold text-zinc-300 group-hover:text-white flex items-center justify-center sm:justify-start gap-1.5 pt-1">
                    <span>View Engineering Dossier</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Other Engineering Members */}
          <h3 className="text-xl font-bold font-heading text-[#F5F7F2] mb-6">
            Engineering &amp; Research Fellows
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {otherMembers.map((member) => (
              <Link
                key={member.id}
                to={`/about/${member.id}`}
                className="p-4 rounded-2xl bg-[#121215] border border-zinc-800 hover:border-zinc-500 transition text-left group flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-square w-full rounded-xl overflow-hidden bg-black border border-zinc-800 mb-3.5 flex items-center justify-center">
                    {member.image ? (
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500"
                      />
                    ) : (
                      <span className="text-2xl font-heading font-black text-zinc-300">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    )}
                  </div>
                  <span className="text-[9px] font-mono text-zinc-400 block">{member.id}</span>
                  <div className="text-sm font-bold font-heading text-[#F5F7F2] group-hover:text-white transition mt-1 leading-snug">
                    {member.name}
                  </div>
                  <div className="text-[10px] font-mono text-zinc-400 mt-1 leading-relaxed">{member.role}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop & Laboratory Prototyping Facilities */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-b border-zinc-800">
        <div className="max-w-6xl mx-auto text-left space-y-12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#A3FF35] font-bold block mb-2">
              FACILITY &amp; TESTBENCHES
            </span>
            <h2 className="text-3xl sm:text-5xl font-black font-heading text-[#F5F7F2] tracking-tight">
              Laboratory &amp; Prototyping Workshop.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 bg-[#0E0E10]/85 p-2 flex flex-col justify-between">
              <img src="/images/about_detail_lab.png" alt="Lab Testbench" className="w-full h-full object-cover rounded-xl" />
              <div className="text-[11px] text-zinc-400 pt-2 px-2">High-voltage battery cycling &amp; CAN telemetry diagnostic bench</div>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 bg-[#0E0E10]/85 p-2 flex flex-col justify-between">
              <img src="/images/adb_lab_facility.jpg" alt="Robotics Testing Grounds" className="w-full h-full object-cover rounded-xl" />
              <div className="text-[11px] text-zinc-400 pt-2 px-2">Indoor mobile robotics 3D LiDAR SLAM mapping arena</div>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800 bg-[#0E0E10]/85 p-2 flex flex-col justify-between">
              <img src="/images/solar_coastal_hq.jpg" alt="Solar Inverter Station" className="w-full h-full object-cover rounded-xl" />
              <div className="text-[11px] text-zinc-400 pt-2 px-2">Coastal solar simulation and high-amperage MPPT test rack</div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
