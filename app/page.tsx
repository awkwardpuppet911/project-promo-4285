import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { 
  ArrowUpRight, 
  Menu, 
  X, 
  Search, 
  Zap, 
  Globe, 
  Layers, 
  ChevronRight, 
  Github, 
  Twitter, 
  Mail,
  ArrowRight,
  Sparkles
} from 'lucide-react';

const categories = ["All Stories", "Ecosystem", "Engineering", "Community", "Research"];

const posts = [
  {
    id: 1,
    title: "The Nakamoto Release: A New Era for Bitcoin L2s",
    excerpt: "Exploring the technical architecture behind the most significant upgrade in Stacks history.",
    category: "Engineering",
    date: "Oct 24, 2023",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=2000",
    readTime: "8 min read"
  },
  {
    id: 2,
    title: "Building sBTC: The Programmable Bitcoin Layer",
    excerpt: "How sBTC unlocks $1T in Bitcoin capital for decentralized applications and DeFi.",
    category: "Research",
    date: "Oct 20, 2023",
    image: "https://images.unsplash.com/photo-1640340434855-6084b1f4901c?auto=format&fit=crop&q=80&w=2000",
    readTime: "12 min read"
  },
  {
    id: 3,
    title: "The Rise of Bitcoin Odynals & Stacks NFTs",
    excerpt: "Understanding the synergy between L1 digital artifacts and L2 smart contracts.",
    category: "Ecosystem",
    date: "Oct 15, 2023",
    image: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?auto=format&fit=crop&q=80&w=2000",
    readTime: "6 min read"
  }
];

export default function StacksBlog() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All Stories");
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 selection:bg-orange-500 selection:text-white font-sans overflow-x-hidden">
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-orange-600 z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#334155 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl py-4 border-b border-white/10' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
              <Layers size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold tracking-tighter uppercase">Stacks<span className="text-orange-600">.</span>Blog</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            {['Ecosystem', 'Developers', 'Foundation', 'Community'].map((item) => (
              <a key={item} href="#" className="hover:text-orange-500 transition-colors uppercase tracking-widest">{item}</a>
            ))}
            <button className="bg-white text-black px-5 py-2 rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 flex items-center gap-2">
              Subscribe <ArrowUpRight size={16} />
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 text-2xl"
          >
            {['Ecosystem', 'Developers', 'Foundation', 'Community'].map((item) => (
              <a key={item} href="#" onClick={() => setIsMenuOpen(false)} className="hover:text-orange-500 font-bold">{item}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10 pt-32 pb-20 px-6">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto mb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-500 text-xs font-bold uppercase tracking-widest mb-6">
                <Sparkles size={14} /> The Bitcoin Layer 2
              </div>
              <h1 className="text-6xl md:text-8xl font-black leading-none mb-8 tracking-tighter">
                CONTENT FROM <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">THE ECOSYSTEM</span>
              </h1>
              <p className="text-slate-400 text-lg md:text-xl max-w-xl leading-relaxed">
                Learn about the latest updates, launches and innovation on the leading Bitcoin Layer 2, Stacks.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-orange-600 rounded-3xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative border border-white/10 rounded-3xl overflow-hidden aspect-[4/3] lg:aspect-square bg-slate-900">
                <img 
                  src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=2000" 
                  className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  alt="Hero"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="text-orange-500 font-bold mb-2">FEATURED STORY</div>
                  <h3 className="text-3xl font-bold mb-4">Building the future of Bitcoin Finance</h3>
                  <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest group/btn">
                    Read Article <ArrowRight size={18} className="group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Filters */}
        <section className="max-w-7xl mx-auto mb-16">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-8">
            <div className="flex flex-wrap gap-4">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeCategory === cat 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-white/5 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-orange-500" size={18} />
              <input 
                type="text" 
                placeholder="Search articles..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-12 pr-6 outline-none focus:border-orange-500 transition-colors w-full md:w-64"
              />
            </div>
          </div>
        </section>

        {/* Post Grid */}
        <section className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-video rounded-2xl overflow-hidden mb-6">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-md bg-black/60 backdrop-blur-md text-xs font-bold text-orange-500 uppercase">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-500 mb-3 uppercase tracking-tighter">
                <span>{post.date}</span>
                <span className="w-1 h-1 bg-slate-700 rounded-full" />
                <span>{post.readTime}</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 group-hover:text-orange-500 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                {post.excerpt}
              </p>
              <div className="flex items-center gap-2 text-sm font-bold group-hover:gap-4 transition-all">
                READ MORE <ChevronRight size={16} />
              </div>
            </motion.article>
          ))}
        </section>

        {/* Newsletter Section */}
        <section className="max-w-7xl mx-auto mt-32">
          <div className="bg-gradient-to-br from-orange-600/20 to-transparent border border-orange-500/20 rounded-[3rem] p-12 md:p-24 relative overflow-hidden">
            <div className="absolute -right-20 -top-20 w-80 h-80 bg-orange-600 rounded-full blur-[120px] opacity-20" />
            
            <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-black mb-6">STAY UPDATED ON <br />THE ECOSYSTEM.</h2>
                <p className="text-slate-400 text-lg">Join 40,000+ developers and Bitcoiners receiving the Stacks newsletter every week.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-orange-500 transition-colors"
                />
                <button className="bg-white text-black font-black px-8 py-4 rounded-2xl hover:bg-orange-500 hover:text-white transition-all transform hover:scale-105">
                  SUBSCRIBE
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 pt-20 pb-10 px-6 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
            <div className="col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-6 h-6 bg-orange-600 rounded-full flex items-center justify-center">
                  <Layers size={14} className="text-white" />
                </div>
                <span className="font-bold tracking-tighter uppercase">Stacks</span>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed">
                Stacks is a Bitcoin L2 that enables smart contracts and decentralized applications to use Bitcoin as an asset and settle transactions on the Bitcoin blockchain.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Protocol</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Stacks 101</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Whitepapers</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Community</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><a href="#" className="hover:text-orange-500 transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Governance</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Events</a></li>
                <li><a href="#" className="hover:text-orange-500 transition-colors">Grants</a></li>
              </ul>
            </div>
            <div className="col-span-2 lg:col-span-1">
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest">Connect</h4>
              <div className="flex gap-4">
                {[Twitter, Github, Mail, Globe].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-orange-500 transition-all text-slate-400 hover:text-white">
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
            <p className="text-slate-600 text-xs">© 2023 Stacks Ecosystem. All rights reserved.</p>
            <div className="flex gap-8 text-xs text-slate-600">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        
        body {
          font-family: 'Space Grotesk', sans-serif;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #050505;
        }

        ::-webkit-scrollbar-thumb {
          background: #1e293b;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #f97316;
        }
      `}</style>
    </div>
  );
}