"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Zap, 
  Pizza, 
  Coins, 
  Lock, 
  ArrowRight, 
  Menu, 
  X, 
  ChevronRight, 
  Github, 
  Twitter, 
  ExternalLink,
  Layers,
  ShoppingBag,
  TrendingUp
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'The Menu', href: '#features' },
    { name: 'Recipe', href: '#how-it-works' },
    { name: 'Kitchen', href: '#tokenomics' },
    { name: 'Community', href: '#community' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-orange-500/30 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(249,115,22,0.5)] group-hover:rotate-12 transition-transform">
            <Pizza className="text-white" size={24} />
          </div>
          <span className="text-2xl font-black tracking-tighter italic text-white">STACKS<span className="text-orange-500">SNACKS</span></span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-gray-300 hover:text-orange-500 transition-colors uppercase tracking-widest"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-orange-500 hover:bg-orange-600 text-black font-bold px-6 py-2 rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(249,115,22,0.4)]">
            CONNECT WALLET
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-black border-b border-orange-500/30 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-bold text-gray-300 hover:text-orange-500 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-orange-500 text-black font-bold px-6 py-4 rounded-xl mt-4">
                CONNECT WALLET
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const rotate = useTransform(scrollY, [0, 500], [0, 45]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(249,115,22,0.15),transparent_70%)]" />
      
      {/* Animated Background Grid */}
      <div className="absolute inset-0 z-0 opacity-20" 
           style={{ backgroundImage: 'linear-gradient(#f97316 1px, transparent 1px), linear-gradient(90deg, #f97316 1px, transparent 1px)', size: '40px 40px', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/30 px-4 py-1 rounded-full text-orange-500 text-xs font-bold tracking-[0.2em] mb-6 uppercase">
            <Zap size={14} className="animate-pulse" />
            Powered by Bitcoin L2
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white leading-none mb-6">
            BITCOIN IS <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-purple-600">DELICIOUS.</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-lg mb-10 leading-relaxed">
            Yield farming, reimagined for the Stacks ecosystem. Bite-sized DeFi products that pack a punch. Stake, earn, and snack on real Bitcoin yield.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="group relative px-8 py-4 bg-orange-500 text-black font-black text-lg rounded-2xl overflow-hidden transition-all hover:pr-12">
              <span className="relative z-10">START SNACKING</span>
              <ArrowRight className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all" size={20} />
            </button>
            <button className="px-8 py-4 border-2 border-orange-500/50 text-orange-500 font-black text-lg rounded-2xl hover:bg-orange-500/10 transition-all">
              VIEW DOCS
            </button>
          </div>
        </motion.div>

        <motion.div 
          style={{ y: y1, rotate }}
          className="relative hidden lg:block"
        >
          <div className="w-[500px] h-[500px] bg-gradient-to-tr from-orange-500/20 to-purple-600/20 rounded-full blur-3xl absolute -inset-4" />
          <div className="relative bg-zinc-900/50 border border-white/10 p-8 rounded-[40px] backdrop-blur-xl shadow-2xl">
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center text-orange-500">
                      <Coins />
                    </div>
                    <div>
                      <div className="text-white font-bold">STX-sSNACK Pool</div>
                      <div className="text-gray-500 text-sm italic">Liquidity Layer {i}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-green-400 font-mono font-bold">+{120 + i * 15}%</div>
                    <div className="text-gray-500 text-xs uppercase">APY</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center text-gray-400 text-sm">
              <span className="flex items-center gap-2"><Lock size={14} /> Audited by QuantStamp</span>
              <span className="text-orange-500 font-bold italic">$1.2M TVL</span>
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
    viewport={{ once: true }}
    transition={{ delay }}
    className="group p-8 rounded-[32px] bg-zinc-900/50 border border-white/5 hover:border-orange-500/50 transition-all relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-opacity">
      <Icon size={120} />
    </div>
    <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-black transition-all">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-bold text-white mb-4 uppercase italic tracking-tighter">{title}</h3>
    <p className="text-gray-400 leading-relaxed mb-6">
      {desc}
    </p>
    <div className="flex items-center gap-2 text-orange-500 font-bold text-sm cursor-pointer group-hover:translate-x-2 transition-transform uppercase tracking-widest">
      Learn More <ChevronRight size={16} />
    </div>
  </motion.div>
);

const Features = () => {
  return (
    <section id="features" className="py-24 bg-black relative">
      <div className="container mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 uppercase italic">The Full <span className="text-orange-500 underline decoration-wavy underline-offset-8">Course</span></h2>
          <p className="text-gray-400 max-w-2xl text-lg">Everything you need to scale your Bitcoin assets using the power of Stacks Smart Contracts.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={ShoppingBag}
            title="Sip-to-Earn"
            desc="The world's first liquid staking protocol for STX that gives you auto-compounding snacks directly in your wallet."
            delay={0.1}
          />
          <FeatureCard 
            icon={Layers}
            title="Stacking Layers"
            desc="Leverage your Bitcoin without ever leaving the security of the base chain. Layered yield for maximum crunch."
            delay={0.2}
          />
          <FeatureCard 
            icon={TrendingUp}
            title="Fast Food Swaps"
            desc="Ultra-fast AMM optimized for the Stacks Nakamoto release. Zero-slippage on your favorite snack pairs."
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
};

const Tokenomics = () => {
  return (
    <section id="tokenomics" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-orange-500/5 skew-y-3" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h2 className="text-5xl font-black text-white mb-8 uppercase italic">Bake it till you <br/><span className="text-orange-500">make it.</span></h2>
            <div className="space-y-8">
              {[
                { label: 'Community Reward Pool', value: '45%', color: 'bg-orange-500' },
                { label: 'Kitchen (Development)', value: '20%', color: 'bg-purple-600' },
                { label: 'Liquidity Seeds', value: '25%', color: 'bg-orange-300' },
                { label: 'Advisors', value: '10%', color: 'bg-zinc-700' },
              ].map((item, idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold uppercase tracking-widest">
                    <span className="text-gray-300">{item.label}</span>
                    <span className="text-orange-500">{item.value}</span>
                  </div>
                  <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: item.value }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className={`h-full ${item.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="p-8 bg-zinc-900 border border-white/5 rounded-[32px] text-center">
              <div className="text-4xl font-black text-white mb-2 italic">1B</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">Total Supply</div>
            </div>
            <div className="p-8 bg-orange-500 rounded-[32px] text-center shadow-[0_0_30px_rgba(249,115,22,0.3)]">
              <div className="text-4xl font-black text-black mb-2 italic">0%</div>
              <div className="text-black/70 text-xs uppercase tracking-widest font-bold">Buy Tax</div>
            </div>
            <div className="p-8 bg-zinc-900 border border-white/5 rounded-[32px] text-center">
              <div className="text-4xl font-black text-white mb-2 italic">10%</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">Burn Rate</div>
            </div>
            <div className="p-8 bg-zinc-900 border border-white/5 rounded-[32px] text-center">
              <div className="text-4xl font-black text-white mb-2 italic">DAO</div>
              <div className="text-gray-500 text-xs uppercase tracking-widest font-bold">Governance</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-24 container mx-auto px-6">
    <div className="bg-gradient-to-r from-orange-600 to-purple-800 rounded-[48px] p-12 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      <div className="relative z-10 text-center max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black text-white mb-8 italic uppercase tracking-tighter">Ready to join the food fight?</h2>
        <p className="text-white/80 text-xl mb-10">Don't let your Bitcoin sit idle. Start earning native yields on the most innovative L2 today.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-white text-orange-600 px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform flex items-center justify-center gap-2">
            OPEN APP <ExternalLink size={20} />
          </button>
          <button className="bg-black/20 backdrop-blur-md border border-white/20 text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-black/30 transition-all">
            JOIN DISCORD
          </button>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-2">
        <Pizza className="text-orange-500" size={24} />
        <span className="text-xl font-black tracking-tighter text-white uppercase italic">Stacks Snacks</span>
      </div>
      <div className="flex gap-8 text-gray-500">
        <Twitter className="hover:text-orange-500 cursor-pointer transition-colors" />
        <Github className="hover:text-orange-500 cursor-pointer transition-colors" />
        <ExternalLink className="hover:text-orange-500 cursor-pointer transition-colors" />
      </div>
      <p className="text-gray-500 text-sm">© 2024 Stacks Snacks. Not financial advice. Keep it crispy.</p>
    </div>
  </footer>
);

export default function Page() {
  return (
    <div className="bg-black text-gray-100 min-h-screen font-sans selection:bg-orange-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Tokenomics />
        <section id="how-it-works" className="py-24 container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 relative">
              <div className="aspect-square bg-gradient-to-br from-orange-500/20 to-purple-600/20 rounded-[40px] flex items-center justify-center border border-white/10 group">
                <div className="relative">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-64 h-64 border-4 border-dashed border-orange-500/30 rounded-full flex items-center justify-center"
                  >
                    <div className="w-48 h-48 border-4 border-dashed border-purple-500/30 rounded-full flex items-center justify-center" />
                  </motion.div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Pizza size={80} className="text-orange-500 group-hover:scale-110 transition-transform duration-500" />
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-8">
              <h2 className="text-5xl font-black text-white uppercase italic leading-none">The Secret <br /><span className="text-orange-500">Ingredient.</span></h2>
              <div className="space-y-6">
                {[
                  { step: '01', title: 'Prepare Assets', text: 'Bridge your BTC or STX into the snack bowl with a single click.' },
                  { step: '02', title: 'Start Baking', text: 'Choose your yield strategy and lock your snacks into our smart vaults.' },
                  { step: '03', title: 'Feast', text: 'Receive automated yields every block directly to your Hiro or Xverse wallet.' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.2 }}
                    className="flex gap-6"
                  >
                    <span className="text-4xl font-black text-orange-500/20 italic">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2 uppercase">{item.title}</h4>
                      <p className="text-gray-400">{item.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <CTA />
      </main>
      <Footer />

      {/* Custom Global Styles for Smooth Scroll & Scrollbar */}
      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }
        ::-webkit-scrollbar {
          width: 8px;
        }
        ::-webkit-scrollbar-track {
          background: #000;
        }
        ::-webkit-scrollbar-thumb {
          background: #f97316;
          border-radius: 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #ea580c;
        }
        @font-face {
          font-family: 'Geist';
          src: url('https://cdn.jsdelivr.net/font-geist/1.0.0/geist-sans.css');
        }
        body {
          font-family: 'Geist', sans-serif;
        }
      `}</style>
    </div>
  );
}