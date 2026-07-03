import React, { useState } from 'react';
import { 
  ShieldCheck, Globe, Briefcase, Zap, Layers, CheckCircle, Fingerprint, 
  ArrowRight, Coins, Sliders, ShieldAlert, Sparkles, TrendingUp
} from 'lucide-react';
import { SOLUTIONS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

// Add the remaining solutions to match the requested 10
const ALL_SOLUTIONS = [
  ...SOLUTIONS,
  {
    id: "lending",
    title: "Capital Lending",
    category: "Corporate Credit",
    description: "Automated credit line underwriting and bespoke corporate loan facilities mapped instantly to balance sheet strength.",
    iconName: "Coins",
    metrics: "2.4% standard interest margin",
    detailedPoints: ["Instant automated balance underwriting", "Multi-tranche debt allocation", "Amortization schedule calculators"]
  },
  {
    id: "risk-management",
    title: "Risk Management",
    category: "Sovereign Hedging",
    description: "Real-time Value at Risk (VaR) mapping, extreme scenario stress testing, and structured hedging across 180+ asset types.",
    iconName: "Sliders",
    metrics: "99.999% hedging accuracy",
    detailedPoints: ["Live risk metrics reporting", "Automated forward contract options", "Derivative hedge calculators"]
  },
  {
    id: "ai-analytics",
    title: "AI Predictive Analytics",
    category: "Macro Modeling",
    description: "Sovereign-grade macro models evaluate money velocity, interest rates, and yield curves to predict target movements.",
    iconName: "Sparkles",
    metrics: "84% predictive matching",
    detailedPoints: ["Global rate vector analysis", "Liquidity event tracking", "Auto-alert volatility indexes"]
  }
];

export default function Solutions() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedSolution, setSelectedSolution] = useState<typeof ALL_SOLUTIONS[0] | null>(null);

  // Map icon strings to actual Lucide Icons
  const getIcon = (name: string) => {
    switch(name) {
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-[#00E676]" />;
      case 'Globe': return <Globe className="w-5 h-5 text-[#3B82F6]" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-purple-400" />;
      case 'Zap': return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Layers': return <Layers className="w-5 h-5 text-indigo-400" />;
      case 'CheckCircle': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'Fingerprint': return <Fingerprint className="w-5 h-5 text-rose-400" />;
      case 'Coins': return <Coins className="w-5 h-5 text-[#00E676]" />;
      case 'Sliders': return <Sliders className="w-5 h-5 text-[#3B82F6]" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-purple-400" />;
      default: return <Briefcase className="w-5 h-5 text-[#00E676]" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <section id="solutions-section" className="py-24 bg-[#09090B] relative px-6 md:px-8">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/[0.015] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Title */}
        <div className="text-left mb-16 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
            <span className="font-mono text-[9px] font-bold text-white tracking-widest uppercase">Apex Suite Portfolio</span>
          </div>
          <h2 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-[1.1]">
            Our Solutions Portfolio.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E676] to-[#3B82F6]">
              Modular Financial Engineering.
            </span>
          </h2>
          <p className="font-sans text-sm text-[#B5B5B5] leading-relaxed mt-4 max-w-2xl">
            Click on any solution below to preview live architectural blueprints, custom asset tracking pipelines, and high-performance metrics.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {ALL_SOLUTIONS.map((solution, idx) => {
            const isHovered = hoveredCard === solution.id;
            
            // Generate some beautiful visual cards depending on index
            return (
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -4, borderColor: "rgba(0, 230, 118, 0.25)", backgroundColor: "#151518" }}
                key={solution.id}
                id={`solution-${solution.id}`}
                onClick={() => setSelectedSolution(solution)}
                onMouseEnter={() => setHoveredCard(solution.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="group relative bg-[#111113] border border-white/6 rounded-2xl p-6 transition-all duration-300 cursor-pointer overflow-hidden flex flex-col justify-between shadow-lg"
              >
                {/* Subtle Interactive Ambient Hover Light */}
                <div 
                  className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00E676] to-[#3B82F6] transition-transform duration-500 ease-out ${
                    isHovered ? 'translate-y-0' : '-translate-y-full'
                  }`}
                />
                
                {/* Visual Content Block */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      {getIcon(solution.iconName)}
                    </div>
                    <span className="font-mono text-[9px] text-[#00E676] bg-[#00E676]/5 px-2.5 py-1 rounded-md border border-[#00E676]/10">
                      {solution.metrics}
                    </span>
                  </div>

                  <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-semibold block">
                    {solution.category}
                  </span>
                  
                  <h3 className="font-sans font-bold text-lg text-white mt-1.5 tracking-tight group-hover:text-[#00E676] transition-colors duration-300">
                    {solution.title}
                  </h3>

                  <p className="font-sans text-xs text-[#B5B5B5]/75 leading-relaxed mt-2.5">
                    {solution.description}
                  </p>
                </div>

                {/* Handcrafted Visual Asset (Different Wireframe for Each Card Type) */}
                <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                  <div className="flex gap-1.5">
                    {solution.detailedPoints.slice(0, 2).map((pt, pIdx) => (
                      <span key={pIdx} className="font-mono text-[8px] bg-white/[0.02] text-[#B5B5B5]/60 px-2 py-0.5 rounded border border-white/5">
                        {pt}
                      </span>
                    ))}
                  </div>
                  <span className="text-[#B5B5B5]/40 group-hover:text-[#00E676] transition-colors duration-300 flex items-center gap-1 text-[10px] font-mono">
                    Blueprints <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Modal Sheet for Blueprints Display */}
        <AnimatePresence>
          {selectedSolution && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-[#09090B]/90 backdrop-blur-md flex items-center justify-center p-4"
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className="bg-[#111113] border border-white/12 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 md:p-8 relative"
              >
                
                <button
                  onClick={() => setSelectedSolution(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg text-[#B5B5B5] hover:text-white hover:bg-white/5 transition-all cursor-pointer text-xs font-mono border border-white/5 bg-white/[0.02]"
                >
                  Close (ESC)
                </button>

                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center">
                    {getIcon(selectedSolution.iconName)}
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest">{selectedSolution.category}</span>
                    <h3 className="font-sans font-bold text-2xl text-white tracking-tight">{selectedSolution.title} Blueprint</h3>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-[#18181B] border border-white/5 rounded-xl p-5">
                    <span className="font-mono text-[10px] text-[#00E676] block mb-2 font-semibold">CORE PLATFORM ARCHITECTURE</span>
                    <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed">
                      {selectedSolution.description} Integrating directly into corporate ERP modules, this segment guarantees zero-lag clearing across multiple corridors, continuous real-time ledger auditing, and secure yield generation profiles.
                    </p>
                  </div>

                  {/* Simulated Wireframe Map */}
                  <div className="border border-white/8 rounded-xl p-4 bg-[#09090B] font-mono text-[10px]">
                    <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
                      <span className="text-[#00E676] flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" /> SWEEP_CORRIDOR_READY
                      </span>
                      <span className="text-[#B5B5B5]/40">PIPELINE VERIFICATION: OK</span>
                    </div>

                    {/* Wireframe Box Visualization */}
                    <div className="grid grid-cols-3 gap-2 text-center py-4 text-[9px]">
                      <div className="border border-white/8 bg-white/[0.01] p-2.5 rounded-lg">
                        <span className="text-[#B5B5B5]/50 block">Inflow Terminal</span>
                        <strong className="text-white block mt-1">Multi-Entity</strong>
                      </div>
                      <div className="border border-[#00E676]/30 bg-[#00E676]/5 p-2.5 rounded-lg flex flex-col justify-center items-center">
                        <span className="text-[#00E676] block">Apex Router</span>
                        <strong className="text-white block mt-1">1.2s Hold</strong>
                      </div>
                      <div className="border border-white/8 bg-white/[0.01] p-2.5 rounded-lg">
                        <span className="text-[#B5B5B5]/50 block">Output Corridor</span>
                        <strong className="text-white block mt-1">Clearing Completed</strong>
                      </div>
                    </div>

                    <div className="bg-white/[0.02] border border-white/5 p-3 rounded-lg text-left mt-2">
                      <span className="text-[#B5B5B5] block mb-1">Algorithmic Optimizations:</span>
                      <ul className="list-disc pl-4 space-y-1 text-[#B5B5B5]/80">
                        <li>Automated sweeps trigger at 24:00 UTC</li>
                        <li>Cross-currency spreads locked within 0.05% of prime market mid-rates</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="font-mono text-[10px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold block">INTEGRATION BLUEPRINT SPECS</span>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedSolution.detailedPoints.map((pt, idx) => (
                        <div key={idx} className="bg-white/[0.01] border border-white/5 rounded-lg p-3 text-left">
                          <span className="font-mono text-[10px] text-[#3B82F6] block">0{idx+1}_SPEC</span>
                          <p className="font-sans text-xs text-white font-semibold mt-1">{pt}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-white/6 pt-5 flex items-center justify-between">
                    <div className="text-left">
                      <span className="font-mono text-[9px] text-[#B5B5B5]/40 block uppercase">Estimated deployment timeframe</span>
                      <strong className="text-white font-sans text-sm block mt-0.5">Under 48 Hours</strong>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedSolution(null)}
                      className="px-5 py-2.5 bg-[#00E676] text-[#09090B] font-sans text-xs font-bold rounded-lg hover:shadow-lg transition-all cursor-pointer"
                    >
                      Confirm Blueprint Setup
                    </motion.button>
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
