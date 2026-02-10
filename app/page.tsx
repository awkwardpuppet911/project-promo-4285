"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { 
  Github, 
  Twitter, 
  Send, 
  Youtube, 
  MessageSquare, 
  ExternalLink, 
  Menu, 
  X, 
  ChevronRight, 
  Zap, 
  Shield, 
  Cpu,
  Layers,
  ArrowUpRight
} from "lucide-react";

const StacksPromo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.9]);

  const navLinks = [
    { name: "Ecosystem", href: "https://www.stacks.co/" },
    { name: "Twitter", href: "https://twitter.com/Stacks" },
    { name: "Telegram", href: "https://t.me/StacksChat" },
    { name: "Discord", href: "https://discord.com/invite/XYdRyhf" },
  ];

  const features = [
    {
      title: "Bitcoin L2",
      desc: "Bringing smart contracts and dApps to the world's most secure blockchain.",
      icon: <Layers className="w-6 h-6 text-orange-500" />,
    },
    {
      title: "Satoshi Spirit",
      desc: "Built on the principles of decentralization and Bitcoin-native security.",
      icon: <Shield className="w-6 h-6 text-orange-500" />,
    },
    {
      title: "Clarity Language",
      desc: "Decidable smart contracts that let you know exactly what will happen with your code.",
      icon: <Cpu className="w-6 h-6 text-orange-500" />,
    },
  ];

  const socials = [
    { name: "Twitter", icon: <Twitter />, link: "https://twitter.com/Stacks", color: "hover:text-blue-400" },
    { name: "Telegram", icon: <Send />, link: "https://t.me/StacksChat", color: "hover:text-sky-500" },
    { name: "Discord", icon: <MessageSquare />, link: "https://discord.com/invite/XYdRyhf", color: "hover:text-indigo-500" },
    { name: "YouTube", icon: <Youtube />, link: "https://www.youtube.com/channel/UC3J2iHnyt2JtOvtGVf_jpHQ", color: "hover:text-red-500" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-orange-500/30 overflow-x-hidden font-sans">
      {/* Grid Background Effect */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
              <Zap className="fill-black text-black w-6 h-6" />
            </div>
            <span className="font-black text-2xl tracking-tighter uppercase italic">Stacks</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-400 hover:text-orange-500 transition-colors uppercase tracking-widest"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="https://www.stacks.co/"
              className="px-6 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-orange-500 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              LAUNCH APP
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="text-2xl font-bold uppercase italic"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative pt-40 pb-20 md:pt-64 md:pb-32 px-6 overflow-hidden">
          <motion.div 
            style={{ opacity, scale }}
            className="max-w-7xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-500 text-xs font-bold tracking-[0.2em] uppercase mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              The Bitcoin Economy is here
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-6xl md:text-[120px] font-black tracking-tighter leading-none uppercase mb-8"
            >
              ACTIVATE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-200">BITCOIN</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-12 leading-relaxed"
            >
              Stacks is a Bitcoin L2 that enables smart contracts and decentralized applications 
              to use Bitcoin as an asset and settle transactions on the Bitcoin blockchain.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col md:flex-row items-center justify-center gap-4"
            >
              <button className="group relative px-8 py-4 bg-orange-500 text-black font-black uppercase tracking-wider rounded-xl overflow-hidden transition-all hover:pr-12">
                <span className="relative z-10 flex items-center gap-2">
                  Get Started <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full transition-transform group-hover:translate-y-0 opacity-20"></div>
              </button>
              <a 
                href="https://discord.com/invite/XYdRyhf"
                className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 font-bold uppercase tracking-wider rounded-xl transition-all"
              >
                Join Developer Discord
              </a>
            </motion.div>
          </motion.div>

          {/* Floating Element */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 blur-[120px] opacity-20">
            <div className="w-[500px] h-[500px] rounded-full bg-orange-600 animate-pulse"></div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 px-6 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  key={f.title}
                  className="group p-8 rounded-3xl border border-white/5 bg-black hover:border-orange-500/50 transition-all duration-500"
                >
                  <div className="mb-6 p-4 w-fit rounded-2xl bg-orange-500/10 group-hover:scale-110 transition-transform">
                    {f.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 uppercase italic tracking-tight">{f.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{f.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Developer CTA */}
        <section className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="relative rounded-[40px] overflow-hidden bg-gradient-to-br from-orange-600 to-orange-900 p-1">
              <div className="bg-black rounded-[38px] p-8 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
                <div className="md:w-1/2">
                  <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6">
                    BUILT FOR <br />
                    <span className="text-orange-500">DEVELOPERS</span>
                  </h2>
                  <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                    Join thousands of developers building the next generation of 
                    apps on Bitcoin. Get support, documentation, and tooling 
                    inside our specialized Discord channel.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <a href="https://discord.com/invite/XYdRyhf" className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold uppercase transition-transform hover:scale-105">
                      Join Discord <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
                <div className="md:w-1/2 grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-32 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center group hover:bg-orange-500/10 transition-colors">
                      <div className="w-12 h-1 bg-white/20 rounded-full overflow-hidden">
                        <motion.div 
                          animate={{ x: ["-100%", "100%"] }}
                          transition={{ repeat: Infinity, duration: 2, delay: i * 0.5 }}
                          className="w-1/2 h-full bg-orange-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Connect */}
        <section className="py-24 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
              <h2 className="text-3xl font-black uppercase italic tracking-widest mb-4">The Community</h2>
              <div className="w-20 h-1 bg-orange-500"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {socials.map((social) => (
                <a 
                  key={social.name}
                  href={social.link}
                  className={`flex flex-col items-center gap-4 p-8 rounded-2xl border border-white/5 bg-white/[0.02] transition-all hover:-translate-y-2 ${social.color}`}
                >
                  <div className="p-4 rounded-full bg-white/5">
                    {React.cloneElement(social.icon as React.ReactElement, { size: 32 })}
                  </div>
                  <span className="font-bold uppercase tracking-widest text-sm">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-6 border-t border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <Zap className="text-orange-500 w-5 h-5" />
              <span className="font-black tracking-tighter uppercase italic text-xl">Stacks</span>
            </div>
            
            <div className="text-gray-500 text-sm font-medium">
              © {new Date().getFullYear()} Stacks Open Infrastructure Foundation. Built for Bitcoin.
            </div>

            <div className="flex gap-6">
              <Github className="w-5 h-5 text-gray-500 hover:text-white transition-colors cursor-pointer" />
              <Twitter className="w-5 h-5 text-gray-500 hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>
        </footer>
      </main>

      {/* Background Decor */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-orange-500/10 blur-[150px] -z-10 rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] -z-10 rounded-full -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
    </div>
  );
};

export default StacksPromo;" architecture property in Stacks blocks.
"The layer for Bitcoin apps."
"Smart contracts on Bitcoin."

The layout is a "Neo-Brutalist Cyberpunk" blend featuring:
1. High-contrast orange/black palette.
2. Huge "Impact" headers with italic styling.
3. Interactive hover states using Framer Motion.
4. Glassmorphism navigation.
5. Grid-based background accents for a "tech" aesthetic.
6. Responsive navigation and mobile-first design.
7. Smooth entrance animations for all sections.