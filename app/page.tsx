"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  Shield, 
  Zap, 
  Layers, 
  ChevronRight, 
  Github, 
  Twitter, 
  Menu, 
  X, 
  ExternalLink,
  ArrowUpRight,
  Globe,
  Cpu
} from 'lucide-react';

const STACKS_URL = "https://x.com/stacks";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-purple-600 to-blue-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Layers className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">STACKS.PRO</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {['Ecosystem', 'Developers', 'Network', 'Governance'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={STACKS_URL}
            target="_blank"
            className="px-5 py-2.5 bg-white text-black rounded-full text-sm font-bold flex items-center gap-2"
          >
            Launch App <ArrowUpRight size={16} />
          </motion.a>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {['Ecosystem', 'Developers', 'Network', 'Governance'].map((item) => (
                <a key={item} href="#" className="text-lg text-slate-400">{item}</a>
              ))}
              <a href={STACKS_URL} className="py-4 bg-purple-600 text-white text-center rounded-xl font-bold">Get Started</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollYProgress } = useScroll();
  const scale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-purple-400 text-xs font-bold tracking-widest uppercase mb-8 inline-block">
            Bitcoin L2 Revolution
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tight leading-[0.9]">
            ACTIVATE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-emerald-400">
              BITCOIN ECONOMY
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-10 leading-relaxed">
            Stacks makes Bitcoin programmable, enabling smart contracts and decentralized applications that settle on the most secure blockchain.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={STACKS_URL}
              className="w-full md:w-auto px-8 py-4 bg-white text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
            >
              Start Building <Zap size={20} fill="currentColor" />
            </motion.a>
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="w-full md:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold text-lg text-white transition-colors"
            >
              Read Docs
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          style={{ scale }}
          className="mt-24 relative max-w-5xl mx-auto"
        >
          <div className="aspect-video bg-gradient-to-b from-slate-900 to-black rounded-3xl border border-white/10 p-2 shadow-2xl">
            <div className="w-full h-full rounded-2xl bg-slate-950 overflow-hidden flex items-center justify-center border border-white/5">
              <div className="grid grid-cols-3 gap-8 p-12 w-full">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-32 bg-white/5 rounded-xl border border-white/5 animate-pulse" />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className="p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:border-purple-500/50 transition-all group"
  >
    <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-purple-400 w-6 h-6" />
    </div>
    <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{desc}</p>
  </motion.div>
);

const Features = () => {
  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Built for the future of finance.</h2>
            <p className="text-slate-400 text-lg">Hyper-fast transactions with the uncompromised security of Bitcoin.</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">$1.2B+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest">TVL Locked</div>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="text-center">
              <div className="text-3xl font-bold text-white">450k+</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest">Wallets</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <FeatureCard 
            icon={Shield}
            delay={0.1}
            title="Bitcoin Security"
            desc="Every transaction is hashed and settled on the Bitcoin blockchain, inheriting its massive hashpower."
          />
          <FeatureCard 
            icon={Cpu}
            delay={0.2}
            title="Smart Contracts"
            desc="Clarity language prevents common vulnerabilities and allows for predictable smart contract execution."
          />
          <FeatureCard 
            icon={Globe}
            delay={0.3}
            title="Decentralized"
            desc="A fully open-source ecosystem governed by the community through decentralized consensus."
          />
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24">
    <div className="container mx-auto px-6">
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-purple-900 via-indigo-950 to-black p-12 md:p-24 border border-white/10">
        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Ready to build on Bitcoin?</h2>
          <p className="text-purple-200/60 text-lg mb-12 max-w-xl">Join thousands of developers creating the next generation of decentralized finance applications.</p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={STACKS_URL}
            className="px-10 py-5 bg-white text-black rounded-2xl font-black text-xl flex items-center gap-3 shadow-2xl shadow-purple-500/20"
          >
            Connect Wallet <ChevronRight />
          </motion.a>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/20 blur-[100px] -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 blur-[100px] -ml-48 -mb-48" />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5 bg-black">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
            <Layers className="text-white w-4 h-4" />
          </div>
          <span className="font-bold text-white">STACKS</span>
        </div>
        
        <div className="flex gap-8 text-slate-500 text-sm">
          <a href="#" className="hover:text-white transition-colors">Documentation</a>
          <a href="#" className="hover:text-white transition-colors">Whitepaper</a>
          <a href="#" className="hover:text-white transition-colors">Brand Assets</a>
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
        </div>

        <div className="flex gap-4">
          <a href={STACKS_URL} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            <Twitter size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-all">
            <Github size={18} />
          </a>
        </div>
      </div>
      <div className="mt-12 text-center text-slate-600 text-xs">
        © 2024 Project Stacks. Engineered for the Bitcoin Economy.
      </div>
    </div>
  </footer>
);

export default function Page() {
  return (
    <main className="bg-black min-h-screen text-slate-200 selection:bg-purple-500 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      
      {/* Marquee Section */}
      <div className="py-10 border-y border-white/5 bg-white/[0.02] overflow-hidden whitespace-nowrap flex group">
        {[...Array(2)].map((_, i) => (
          <motion.div 
            key={i}
            initial={{ x: 0 }}
            animate={{ x: "-100%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
            className="flex gap-12 items-center px-6"
          >
            {['BITCOIN L2', 'DECENTRALIZED', 'CLARITY LANG', 'SECURE', 'SCALABLE', 'OPEN SOURCE'].map((text) => (
              <span key={text} className="text-5xl font-black text-white/10 flex items-center gap-12 group-hover:text-purple-500/20 transition-colors">
                {text} <div className="w-3 h-3 rounded-full bg-white/10" />
              </span>
            ))}
          </motion.div>
        ))}
      </div>

      <CTA />
      <Footer />
    </main>
  );
}