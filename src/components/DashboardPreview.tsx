import React, { useState, useEffect } from 'react';
import { ArrowUpRight, ArrowDownLeft, Activity, ShieldAlert, Sparkles, Send, CheckCircle, RefreshCw, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function DashboardPreview() {
  const [transferAmount, setTransferAmount] = useState('150,000');
  const [recipient, setRecipient] = useState('Acme Corp Europe');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'cashflow' | 'performance'>('cashflow');
  const [selectedAsset, setSelectedAsset] = useState<number | null>(null);

  // Live indicators for dynamic system
  const [latency, setLatency] = useState(12);
  const [blockNum, setBlockNum] = useState(8841);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setLatency(prev => {
        const diff = Math.random() > 0.5 ? 1 : -1;
        const next = prev + diff;
        return next >= 10 && next <= 15 ? next : prev;
      });
      if (Math.random() > 0.8) {
        setBlockNum(prev => prev + 1);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Portfolio Allocation
  const assets = [
    { name: "US Treasuries", allocation: 40, color: "bg-[#00E676]", glow: "shadow-[0_0_12px_rgba(0,230,118,0.4)]", val: "$7.42B" },
    { name: "Global Sovereign", allocation: 25, color: "bg-[#3B82F6]", glow: "shadow-[0_0_12px_rgba(59,130,246,0.4)]", val: "$4.63B" },
    { name: "Liquid Cash Yield", allocation: 20, color: "bg-purple-500", glow: "shadow-[0_0_12px_rgba(168,85,247,0.4)]", val: "$3.71B" },
    { name: "Strategic Equities", allocation: 15, color: "bg-amber-500", glow: "shadow-[0_0_12px_rgba(245,158,11,0.4)]", val: "$2.78B" },
  ];

  const recentTx = [
    { id: "TX-9021", name: "Acme Corp Europe", type: "out", amount: "$12,450,000", date: "Just now", status: "Completed" },
    { id: "TX-9020", name: "Global Logistics Inc", type: "in", amount: "$4,850,000", date: "10m ago", status: "Completed" },
    { id: "TX-9018", name: "VC Capital Call", type: "out", amount: "$7,500,000", date: "1h ago", status: "Pending" },
  ];

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transferAmount || isProcessing) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
      }, 4000);
    }, 2000);
  };

  return (
    <div 
      id="dashboard-preview-container" 
      onMouseMove={handleMouseMove}
      className="relative w-full max-w-5xl mx-auto rounded-2xl border border-white/8 bg-[#111113]/80 p-5 md:p-6 backdrop-blur-2xl shadow-[0_30px_100px_rgba(0,0,0,0.8)] overflow-hidden group transition-all"
    >
      {/* Dynamic Cursor Light Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(350px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 230, 118, 0.05), transparent 80%)`,
        }}
      />

      {/* Visual Glare Layer */}
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-[#00E676]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-[#3B82F6]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.015),rgba(0,0,0,0))]" />

      {/* Header Panel */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/6 pb-5 mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#00E676] animate-pulse" />
          <div>
            <h3 className="font-sans font-bold text-sm tracking-tight text-white flex items-center gap-1.5">
              APEX LIQUIDITY LEDGER <span className="text-[10px] bg-white/5 text-[#B5B5B5] px-2 py-0.5 rounded-md font-mono font-normal">v4.2-LIVE</span>
            </h3>
            <p className="font-mono text-[10px] text-[#B5B5B5]/60 uppercase tracking-wider mt-0.5">Real-time enterprise banking workspace</p>
          </div>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5 bg-white/[0.03] p-1 rounded-lg border border-white/5 self-start">
          <button
            onClick={() => setActiveTab('cashflow')}
            className={`px-3 py-1.5 rounded-md font-sans text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'cashflow' ? 'bg-white/10 text-white shadow' : 'text-[#B5B5B5]/60 hover:text-white'
            }`}
          >
            Cashflow Trends
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className={`px-3 py-1.5 rounded-md font-sans text-[10px] font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'performance' ? 'bg-white/10 text-white shadow' : 'text-[#B5B5B5]/60 hover:text-white'
            }`}
          >
            Model Yield
          </button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 relative z-10">
        
        {/* Left Col - Charts & Metrics (7 cols) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          
          {/* Key Indicators */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 hover:bg-white/[0.04] transition-all">
              <span className="font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest block">Available Cash</span>
              <span className="font-sans font-bold text-lg text-white mt-1 block tracking-tight">$4.85B</span>
              <span className="font-mono text-[9px] text-[#00E676] flex items-center gap-0.5 mt-0.5 font-medium">
                <ArrowUpRight className="w-2.5 h-2.5" /> +14.2%
              </span>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 hover:bg-white/[0.04] transition-all">
              <span className="font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest block">Yield Rate (APY)</span>
              <span className="font-sans font-bold text-lg text-white mt-1 block tracking-tight">5.14%</span>
              <span className="font-mono text-[9px] text-[#00E676] flex items-center gap-0.5 mt-0.5 font-medium">
                <ArrowUpRight className="w-2.5 h-2.5" /> High
              </span>
            </div>
            <div className="bg-white/[0.02] border border-white/5 rounded-xl p-3 hover:bg-white/[0.04] transition-all">
              <span className="font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest block">Risk Threshold</span>
              <span className="font-sans font-bold text-lg text-white mt-1 block tracking-tight">0.82%</span>
              <span className="font-mono text-[9px] text-[#3B82F6] flex items-center gap-0.5 mt-0.5 font-medium">
                Stable
              </span>
            </div>
          </div>

          {/* Main Visualizer Panel */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex-1 flex flex-col justify-between min-h-[220px]">
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="font-sans font-bold text-xs tracking-tight text-white block">
                  {activeTab === 'cashflow' ? 'USD Cumulative Inflow vs Outflow' : 'Portfolio Yield Growth Curve'}
                </span>
                <span className="font-mono text-[9px] text-[#B5B5B5]/50 uppercase tracking-wide">Dynamic real-time vectoring</span>
              </div>
              <div className="flex gap-2 font-mono text-[9px]">
                <span className="flex items-center gap-1 text-[#00E676] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00E676]" /> Inflows
                </span>
                <span className="flex items-center gap-1 text-[#3B82F6] font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]" /> Outflows
                </span>
              </div>
            </div>

            {/* Custom SVG Chart */}
            <div className="h-32 w-full mt-2 relative">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 400 120" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="emerald-glow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E676" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#00E676" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="blue-glow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {activeTab === 'cashflow' ? (
                  <>
                    {/* Grid Lines */}
                    <line x1="0" y1="20" x2="400" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="0" y1="60" x2="400" y2="60" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3,3" />
                    <line x1="0" y1="100" x2="400" y2="100" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3,3" />

                    {/* Area Paths */}
                    <motion.path
                      key={`area-emerald-${activeTab}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8 }}
                      d="M 0 100 Q 80 40, 160 80 T 320 20 T 400 30 L 400 120 L 0 120 Z"
                      fill="url(#emerald-glow)"
                    />
                    <motion.path
                      key={`area-blue-${activeTab}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8 }}
                      d="M 0 120 Q 70 80, 140 110 T 280 40 T 400 50 L 400 120 L 0 120 Z"
                      fill="url(#blue-glow)"
                    />

                    {/* Line Paths */}
                    <motion.path
                      key={`line-emerald-${activeTab}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                      d="M 0 100 Q 80 40, 160 80 T 320 20 T 400 30"
                      fill="none"
                      stroke="#00E676"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <motion.path
                      key={`line-blue-${activeTab}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                      d="M 0 120 Q 70 80, 140 110 T 280 40 T 400 50"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />

                    {/* Dots indicators */}
                    <circle cx="320" cy="20" r="4.5" fill="#09090B" stroke="#00E676" strokeWidth="2.5" className="animate-pulse" />
                    <circle cx="280" cy="40" r="4.5" fill="#09090B" stroke="#3B82F6" strokeWidth="2.5" />
                  </>
                ) : (
                  <>
                    <line x1="0" y1="30" x2="400" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    <line x1="0" y1="80" x2="400" y2="80" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                    
                    {/* Steady upward curve */}
                    <motion.path
                      key={`area-yield-${activeTab}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.8 }}
                      d="M 0 110 Q 100 95, 200 60 T 400 15 L 400 120 L 0 120 Z"
                      fill="url(#emerald-glow)"
                    />
                    <motion.path
                      key={`line-yield-${activeTab}`}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                      d="M 0 110 Q 100 95, 200 60 T 400 15"
                      fill="none"
                      stroke="#00E676"
                      strokeWidth="3"
                    />
                    <circle cx="400" cy="15" r="5" fill="#09090B" stroke="#00E676" strokeWidth="3" />
                  </>
                )}
              </svg>
            </div>

            {/* Time stamps */}
            <div className="flex justify-between items-center font-mono text-[9px] text-[#B5B5B5]/40 mt-1">
              <span>08:00 AM</span>
              <span>11:00 AM</span>
              <span>02:00 PM</span>
              <span>05:00 PM</span>
              <span>08:00 PM (LATEST)</span>
            </div>
          </div>

          {/* AI Insights Panel */}
          <div className="bg-gradient-to-r from-purple-950/25 to-blue-950/25 border border-purple-500/15 rounded-xl p-4 flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/25 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
            </div>
            <div>
              <span className="font-sans font-bold text-xs text-white block">APEX CO-PILOT ANALYSIS</span>
              <p className="text-[11px] text-[#B5B5B5] leading-relaxed mt-1">
                "Cross-border EUR settlements optimized using corridor route <strong className="text-[#00E676]">#920-SEPA</strong>. Yield swept into short-term USTB, gaining an incremental <strong className="text-white">+$12.4K</strong> today."
              </p>
            </div>
          </div>

        </div>

        {/* Right Col - Portfolio Ring & Transfer (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-5">
          
          {/* Transfer Execution Widget */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 relative overflow-hidden">
            <h4 className="font-sans font-bold text-xs text-white tracking-tight flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-[#00E676]" /> INSTANT SETTLEMENT PIPELINE
            </h4>

            <form onSubmit={handleTransferSubmit} className="space-y-3 relative z-10">
              <div>
                <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-wider mb-1">RECIPIENT CORRIDOR</label>
                <select
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="w-full bg-[#18181B] border border-white/10 rounded-lg py-2 px-3 text-xs text-white font-sans focus:outline-none focus:border-[#00E676] transition-all"
                >
                  <option value="Acme Corp Europe">Acme Corp Europe (EUR SEPA)</option>
                  <option value="Horizon Dynamics">Horizon Dynamics (USD Escrow)</option>
                  <option value="Global Logistics">Global Logistics Inc (USD Liquidity)</option>
                </select>
              </div>

              <div>
                <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-wider mb-1">TRANSFER AMOUNT (USD)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-sans font-medium text-xs text-[#B5B5B5]">$</span>
                  <input
                    type="text"
                    value={transferAmount}
                    onChange={(e) => setTransferAmount(e.target.value)}
                    className="w-full bg-[#18181B] border border-white/10 rounded-lg py-2 pl-6 pr-3 text-xs text-white font-sans focus:outline-none focus:border-[#00E676] transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing || isSuccess}
                className="w-full py-2.5 rounded-lg bg-gradient-to-r from-[#00E676] to-[#3B82F6] text-[#09090B] font-sans text-xs font-bold tracking-wide transition-all duration-300 hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_15px_rgba(0,230,118,0.15)] hover:shadow-[0_4px_20px_rgba(0,230,118,0.3)]"
              >
                {isProcessing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Clearing Route...
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" />
                    Settled Instantly!
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    Submit Instantly
                  </>
                )}
              </button>
            </form>

            {/* Overlays */}
            <AnimatePresence>
              {isProcessing && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-[#09090B]/90 backdrop-blur-sm flex flex-col items-center justify-center p-4 z-20"
                >
                  <div className="relative flex items-center justify-center w-12 h-12 mb-3">
                    <div className="absolute inset-0 rounded-full border border-[#00E676]/30 animate-ping" />
                    <RefreshCw className="w-6 h-6 text-[#00E676] animate-spin" />
                  </div>
                  <span className="font-sans font-bold text-xs text-white block">Underwriting Transaction</span>
                  <span className="font-mono text-[9px] text-[#B5B5B5]/60 mt-1 uppercase tracking-widest animate-pulse">Running AML checks &amp; route sweeps</span>
                </motion.div>
              )}

              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute inset-0 bg-[#09090B]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 z-20"
                >
                  <div className="w-12 h-12 rounded-full bg-[#00E676]/10 border border-[#00E676]/40 flex items-center justify-center mb-3 text-[#00E676] shadow-[0_0_20px_rgba(0,230,118,0.2)]">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <span className="font-sans font-bold text-xs text-white block">Settlement Cleared Successfully</span>
                  <span className="font-mono text-[9px] text-[#00E676] mt-0.5 font-medium uppercase tracking-widest">Completed in 1.24s</span>
                  
                  <div className="border border-white/5 bg-white/[0.02] rounded-lg p-2.5 w-full max-w-xs mt-3 text-left font-mono text-[9px] text-[#B5B5B5] space-y-1">
                    <div className="flex justify-between"><span>Reference:</span> <span className="text-white">REF-889-ACME</span></div>
                    <div className="flex justify-between"><span>Amount:</span> <span className="text-[#00E676]">${transferAmount} USD</span></div>
                    <div className="flex justify-between"><span>Route:</span> <span className="text-white">Apex Optimal Core</span></div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Portfolio Ring Allocation */}
          <div className="bg-white/[0.02] border border-white/5 rounded-xl p-4 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-sans font-bold text-xs text-white tracking-tight">Portfolio Allocation</h4>
                <p className="font-mono text-[9px] text-[#B5B5B5]/50 uppercase tracking-wide">Multi-Asset Yield Sweeps</p>
              </div>
              <span className="font-sans font-bold text-xs text-[#00E676]">$18.4B Managed</span>
            </div>

            {/* Custom Pie Visual */}
            <div className="flex items-center gap-4 py-2">
              <div className="relative w-20 h-20 shrink-0">
                {/* Visual donut ring stack using simple CSS */}
                <div className="absolute inset-0 rounded-full border-[8px] border-white/5" />
                <div className="absolute inset-0 rounded-full border-[8px] border-[#00E676] border-t-transparent border-r-transparent animate-spin-slow" />
                <div className="absolute inset-0 rounded-full border-[8px] border-[#3B82F6] border-b-transparent border-l-transparent rotate-45" />
                <div className="absolute inset-2 bg-[#111113] rounded-full flex flex-col items-center justify-center">
                  <span className="font-sans font-bold text-[10px] text-white">4 Assets</span>
                  <span className="font-mono text-[8px] text-[#B5B5B5]/60 uppercase tracking-widest">SECURE</span>
                </div>
              </div>

              {/* Asset List */}
              <div className="flex-1 space-y-2">
                {assets.map((asset, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedAsset(selectedAsset === idx ? null : idx)}
                    className={`flex items-center justify-between p-1 rounded-md transition-all cursor-pointer ${
                      selectedAsset === idx ? 'bg-white/5' : 'hover:bg-white/[0.02]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${asset.color} ${asset.glow}`} />
                      <span className="font-sans text-[10px] font-medium text-white">{asset.name}</span>
                    </div>
                    <div className="text-right font-mono text-[9px]">
                      <span className="text-white block font-medium">{asset.allocation}%</span>
                      <span className="text-[#B5B5B5]/50 block">{asset.val}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Floating Status Bar */}
      <div className="flex items-center justify-between border-t border-white/6 pt-4 mt-5 font-mono text-[9px] text-[#B5B5B5]/50 relative z-10">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
          <span>NETWORK LATENCY: <strong className="text-white transition-all duration-300">{latency}ms (OPTIMAL)</strong></span>
        </div>
        <div>
          <span>LAST BLOCK RECONCILED: <strong className="text-white transition-all duration-300">#{blockNum}-B</strong></span>
        </div>
      </div>
    </div>
  );
}
