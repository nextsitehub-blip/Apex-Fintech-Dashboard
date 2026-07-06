import React, { useState } from 'react';
import { Shield, Sparkles, Target, Landmark, Award, ChevronRight } from 'lucide-react';
import { MILESTONES } from '../data';

export default function AboutView() {
  const [activeTimelineYear, setActiveTimelineYear] = useState('2022');

  const principles = [
    {
      title: "Algorithmic Precision",
      desc: "We eliminate guessing. Every route, swap, sweep, and trade is modeled under extreme conditions and optimized programmatically down to under 10ms.",
      icon: <Sparkles className="w-5 h-5 text-[#00E676]" />
    },
    {
      title: "Absolute Custodial Solvency",
      desc: "Your capital is stored exclusively in bankruptcy-remote AA-rated custody accounts. We do not engage in rehypothecation or high-risk lending schemes.",
      icon: <Shield className="w-5 h-5 text-[#3B82F6]" />
    },
    {
      title: "Sovereign Compliance Integration",
      desc: "Our real-time screening ledger matches AML and sanctions restrictions against 150+ legal jurisdictions simultaneously, protecting your network.",
      icon: <Landmark className="w-5 h-5 text-purple-400" />
    }
  ];

  const leadershipTeam = [
    {
      name: "Marcus Sterling",
      title: "Founder & Chief Executive Officer",
      bio: "Former Head of Enterprise Architecture at Goldman Sachs and Clearing Advisor to the Federal Reserve Board of Governors.",
      avatar: "MS"
    },
    {
      name: "Dr. Elena Vance",
      title: "Chief Technology Architect",
      bio: "MIT Computer Science Ph.D. specializing in high-performance distributed ledgers and real-time algorithmic clearing paths.",
      avatar: "EV"
    },
    {
      name: "Siddharth Mehta",
      title: "Head of Global Treasury Suite",
      bio: "Former Director of Liquidity and Cash Management at HSBC, managing cross-border transactions valued above $100B annually.",
      avatar: "SM"
    }
  ];

  return (
    <section id="about-view-page" className="py-24 bg-[#09090B] px-6 md:px-8 relative min-h-screen">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3B82F6]/[0.01] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-20">
        
        {/* Editorial Headline & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
              <span className="font-mono text-[9px] font-bold text-white tracking-widest uppercase">Apex Founders' Vision</span>
            </div>
            
            <h1 className="font-sans font-bold text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              The Genesis of Modern Money.
            </h1>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[#B5B5B5] font-sans text-sm leading-relaxed text-left">
            <p>
              Apex Capital was established in 2020 by a core group of institutional trading architects and distributed computing researchers. We observed a persistent structural flaw: while communications transitioned to instantaneous light speeds, corporate money remained bound to legacy intermediary banking ledgers requiring multiple business days to settle.
            </p>
            <p className="font-sans text-white font-semibold">
              "We believed we could engineer a system to eliminate correspondent clearing hubs entirely. Our vision is a single, direct global ledger for instant settlement and unallocated yield sweeps."
            </p>
            <p>
              Today, Apex serves over 150 elite enterprise clients, managing an aggregate of $18.4B in sovereign-grade capital. Our platform guarantees real-time compliant settlements with zero friction, transforming standard corporate treasuries into active wealth-generation engines.
            </p>
          </div>
        </div>

        {/* Mission vs Vision Split Banner */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-b border-white/6 py-12">
          <div className="space-y-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-2">
              <Target className="w-5 h-5 text-[#00E676]" />
            </div>
            <h3 className="font-sans font-bold text-lg text-white">Our Mission</h3>
            <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed">
              To eliminate financial clearing friction entirely, allowing capital to circulate seamlessly across sovereign entities, platforms, and global corridors in under one second.
            </p>
          </div>

          <div className="space-y-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-2">
              <Award className="w-5 h-5 text-[#3B82F6]" />
            </div>
            <h3 className="font-sans font-bold text-lg text-white">Our Vision</h3>
            <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed">
              To operate as the premier global sovereign ledger node, where unallocated liquidity is algorithmically matched to low-risk treasury bonds, securing the ultimate yield curve.
            </p>
          </div>
        </div>

        {/* Interactive Milestone Timeline */}
        <div className="space-y-8">
          <div className="text-center">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-bold">APEX HISTORIC CHRONOLOGY</span>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight mt-1">Our Journey in Eras</h2>
          </div>

          {/* Timeline Selector buttons */}
          <div className="flex flex-wrap justify-center items-center gap-2 border-b border-white/5 pb-6">
            {MILESTONES.map((milestone) => (
              <button
                key={milestone.year}
                onClick={() => setActiveTimelineYear(milestone.year)}
                className={`px-5 py-2.5 rounded-xl font-sans text-xs font-bold transition-all cursor-pointer ${
                  activeTimelineYear === milestone.year 
                    ? 'bg-white/10 text-white border border-white/15 shadow-md' 
                    : 'text-[#B5B5B5]/50 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {milestone.year}
              </button>
            ))}
          </div>

          {/* Active timeline block */}
          <div className="max-w-2xl mx-auto bg-[#111113] border border-white/6 rounded-2xl p-6 md:p-8 animate-fade-in text-center">
            {MILESTONES.filter(m => m.year === activeTimelineYear).map((m) => (
              <div key={m.year} className="space-y-4">
                <span className="font-mono text-xs text-[#00E676] font-bold tracking-widest uppercase">ERA SUMMARY: {m.year}</span>
                <h3 className="font-sans font-bold text-xl text-white tracking-tight">{m.title}</h3>
                <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed max-w-xl mx-auto">{m.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Core Principles Bento Grid */}
        <div className="space-y-8">
          <div className="text-left">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-bold">APEX INTERNAL MANIFESTO</span>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight mt-1">Our Core Principles</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {principles.map((pr, idx) => (
              <div key={idx} className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 hover:border-white/12 transition-all">
                <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-5">
                  {pr.icon}
                </div>
                <h4 className="font-sans font-bold text-sm text-white tracking-tight">{pr.title}</h4>
                <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-2.5">{pr.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team Grid */}
        <div className="space-y-8">
          <div className="text-left">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-bold">EXECUTIVE GOVERNANCE TEAM</span>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight mt-1">Elite Leadership</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipTeam.map((leader, idx) => (
              <div key={idx} className="bg-[#111113] border border-white/6 rounded-2xl p-5 hover:border-white/12 transition-all text-left flex flex-col justify-between">
                <div>
                  {/* Premium Monochrome initials avatar */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-white/10 to-white/5 flex items-center justify-center font-sans font-bold text-sm text-white border border-white/10 mb-4 shadow-inner shadow-white/10">
                    {leader.avatar}
                  </div>
                  <h4 className="font-sans font-bold text-sm text-white tracking-tight">{leader.name}</h4>
                  <span className="font-mono text-[9px] text-[#00E676] font-semibold block mt-0.5">{leader.title}</span>
                  <p className="font-sans text-[11px] text-[#B5B5B5]/70 leading-relaxed mt-3">{leader.bio}</p>
                </div>
                
                <div className="border-t border-white/5 pt-3.5 mt-4 flex items-center justify-between font-mono text-[8px] text-[#B5B5B5]/30">
                  <span>VERIFIED TRUSTEE</span>
                  <span>APEX NODE ADMIN</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
