import React, { useState } from 'react';
import { Search, Filter, BookOpen, Download, Mail, ArrowRight, CheckCircle } from 'lucide-react';
import { CASE_STUDIES } from '../data';

export default function ResourcesView() {
  const [filterCategory, setFilterCategory] = useState<'All' | 'Case Studies' | 'Whitepapers' | 'Insights'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Newsletter state
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const whitepapers = [
    {
      title: "Liquidity Sweeping Sovereign Mechanics v4.2",
      client: "Apex Research Labs",
      metrics: "PDF Download • 42 Pages • 2.4MB",
      summary: "An in-depth mathematical exploration of overnight USTB sweeps and multi-entity virtual account yield optimization structures.",
      category: "Whitepapers"
    },
    {
      title: "MPC Key Management in Distributed Ledgers",
      client: "Apex Security Group",
      metrics: "PDF Download • 18 Pages • 1.1MB",
      summary: "Securing multi-billion dollar ledger authorizations using Multi-Party Computation and zero-knowledge credentials under 10ms.",
      category: "Whitepapers"
    },
    {
      title: "Eliminating Cross-Border FX Settlement Friction",
      client: "Global Financial corridors Study",
      metrics: "HTML Read • 12 Pages • 500KB",
      summary: "A comparative case-by-case report evaluating SEPA-GATEWAY corridor cost performance against standard SWIFT legacy hops.",
      category: "Insights"
    }
  ];

  const allResources = [
    ...CASE_STUDIES.map(cs => ({ ...cs, category: "Case Studies" })),
    ...whitepapers
  ];

  const filteredResources = allResources.filter(item => {
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory;
    const matchesSearch = 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
    }, 4000);
  };

  return (
    <section id="resources-view-page" className="py-24 bg-[#09090B] px-6 md:px-8 relative min-h-screen">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#3B82F6]/[0.015] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto space-y-16">
        
        {/* Editorial Header */}
        <div className="text-left max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
            <span className="font-mono text-[9px] font-bold text-white tracking-widest uppercase">Apex Clearing Hub</span>
          </div>
          
          <h1 className="font-sans font-bold text-3xl md:text-5xl text-white tracking-tight leading-tight">
            The Knowledge Vault
          </h1>
          
          <p className="font-sans text-sm text-[#B5B5B5] leading-relaxed">
            Access our comprehensive archive of case studies, technical whitepapers, and micro-routing performance studies compiled by our clearing engineering group.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5 pb-6">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 bg-white/[0.02] border border-white/5 p-1 rounded-xl w-full sm:w-auto">
            {(['All', 'Case Studies', 'Whitepapers', 'Insights'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setFilterCategory(cat)}
                className={`px-4 py-2 rounded-lg font-sans text-[10px] font-semibold transition-all cursor-pointer ${
                  filterCategory === cat ? 'bg-white/10 text-white shadow-md' : 'text-[#B5B5B5]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B5B5B5]/40" />
            <input
              type="text"
              placeholder="Search resource titles, summaries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111113] border border-white/8 rounded-xl py-2.5 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all font-sans"
            />
          </div>

        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredResources.length > 0 ? (
            filteredResources.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#111113] border border-white/6 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:border-white/12 relative group overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono text-[9px] text-[#00E676] bg-[#00E676]/5 px-2.5 py-1 rounded-md border border-[#00E676]/10 font-bold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <span className="font-mono text-[8px] text-[#B5B5B5]/30 uppercase font-semibold">VERIFIED RELEASE</span>
                  </div>

                  <h3 className="font-sans font-bold text-base text-white mt-2 tracking-tight group-hover:text-[#00E676] transition-colors duration-300">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[9px] text-[#B5B5B5]/50 block mt-1">Publisher: {item.client}</span>

                  <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-3.5">
                    {item.summary}
                  </p>
                </div>

                <div className="border-t border-white/5 pt-4 mt-6 flex items-center justify-between">
                  <span className="font-mono text-[9px] text-[#3B82F6] font-bold">{item.metrics}</span>
                  <button className="text-white hover:text-[#00E676] flex items-center gap-1 font-mono text-[9px] tracking-wide cursor-pointer">
                    <BookOpen className="w-3.5 h-3.5" /> Open Spec <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-all" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 py-16 text-center font-mono text-[10px] text-[#B5B5B5]/40 uppercase tracking-widest border border-dashed border-white/6 rounded-2xl">
              No treasury resources match your query parameters
            </div>
          )}
        </div>

        {/* Premium Newsletter Card */}
        <div className="bg-[#111113] border border-white/8 rounded-2xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/[0.015] rounded-full blur-[100px] pointer-events-none" />
          
          <div className="text-left space-y-2 max-w-md relative z-10">
            <h3 className="font-sans font-bold text-xl text-white tracking-tight flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#00E676]" /> Corporate Research Circular
            </h3>
            <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed">
              Subscribe to our quarterly macroeconomic research circular, authored directly by our clearing architects. Zero marketing emails, guaranteed.
            </p>
          </div>

          <div className="w-full max-w-sm relative z-10">
            {subscribed ? (
              <div className="bg-[#00E676]/10 border border-[#00E676]/20 rounded-xl p-4 flex items-start gap-3 text-left">
                <CheckCircle className="w-5 h-5 text-[#00E676] shrink-0 mt-0.5" />
                <div>
                  <span className="font-sans font-bold text-xs text-white block">Subscription Confirmed</span>
                  <p className="font-sans text-[11px] text-[#B5B5B5] leading-relaxed mt-0.5">Your email address has been securely added to our priority distribution sequence.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Enter institutional email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#18181B] border border-white/10 rounded-xl py-3 px-4 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all flex-1"
                />
                <button
                  type="submit"
                  className="bg-[#00E676] text-[#09090B] font-sans text-xs font-bold px-5 py-3 rounded-xl hover:opacity-95 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
