"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Zap, 
  ShieldCheck, 
  Layers, 
  ArrowRight, 
  Menu, 
  X, 
  ExternalLink, 
  Globe, 
  Cpu, 
  Lock,
  ChevronRight,
  Github,
  Twitter
} from 'lucide-react';

const colors = {
  bitcoin: '#F7931A',
  stacks: '#5546FF',
  bg: '#050505',
  card: '#0F0F12',
  text: '#F5F5F7'
};

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 bg-[#5546FF] rounded-full flex items-center justify-center group-hover:rotate-180 transition-transform duration-500">
            <Layers size={18} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">STACKS</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
          {['Ecosystem', 'Developers', 'Staking', 'Community'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors uppercase tracking-widest">{item}</a>
          ))}
          <button className="bg-white text-black px-5 py-2 rounded-full hover:bg-[#F7931A] hover:text-white transition-all duration-300 font-bold">
            LAUNCH APP
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-black border-b border-white/10 p-8 flex flex-col gap-6 md:hidden"
          >
            {['Ecosystem', 'Developers', 'Staking', 'Community'].map((item) => (
              <a key={item} href="#" className="text-2xl font-bold text-white uppercase">{item}</a>
            ))}
            <button className="bg-[#5546FF] text-white p-4 rounded-xl font-bold">GET STARTED</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#5546FF]/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-[#F7931A]/10 rounded-full blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-[#F7931A] text-xs font-bold tracking-[0.2em] mb-6">
            BITCOIN L2 SETTLEMENT
          </span>
          <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-8">
            ACTIVATE THE <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5546FF] via-white to-[#F7931A]">
              BITCOIN ECONOMY
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg md:text-xl mb-10 font-light leading-relaxed">
            Smart contracts and decentralized apps that use Bitcoin as a secure base layer. 
            Fast, secure, and ready for the next billion users.
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button className="group relative px-8 py-4 bg-white text-black font-bold rounded-sm overflow-hidden transition-all duration-300 hover:scale-105">
              <span className="relative z-10 flex items-center gap-2">
                BUILD ON STACKS <ArrowRight size={18} />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#F7931A] to-[#FFD60A] translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500" />
            </button>
            <button className="px-8 py-4 border border-white/20 text-white font-bold rounded-sm hover:bg-white/5 transition-all">
              EXPLORE ECOSYSTEM
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        style={{ y: y1 }}
        className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-full max-w-5xl h-[400px] border border-white/10 bg-[#0F0F12] rounded-t-[40px] p-8 hidden md:block"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
          </div>
          <div className="h-[1px] flex-1 bg-white/10" />
          <span className="text-[10px] text-gray-500 font-mono">BTC_BLOCK_HEIGHT: 834,121</span>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="h-48 rounded-xl bg-white/5 border border-white/5 animate-pulse" />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

const FeatureCard = ({ icon: Icon, title, desc, delay }: { icon: any, title: string, desc: string, delay: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className="group p-8 rounded-2xl bg-[#0F0F12] border border-white/5 hover:border-[#5546FF]/50 transition-all duration-500 hover:-translate-y-2"
  >
    <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#5546FF] transition-all duration-500">
      <Icon className="text-white" size={28} />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 italic tracking-tight">{title}</h3>
    <p className="text-gray-400 leading-relaxed font-light">{desc}</p>
  </motion.div>
);

const Features = () => {
  return (
    <section className="py-32 relative bg-[#050505]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase tracking-tighter italic">
              UNLEASH <br />BITCOIN
            </h2>
            <div className="h-1 w-24 bg-[#5546FF]" />
          </div>
          <p className="text-gray-500 max-w-sm text-right font-mono text-sm">
            // BY BRINGING SMART CONTRACTS TO THE WORLD'S MOST SECURE BLOCKCHAIN.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={Zap}
            delay={0.1}
            title="Fast Blocks"
            desc="Satoshi Nakamoto's vision with Nakamoto Release speeds. Transactions confirmed in seconds, not minutes."
          />
          <FeatureCard 
            icon={ShieldCheck}
            delay={0.2}
            title="BTC Security"
            desc="100% of Stacks transactions are settled on Bitcoin. Leverage the hash power of the king of crypto."
          />
          <FeatureCard 
            icon={Cpu}
            delay={0.3}
            title="Clarity Language"
            desc="Decidable smart contracts. No more re-entrancy bugs. Know exactly what your code does before it runs."
          />
        </div>
      </div>
    </section>
  );
};

const StatsTicker = () => {
  return (
    <div className="py-12 border-y border-white/5 bg-[#080808] overflow-hidden whitespace-nowrap">
      <div className="flex animate-marquee gap-20">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-8">
            <span className="text-5xl font-black text-white/10 uppercase tracking-tighter italic">Stacks Ecosystem</span>
            <span className="text-[#F7931A] font-bold text-xl">$1.2B+ TVL</span>
            <span className="text-[#5546FF] font-bold text-xl">500k+ Wallets</span>
            <span className="text-white font-bold text-xl">300+ Apps</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const BentoGrid = () => {
  return (
    <section className="py-32 bg-[#050505] px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
        <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-[#1a1a1a] to-[#050505] border border-white/10 rounded-3xl p-10 flex flex-col justify-end group overflow-hidden relative">
            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-30 transition-opacity">
                <Globe size={240} className="text-white" />
            </div>
            <h4 className="text-4xl font-black text-white mb-4">sBTC</h4>
            <p className="text-gray-400 max-w-md mb-6">A trustless 1:1 Bitcoin-backed asset. Move your BTC into DeFi without intermediaries.</p>
            <button className="flex items-center gap-2 text-white font-bold hover:gap-4 transition-all">
                LEARN ABOUT sBTC <ChevronRight size={20} className="text-[#5546FF]" />
            </button>
        </div>
        <div className="md:col-span-2 bg-[#121215] border border-white/10 rounded-3xl p-8 flex items-center justify-between group">
            <div>
                <h4 className="text-2xl font-bold text-white mb-2">Proof of Transfer</h4>
                <p className="text-gray-400">The unique consensus mechanism between Stacks and Bitcoin.</p>
            </div>
            <div className="w-16 h-16 rounded-full border border-[#5546FF] flex items-center justify-center group-hover:bg-[#5546FF] transition-all">
                <Lock className="text-white" />
            </div>
        </div>
        <div className="bg-[#5546FF] rounded-3xl p-8 flex flex-col justify-between group cursor-pointer">
            <Github className="text-white" size={32} />
            <span className="text-white font-black text-2xl italic leading-none">BUILD<br/>THE WEB3</span>
        </div>
        <div className="bg-[#F7931A] rounded-3xl p-8 flex flex-col justify-between group cursor-pointer">
            <Twitter className="text-white" size={32} />
            <span className="text-white font-black text-2xl italic leading-none">JOIN THE<br/>STAKERS</span>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-20 bg-black border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 bg-[#5546FF] rounded-full flex items-center justify-center">
            <Layers size={22} className="text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tighter text-white uppercase">Stacks</span>
        </div>
        <p className="text-gray-500 max-w-sm mb-8 font-light">
          Stacks is a Bitcoin L2 that enables smart contracts and decentralized applications to use Bitcoin as an asset and settle transactions on the Bitcoin blockchain.
        </p>
      </div>
      <div>
        <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Resources</h5>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Whitepapers</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Stacks Explorer</a></li>
          <li><a href="#" className="hover:text-white transition-colors">SIPs</a></li>
        </ul>
      </div>
      <div>
        <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Foundation</h5>
        <ul className="space-y-4 text-gray-500 text-sm">
          <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Grants</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-[10px] font-mono uppercase tracking-[0.2em]">
      <span>© 2024 STACKS FOUNDATION. ALL RIGHTS RESERVED.</span>
      <div className="flex gap-8">
        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);

export default function StacksLanding() {
  return (
    <main className="bg-[#050505] text-white selection:bg-[#5546FF] selection:text-white">
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 30s linear infinite;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #050505;
        }
        ::-webkit-scrollbar-thumb {
          background: #1a1a1a;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #5546FF;
        }
      `}</style>
      
      <Nav />
      <Hero />
      <StatsTicker />
      <Features />
      
      <section className="py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative">
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="relative z-10 bg-[#050505] px-10 inline-block">
                <h2 className="text-2xl font-bold italic tracking-widest text-white/50">LATEST PROTOCOL UPDATES</h2>
            </div>
        </div>
      </section>

      <BentoGrid />

      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-b from-[#111] to-black border border-white/10 rounded-[3rem] p-12 md:p-20 relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#5546FF] via-[#F7931A] to-[#5546FF]" />
                <h2 className="text-4xl md:text-6xl font-black mb-8 italic">READY TO BUILD ON THE WORLD'S BEST L1?</h2>
                <p className="text-gray-400 text-lg mb-10">Join thousands of developers building the future of Bitcoin Finance.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-tighter hover:bg-[#F7931A] hover:text-white transition-all transform hover:-rotate-2">
                        Start Building Now
                    </button>
                    <button className="px-10 py-5 border border-white/10 font-black uppercase tracking-tighter hover:bg-white/5 transition-all">
                        Developer Portal
                    </button>
                </div>
            </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
/*
Layout: Cyber-Minimalist
Features: 
- Custom animated marquee for stats
- Glassmorphism Navigation
- Framer Motion scroll-linked animations
- Dynamic grid (Bento style)
- Custom scrollbar and selection styling
- Responsive mobile menu
- Bitcoin/Stacks branded color palette
*/