"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Zap, 
  ShieldCheck, 
  Code2, 
  Layers, 
  ChevronRight, 
  Menu, 
  X, 
  ArrowUpRight, 
  Github, 
  Twitter,
  ExternalLink,
  Blocks
} from 'lucide-react';

const CyberpunkGrid = () => (
  <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-orange-500/10 blur-[120px] rounded-full" />
  </div>
);

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-orange-500/20 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Blocks className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">STACKS<span className="text-orange-500">.</span></span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {['Docs', 'Ecosystem', 'Clarity', 'Community'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-gray-400 hover:text-orange-500 transition-colors uppercase tracking-widest">{item}</a>
          ))}
          <a 
            href="https://www.stacks.co/build/get-started"
            className="px-6 py-2 bg-white text-black font-bold rounded-sm hover:bg-orange-500 hover:text-white transition-all transform hover:-translate-y-1 active:translate-y-0"
          >
            START BUILDING
          </a>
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
            className="md:hidden bg-black border-b border-orange-500/20 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {['Docs', 'Ecosystem', 'Clarity', 'Community'].map((item) => (
                <a key={item} href="#" className="text-xl font-bold text-gray-300">{item}</a>
              ))}
              <a href="https://www.stacks.co/build/get-started" className="w-full py-4 bg-orange-500 text-center font-bold text-white">GET STARTED</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    viewport={{ once: true }}
    className="group relative p-8 rounded-2xl bg-gradient-to-b from-neutral-900 to-black border border-white/5 hover:border-orange-500/50 transition-all"
  >
    <div className="absolute inset-0 bg-orange-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
    <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="w-6 h-6 text-orange-500" />
    </div>
    <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{description}</p>
    <div className="mt-6 flex items-center text-orange-500 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
      LEARN MORE <ChevronRight className="w-4 h-4 ml-1" />
    </div>
  </motion.div>
);

const CodePreview = () => (
  <div className="relative group">
    <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
    <div className="relative bg-neutral-950 rounded-xl border border-white/10 overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20" />
          <div className="w-3 h-3 rounded-full bg-orange-500/20" />
          <div className="w-3 h-3 rounded-full bg-green-500/20" />
        </div>
        <div className="text-[10px] text-gray-500 font-mono ml-4 uppercase tracking-widest">contract.clar</div>
      </div>
      <div className="p-6 font-mono text-sm leading-relaxed">
        <div className="flex gap-4">
          <span className="text-gray-600">01</span>
          <span className="text-orange-400"> (define-public (mint-token)</span>
        </div>
        <div className="flex gap-4">
          <span className="text-gray-600">02</span>
          <span className="text-purple-400 ml-4"> (let ((new-id (+ (var-get last-id) u1)))</span>
        </div>
        <div className="flex gap-4">
          <span className="text-gray-600">03</span>
          <span className="text-blue-400 ml-8">   (nft-mint? bitcoin-nft new-id tx-sender)</span>
        </div>
        <div className="flex gap-4">
          <span className="text-gray-600">04</span>
          <span className="text-purple-400 ml-4"> ))</span>
        </div>
        <div className="mt-4 flex items-center gap-2 text-green-500/80 text-xs">
          <Terminal size={14} />
          <span>Deployed to Bitcoin L2</span>
        </div>
      </div>
    </div>
  </div>
);

export default function StacksPromo() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-orange-500/30 font-sans">
      <Nav />
      
      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
          <CyberpunkGrid />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="grid lg:grid-cols-2 gap-16 items-center"
            >
              <div>
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/5 text-orange-500 text-xs font-bold tracking-widest uppercase mb-8"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                  </span>
                  sBTC Testnet is Live
                </motion.div>
                
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
                  BUILD ON <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-400 to-purple-600">
                    BITCOIN
                  </span>
                </h1>
                
                <p className="text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
                  Begin building apps and smart contracts for the growing Bitcoin DeFi ecosystem. Unleash the power of the world's most secure settlement layer.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="https://www.stacks.co/build/get-started"
                    className="group flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-sm transition-all shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
                  >
                    START BUILDING <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
                  <button className="flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-sm transition-all">
                    VIEW DOCS
                  </button>
                </div>

                <div className="mt-12 flex items-center gap-8 border-t border-white/5 pt-8">
                  <div>
                    <div className="text-2xl font-black text-white">$2.4B+</div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">TVL Secured</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white">400k+</div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Wallets</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white">30k+</div>
                    <div className="text-xs text-gray-500 font-bold uppercase tracking-wider">Contracts</div>
                  </div>
                </div>
              </div>

              <motion.div 
                style={{ scale }}
                className="relative hidden lg:block"
              >
                <CodePreview />
                {/* Decorative Elements */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-500/10 blur-3xl rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="py-24 px-6 relative bg-[#050505]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div className="max-w-2xl">
                <h2 className="text-4xl font-black mb-4 uppercase tracking-tight">Engineered for Bitcoin</h2>
                <p className="text-gray-400 text-lg">Stacks brings smart contracts and decentralized applications to Bitcoin, inherited from its security and settlement.</p>
              </div>
              <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-orange-500/50 to-transparent mx-12 mb-4" />
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <FeatureCard 
                icon={ShieldCheck}
                title="Bitcoin Security"
                description="Transactions are settled on Bitcoin. Every Stacks block is anchored to Bitcoin via Proof-of-Transfer (PoX)."
                delay={0.1}
              />
              <FeatureCard 
                icon={Zap}
                title="Clarity Language"
                description="A decidable smart contract language that allows you to know exactly what your code will do before it runs."
                delay={0.2}
              />
              <FeatureCard 
                icon={Layers}
                title="Bitcoin L2"
                description="Fast blocks and full programmability without changing Bitcoin itself. The premier L2 for the BTC economy."
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* BUILD STEPS SECTION */}
        <section className="py-24 px-6 relative">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-r from-orange-600 to-purple-700 rounded-3xl p-12 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-12 opacity-10">
                <Cpu size={300} strokeWidth={1} />
              </div>
              
              <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
                <div className="max-w-xl text-center lg:text-left">
                  <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase leading-none">
                    Ready to Ship <br />on Bitcoin?
                  </h2>
                  <p className="text-orange-100 text-lg mb-8">
                    Get started in minutes with our comprehensive developer toolkit, tutorials, and community support.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                    <a 
                      href="https://www.stacks.co/build/get-started"
                      className="px-8 py-4 bg-black text-white font-bold rounded-sm hover:scale-105 transition-transform flex items-center gap-2"
                    >
                      GET STARTED <ExternalLink size={18} />
                    </a>
                    <button className="px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-sm hover:bg-white/10 transition-all">
                      JOIN DISCORD
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Step 1', task: 'Setup Wallet' },
                    { label: 'Step 2', task: 'Get Testnet BTC' },
                    { label: 'Step 3', task: 'Deploy Clarity' },
                    { label: 'Step 4', task: 'Build Frontend' }
                  ].map((step, i) => (
                    <div key={i} className="bg-black/20 backdrop-blur-sm border border-white/10 p-6 rounded-xl hover:bg-black/30 transition-colors">
                      <div className="text-orange-300 text-[10px] font-black uppercase mb-1">{step.label}</div>
                      <div className="text-white font-bold">{step.task}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-xs">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
                <Blocks className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-black tracking-tighter">STACKS</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Building the decentralized economy on the world's strongest foundation. Verified by Bitcoin.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Developers</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-orange-500">Documentation</a></li>
                <li><a href="#" className="hover:text-orange-500">Clarity Lang</a></li>
                <li><a href="#" className="hover:text-orange-500">Stacks JS</a></li>
                <li><a href="#" className="hover:text-orange-500">GitHub</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Ecosystem</h4>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-orange-500">Foundation</a></li>
                <li><a href="#" className="hover:text-orange-500">Grant Program</a></li>
                <li><a href="#" className="hover:text-orange-500">Xverse Wallet</a></li>
                <li><a href="#" className="hover:text-orange-500">Hiro Tools</a></li>
              </ul>
            </div>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-orange-500/20 transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 text-center md:text-left">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Stacks Foundation. Bitcoin Layer 2.</p>
        </div>
      </footer>
    </div>
  );
}