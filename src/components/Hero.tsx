import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Zap, ArrowDown } from 'lucide-react';
import DashboardPreview from './DashboardPreview';
import { motion } from 'motion/react';

interface HeroProps {
  setActivePage: (page: string) => void;
}

export default function Hero({ setActivePage }: HeroProps) {
  return (
    <section id="hero-section" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden px-6 md:px-8">
      {/* Background Mesh Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-[#00E676]/5 to-[#3B82F6]/5 rounded-full blur-[160px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute top-12 right-10 w-[300px] h-[300px] bg-indigo-500/[0.03] rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Premium Text Content (5 cols on lg) */}
          <div className="lg:col-span-5 text-left flex flex-col items-start gap-6 relative z-20">
            {/* Tag / Pill */}
            <motion.div 
              initial={{ opacity: 0, y: 15, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#00E676]/20 bg-[#00E676]/5 backdrop-blur-md"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00E676] animate-pulse" />
              <span className="font-mono text-[10px] font-semibold text-[#00E676] tracking-widest uppercase">The Pinnacle of Global Liquidity</span>
            </motion.div>

            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 25, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans font-bold text-4xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-tight text-white"
            >
              Institutional Yield.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E676] via-emerald-300 to-[#3B82F6]">
                Instant Settlement.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans text-sm md:text-base text-[#B5B5B5] leading-relaxed max-w-lg"
            >
              Apex Capital empowers global enterprises, founders, and sovereign portfolios to eliminate settlement drag. Consolidate liquidity, sweep multi-asset yield, and clear cross-border transfers instantly on our zero-friction ledger workspace.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mt-2"
            >
              <motion.button
                id="hero-cta-dashboard"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActivePage('dashboard')}
                className="group relative w-full sm:w-auto px-7 py-3.5 rounded-full font-sans text-xs font-bold tracking-wide text-[#09090B] bg-[#00E676] overflow-hidden shadow-[0_4px_30px_rgba(0,230,118,0.25)] transition-all duration-300 hover:shadow-[0_4px_35px_rgba(0,230,118,0.45)] cursor-pointer"
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Explore Dashboard
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-emerald-400 to-[#00E676] transition-transform duration-500 ease-out" />
              </motion.button>

              <motion.button
                id="hero-cta-contact"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActivePage('contact')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-full font-sans text-xs font-bold tracking-wide text-white border border-white/10 bg-white/[0.02] backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/20 flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg"
              >
                Book Consultation
              </motion.button>
            </motion.div>

            {/* Miniature Trust Anchors */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-2 gap-x-8 gap-y-3 pt-8 border-t border-white/6 w-full max-w-md"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#00E676]" />
                <div>
                  <span className="font-sans font-bold text-xs text-white block">Bank-Grade Custody</span>
                  <span className="font-mono text-[9px] text-[#B5B5B5]/50">Remote escrow accounts</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-[#3B82F6]" />
                <div>
                  <span className="font-sans font-bold text-xs text-white block">Real-time Matching</span>
                  <span className="font-mono text-[9px] text-[#B5B5B5]/50">Sub-second clearings</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Custom Dashboard Preview (7 cols on lg) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 70, damping: 20, delay: 0.2 }}
            className="lg:col-span-7 w-full flex justify-center relative z-10"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#3B82F6]/5 to-[#00E676]/5 rounded-3xl blur-2xl opacity-60 pointer-events-none" />
            <DashboardPreview />
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="hidden md:flex justify-center mt-12"
        >
          <button
            onClick={() => {
              const element = document.getElementById('trust-section');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
              }
            }}
            className="flex flex-col items-center gap-2 text-[#B5B5B5]/40 hover:text-white transition-colors duration-300 group cursor-pointer"
          >
            <span className="font-mono text-[9px] tracking-widest uppercase">DISCOVER APEX PLATFORM</span>
            <ArrowDown className="w-4 h-4 text-[#00E676] animate-bounce" />
          </button>
        </motion.div>

      </div>
    </section>
  );
}
