import React, { useState } from 'react';
import { Check, HelpCircle, Sliders, Shield, Zap, Landmark, ArrowRight, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export default function PricingView() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  const plans = [
    {
      id: "plan-starter",
      name: "Starter Corridor",
      desc: "Ideal for growth stage platforms and cross-border startups.",
      monthlyPrice: 1500,
      annualPrice: 1200, // Per month
      features: [
        "Up to $10M Monthly clearing volume",
        "3 Virtual multi-currency accounts",
        "0.15% Standard FX corridor spreads",
        "Next-business-day settlements",
        "Standard JSON API integrations",
        "General email support"
      ],
      icon: <Zap className="w-5 h-5 text-[#3B82F6]" />,
      isPopular: false
    },
    {
      id: "plan-pro",
      name: "Institutional Pro",
      desc: "For high-frequency enterprises requiring automated sweeping.",
      monthlyPrice: 4500,
      annualPrice: 3800, // Per month
      features: [
        "Up to $150M Monthly clearing volume",
        "Unlimited Virtual multi-currency vaults",
        "0.05% Prime FX corridor spreads",
        "Sub-second ledger routing matched",
        "Real-time USTB overnight yield sweeps",
        "Continuous automated OFAC compliance checks",
        "Dedicated clearing partner support (24/7)"
      ],
      icon: <Sliders className="w-5 h-5 text-[#00E676]" />,
      isPopular: true
    },
    {
      id: "plan-enterprise",
      name: "Sovereign Enterprise",
      desc: "Bespoke structures for clearing houses, funds, and multi-nationals.",
      priceOverride: "Custom Rates",
      features: [
        "Unlimited Monthly clearing volume",
        "Bankruptcy-remote multi-sig custody vaults",
        "Interbank prime FX raw spreads",
        "MPC secure cryptographic ledger keys",
        "Sovereign macro model route optimizations",
        "Custom ERP SAP/NetSuite connector blocks",
        "White-glove legal governance & SLA guarantees"
      ],
      icon: <Landmark className="w-5 h-5 text-purple-400" />,
      isPopular: false
    }
  ];

  const featureMatrix = [
    { name: "Monthly Clearing Limit", starter: "Up to $10M", pro: "Up to $150M", enterprise: "Unlimited" },
    { name: "Virtual Multi-Currency Nesting", starter: "3 Accounts", pro: "Unlimited", enterprise: "Unlimited + Multi-Entity" },
    { name: "FX Corridor Spread Rate", starter: "0.15% Spread", pro: "0.05% Prime Spread", enterprise: "Interbank Raw Spread" },
    { name: "SLA Settlement Uptime", starter: "Standard Settlement", pro: "Sub-Second Route Matching", enterprise: "<1.2s Guaranteed SLA" },
    { name: "Overnight Yield Sweeping", starter: false, pro: "4.85% Average APY", enterprise: "Bespoke Portfolio Sweeps" },
    { name: "Cryptographic Vault Keys", starter: "Standard Key Pairs", pro: "Multi-Sig Keys", enterprise: "MPC Ledger Protection" },
    { name: "Custom API & ERP Integration", starter: "Standard REST API", pro: "Full REST & Real-time Webhooks", enterprise: "Custom SAP/NetSuite Connectors" }
  ];

  const toggleFaq = (idx: number) => {
    setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx);
  };

  return (
    <section id="pricing-view-page" className="py-24 bg-[#09090B] px-6 md:px-8 relative min-h-screen">
      <div className="absolute top-0 right-10 w-[400px] h-[400px] bg-[#00E676]/[0.01] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Editorial Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
            <span className="font-mono text-[9px] font-bold text-white tracking-widest uppercase">Apex Clearing Plans</span>
          </div>
          
          <h1 className="font-sans font-bold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            Transparent Institutional Pricing
          </h1>
          
          <p className="font-sans text-sm text-[#B5B5B5] leading-relaxed max-w-2xl mx-auto">
            Choose the routing caliber appropriate for your entity. Save up to 20% by committing to an annual clearing volume structure.
          </p>

          {/* Billing Interval Toggle */}
          <div className="flex items-center justify-center gap-3 pt-6">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`font-sans text-xs font-semibold px-4 py-2 rounded-full transition-all cursor-pointer ${
                billingCycle === 'monthly' ? 'bg-white/10 text-white' : 'text-[#B5B5B5]/50 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className="relative group flex items-center gap-1.5 font-sans text-xs font-semibold px-4 py-2 rounded-full transition-all cursor-pointer"
            >
              <span className={`transition-all ${billingCycle === 'annual' ? 'bg-white/10 text-white px-3 py-1 rounded-full' : 'text-[#B5B5B5]/50 hover:text-white'}`}>
                Annual Volume Billing
              </span>
              <span className="font-mono text-[8px] bg-[#00E676]/15 text-[#00E676] px-2 py-0.5 rounded-md border border-[#00E676]/20 font-bold">
                SAVE 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => {
            const currentPrice = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
            return (
              <div
                key={plan.id}
                id={plan.id}
                className={`bg-[#111113] border rounded-2xl p-6 md:p-8 flex flex-col justify-between transition-all duration-300 relative ${
                  plan.isPopular 
                    ? 'border-[#00E676]/30 shadow-[0_15px_40px_rgba(0,230,118,0.08)] scale-[1.02]' 
                    : 'border-white/6 hover:border-white/12'
                }`}
              >
                {/* Popular choice glow and tag */}
                {plan.isPopular && (
                  <span className="absolute top-4 right-4 font-mono text-[8px] bg-[#00E676]/10 text-[#00E676] px-2.5 py-1 rounded-md border border-[#00E676]/20 font-bold uppercase tracking-widest animate-pulse">
                    MOST POPULAR CORRIDOR
                  </span>
                )}

                <div>
                  <div className="w-10 h-10 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center mb-6">
                    {plan.icon}
                  </div>

                  <h3 className="font-sans font-bold text-lg text-white tracking-tight">{plan.name}</h3>
                  <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-2.5 min-h-[40px]">{plan.desc}</p>

                  {/* Price */}
                  <div className="py-6 border-b border-white/5 mb-6">
                    {plan.priceOverride ? (
                      <span className="font-sans font-bold text-3xl text-white tracking-tight">{plan.priceOverride}</span>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-sans font-bold text-4xl text-white tracking-tight">${currentPrice?.toLocaleString()}</span>
                        <span className="font-sans text-xs text-[#B5B5B5]/60 font-medium">/ month</span>
                      </div>
                    )}
                    {!plan.priceOverride && (
                      <span className="font-mono text-[8px] text-[#B5B5B5]/40 block uppercase tracking-wide mt-1.5">
                        Billed {billingCycle === 'monthly' ? 'monthly' : 'annually ($' + (currentPrice * 12).toLocaleString() + '/yr)'}
                      </span>
                    )}
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-left text-xs text-[#B5B5B5] leading-relaxed">
                        <Check className="w-3.5 h-3.5 text-[#00E676] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button className={`w-full py-3 rounded-xl font-sans text-xs font-bold tracking-wide transition-all mt-8 cursor-pointer ${
                  plan.isPopular 
                    ? 'bg-[#00E676] text-[#09090B] hover:opacity-95 shadow-lg' 
                    : 'bg-white/[0.03] text-white border border-white/10 hover:bg-white/10'
                }`}>
                  {plan.priceOverride ? 'Contact Clearing Desk' : 'Initiate Settlement'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Full Feature Comparison Matrix */}
        <div className="space-y-8 pt-10 border-t border-white/6">
          <div className="text-left">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-bold">COMPREHENSIVE SPECIFICATION MATRIX</span>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight mt-1">Detailed Feature Match</h2>
          </div>

          {/* Mobile-friendly Feature Comparison (shown on small screens) */}
          <div className="md:hidden space-y-4 animate-fade-in">
            {featureMatrix.map((feat, idx) => (
              <div key={idx} className="bg-[#111113] border border-white/6 rounded-2xl p-4.5 space-y-3 shadow-lg">
                <div className="border-b border-white/5 pb-2">
                  <span className="font-sans font-bold text-xs text-white">{feat.name}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-[10px]">
                  <div>
                    <span className="block font-mono text-[8px] text-[#B5B5B5]/40 uppercase font-semibold">Starter</span>
                    <span className="font-mono text-white mt-1.5 block">
                      {typeof feat.starter === 'boolean' ? (
                        feat.starter ? <Check className="w-4 h-4 text-[#00E676]" /> : <Minus className="w-4 h-4 text-white/10" />
                      ) : feat.starter}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[8px] text-[#B5B5B5]/40 uppercase font-semibold">Inst. Pro</span>
                    <span className="font-mono text-[#00E676] font-bold mt-1.5 block">
                      {typeof feat.pro === 'boolean' ? (
                        feat.pro ? <Check className="w-4 h-4 text-[#00E676]" /> : <Minus className="w-4 h-4 text-white/10" />
                      ) : feat.pro}
                    </span>
                  </div>
                  <div>
                    <span className="block font-mono text-[8px] text-[#B5B5B5]/40 uppercase font-semibold">Sovereign</span>
                    <span className="font-mono text-purple-400 font-bold mt-1.5 block">
                      {typeof feat.enterprise === 'boolean' ? (
                        feat.enterprise ? <Check className="w-4 h-4 text-purple-400" /> : <Minus className="w-4 h-4 text-white/10" />
                      ) : feat.enterprise}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Feature Comparison (shown on md and up) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-white/5 text-[#B5B5B5]/40 font-mono text-[9px] uppercase tracking-wider pb-3">
                  <th className="py-3 px-4">Core Service Spec</th>
                  <th className="py-3 px-4">Starter</th>
                  <th className="py-3 px-4">Institutional Pro</th>
                  <th className="py-3 px-4">Sovereign Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white">
                {featureMatrix.map((feat, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.01] transition-all">
                    <td className="py-4 px-4 font-semibold text-[#B5B5B5]">{feat.name}</td>
                    <td className="py-4 px-4 font-mono text-[10px]">
                      {typeof feat.starter === 'boolean' ? (
                        feat.starter ? <Check className="w-4 h-4 text-[#00E676]" /> : <Minus className="w-4 h-4 text-white/10" />
                      ) : feat.starter}
                    </td>
                    <td className="py-4 px-4 font-mono text-[10px] text-[#00E676] font-bold">
                      {typeof feat.pro === 'boolean' ? (
                        feat.pro ? <Check className="w-4 h-4 text-[#00E676]" /> : <Minus className="w-4 h-4 text-white/10" />
                      ) : feat.pro}
                    </td>
                    <td className="py-4 px-4 font-mono text-[10px] text-purple-400 font-bold">
                      {typeof feat.enterprise === 'boolean' ? (
                        feat.enterprise ? <Check className="w-4 h-4 text-purple-400" /> : <Minus className="w-4 h-4 text-white/10" />
                      ) : feat.enterprise}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="space-y-8 pt-10 border-t border-white/6">
          <div className="text-center">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-bold font-semibold">APEX SECURITY &amp; ROUTING FREQUENT QUESTIONS</span>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight mt-1">Frequently Asked Questions</h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = expandedFaqIndex === idx;
              return (
                <div
                  key={idx}
                  onClick={() => toggleFaq(idx)}
                  className="bg-[#111113] border border-white/6 hover:border-white/12 rounded-2xl p-5 text-left cursor-pointer transition-all"
                >
                  <div className="flex justify-between items-center gap-4">
                    <h4 className="font-sans font-bold text-sm text-white tracking-tight">{faq.question}</h4>
                    <span className={`text-[#00E676] transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
                      <HelpCircle className="w-4 h-4" />
                    </span>
                  </div>
                  
                  {isOpen && (
                    <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-3.5 pt-3.5 border-t border-white/5 animate-fade-in">
                      {faq.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
