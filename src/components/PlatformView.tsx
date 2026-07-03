import React, { useState } from 'react';
import { 
  ArrowRight, ShieldCheck, Cpu, Sliders, RefreshCw, Layers, CheckCircle, Sparkles, Server, Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Stage {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  desc: string;
  metric: string;
}

export default function PlatformView() {
  const [activeStageId, setActiveStageId] = useState<string>('stage-inflow');

  const stages: Stage[] = [
    {
      id: 'stage-inflow',
      num: '01',
      title: 'Enterprise Multi-Entity Inflow',
      subtitle: 'Virtual Account Nesting',
      desc: 'Sovereign entities and corporate entities sweep cash balances from local clearing systems (ACH, SEPA, Fedwire) instantly into secure global virtual vaults.',
      metric: 'Clearing Time: <100ms'
    },
    {
      id: 'stage-compliance',
      num: '02',
      title: 'Automated Sanctions Compliance',
      subtitle: 'Continuous Real-Time AML Check',
      desc: 'Our automated clearing engine screens entities against continuous OFAC, sanctions, and PEP databases, verifying key security constraints in parallel.',
      metric: 'Execution Time: 12ms'
    },
    {
      id: 'stage-routing',
      num: '03',
      title: 'Dynamic Liquidity Routing',
      subtitle: 'Optimized Path Matching',
      desc: 'Algorithmically chooses the most cost-effective routing path. Completely avoids intermediate correspondent fee networks and slow regional hops.',
      metric: 'Spread Saving: +0.22%'
    },
    {
      id: 'stage-yield',
      num: '04',
      title: 'Yield Sweep & Allocation',
      subtitle: 'Yield Optimization Engine',
      desc: 'Unallocated cash is programmatically swept into overnight treasury pools (USTB), ensuring your balance sheet is continuously generating high yields.',
      metric: 'Average APY: 4.85%'
    }
  ];

  return (
    <section id="platform-section" className="py-24 bg-[#09090B] border-b border-white/6 relative px-6 md:px-8">
      {/* Visual glowing light elements */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-[#3B82F6]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/10 w-[400px] h-[400px] bg-[#00E676]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header Block */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
            <span className="font-mono text-[9px] font-bold text-[#00E676] tracking-widest uppercase">Apex Architecture Engine</span>
          </div>
          <h2 className="font-sans font-bold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            How Apex Accelerates Liquidity
          </h2>
          <p className="font-sans text-sm text-[#B5B5B5] leading-relaxed max-w-2xl mx-auto mt-4">
            We bypass legacy correspondent banking blocks. Observe our automated pipeline route cash instantly through compliance validation, matching, and dynamic sweeps.
          </p>
        </div>

        {/* Interactive Storyteller & Diagram Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Sticky Stage Guides (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-center gap-4 relative z-20">
            {stages.map((stage) => {
              const isActive = activeStageId === stage.id;
              return (
                <div
                  key={stage.id}
                  id={`stage-card-${stage.id}`}
                  onClick={() => setActiveStageId(stage.id)}
                  className="relative p-5 text-left cursor-pointer transition-all duration-300 flex items-start gap-4 rounded-2xl select-none"
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeStageBg"
                      className="absolute inset-0 bg-[#111113] border border-[#00E676]/30 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
                      style={{ zIndex: -1 }}
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                  <div className={`font-mono text-sm font-bold shrink-0 mt-0.5 ${isActive ? 'text-[#00E676]' : 'text-[#B5B5B5]/30'}`}>
                    {stage.num}
                  </div>
                  <div>
                    <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">{stage.subtitle}</span>
                    <h3 className={`font-sans font-bold text-sm tracking-tight mt-1 transition-colors duration-300 ${isActive ? 'text-white' : 'text-[#B5B5B5]/70 hover:text-white'}`}>
                      {stage.title}
                    </h3>
                    
                    {isActive && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        transition={{ duration: 0.25 }}
                        className="mt-3 overflow-hidden"
                      >
                        <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed">
                          {stage.desc}
                        </p>
                        <div className="flex items-center gap-2 mt-4">
                          <span className="font-mono text-[9px] text-[#00E676] bg-[#00E676]/5 px-2.5 py-1 rounded-md border border-[#00E676]/10 font-bold">
                            {stage.metric}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: High-Contrast Dynamic Wireframe Diagram (7 cols) */}
          <div className="lg:col-span-7 flex items-center justify-center">
            <div id="architecture-diagram" className="w-full bg-[#111113] border border-white/8 rounded-2xl p-6 backdrop-blur-xl relative overflow-hidden flex flex-col justify-between min-h-[460px] shadow-2xl">
              <div className="absolute top-0 right-0 w-60 h-60 bg-[#3B82F6]/5 rounded-full blur-[80px] pointer-events-none" />
              
              {/* Wireframe Header */}
              <div className="flex items-center justify-between border-b border-white/6 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                  <span className="font-mono text-[9px] text-white tracking-widest uppercase">CORRIDOR_MAPPER v4.0</span>
                </div>
                <div className="flex gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
                </div>
              </div>

              {/* Dynamic Pipeline Content depending on Active Stage */}
              <div className="flex-1 flex flex-col justify-center py-6 relative">
                <AnimatePresence mode="wait">
                  {activeStageId === 'stage-inflow' && (
                    <motion.div
                      key="stage-inflow"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="space-y-6"
                    >
                      <div className="flex items-center justify-center gap-4">
                        {/* Subaccount Nodes */}
                        <div className="flex flex-col gap-2">
                          <div className="bg-white/[0.02] border border-white/8 p-2.5 rounded-lg text-center font-mono text-[8px] text-[#B5B5B5] w-28">
                            Entity Alpha (USD)
                            <span className="text-white block mt-0.5 font-bold">$4.2M</span>
                          </div>
                          <div className="bg-white/[0.02] border border-white/8 p-2.5 rounded-lg text-center font-mono text-[8px] text-[#B5B5B5] w-28">
                            Entity Beta (EUR)
                            <span className="text-white block mt-0.5 font-bold">€1.8M</span>
                          </div>
                        </div>
                        
                        {/* Active Connection Vectors */}
                        <div className="flex-1 flex items-center justify-center relative">
                          <div className="h-[2px] bg-gradient-to-r from-white/10 to-[#00E676] flex-1 relative">
                            <motion.div 
                              initial={{ left: 0 }}
                              animate={{ left: "100%" }}
                              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                              className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#00E676] rounded-full shadow-[0_0_8px_#00E676]" 
                            />
                          </div>
                        </div>

                        {/* Unified Virtual Vault */}
                        <div className="bg-[#18181B] border-2 border-dashed border-[#00E676] p-4 rounded-xl text-center w-40 relative shadow-[0_0_20px_rgba(0,230,118,0.08)]">
                          <Server className="w-5 h-5 text-[#00E676] mx-auto mb-2" />
                          <span className="font-sans font-bold text-xs text-white block">Apex Vault Node</span>
                          <span className="font-mono text-[8px] text-[#B5B5B5]/60 mt-0.5 block">VIRT-LEDG-881</span>
                        </div>
                      </div>
                      <span className="font-mono text-[9px] text-[#B5B5B5]/40 text-center block uppercase mt-4">Balances swept programmatically on trigger sweeps</span>
                    </motion.div>
                  )}

                  {activeStageId === 'stage-compliance' && (
                    <motion.div
                      key="stage-compliance"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="space-y-6 text-center"
                    >
                      <div className="max-w-md mx-auto bg-[#18181B] border border-white/6 rounded-xl p-5 relative overflow-hidden">
                        <div className="absolute top-2 right-2 flex items-center gap-1 bg-[#00E676]/10 px-2 py-0.5 rounded font-mono text-[8px] text-[#00E676]">
                          <CheckCircle className="w-3 h-3 animate-pulse" /> VERIFIED
                        </div>

                        <Cpu className="w-8 h-8 text-purple-400 mx-auto mb-3 animate-spin-slow" />
                        <span className="font-sans font-bold text-xs text-white block">AML compliance checking queue</span>
                        
                        <div className="grid grid-cols-2 gap-2 mt-4 text-left font-mono text-[9px] text-[#B5B5B5] border-t border-white/5 pt-4">
                          <div className="flex justify-between border-r border-white/5 pr-2">
                            <span>Sanctions Scan:</span>
                            <span className="text-[#00E676] font-bold">PASS (100%)</span>
                          </div>
                          <div className="flex justify-between pl-2">
                            <span>Risk Scorecard:</span>
                            <span className="text-[#00E676] font-bold">0.02% (SAFE)</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStageId === 'stage-routing' && (
                    <motion.div
                      key="stage-routing"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="space-y-6"
                    >
                      {/* Routing paths */}
                      <div className="relative border border-white/6 bg-[#09090B] rounded-xl p-4 font-mono text-[9px] text-[#B5B5B5]">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-white font-bold">ROUTING ALGORITHM DECISION</span>
                          <span className="text-[#3B82F6] animate-pulse">ACTIVE</span>
                        </div>
                        
                        <div className="space-y-2">
                          <div className="flex justify-between items-center p-2 rounded bg-[#18181B] border border-white/5">
                            <span className="flex items-center gap-1 text-[#00E676] font-bold">
                              <Zap className="w-3.5 h-3.5 animate-bounce" /> Apex Optimal Route
                            </span>
                            <span>Hop: Direct / Fee: $0.00 / time: 1.2s</span>
                          </div>
                          <div className="flex justify-between items-center p-2 rounded bg-[#18181B]/40 opacity-40">
                            <span>Legacy Correspondent</span>
                            <span>Hops: 3 / Fee: $125.00 / time: 48h</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeStageId === 'stage-yield' && (
                    <motion.div
                      key="stage-yield"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                      className="space-y-6 text-center"
                    >
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#00E676]/10 border border-[#00E676]/20 rounded-full font-mono text-[9px] text-[#00E676] mb-3">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" /> SWEEP TRIGGER EVENT: COMPLETED
                      </div>

                      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
                        <div className="bg-[#18181B] border border-white/6 rounded-xl p-4">
                          <span className="font-mono text-[9px] text-[#B5B5B5]/60 block uppercase">US Treasuries Yield</span>
                          <span className="font-sans font-bold text-lg text-[#00E676] block mt-1">4.85% APY</span>
                        </div>
                        <div className="bg-[#18181B] border border-white/6 rounded-xl p-4">
                          <span className="font-mono text-[9px] text-[#B5B5B5]/60 block uppercase">Continuous Liquid sweeps</span>
                          <span className="font-sans font-bold text-lg text-white block mt-1">24h Swaps</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Wireframe Footer */}
              <div className="flex items-center justify-between border-t border-white/6 pt-4 font-mono text-[8px] text-[#B5B5B5]/40 mt-4">
                <span>PIPELINE TELEMETRY: COMPLETE</span>
                <span>SYSTEM HEALTH: 100%</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
