import React, { useState, useEffect } from 'react';
import { 
  ArrowUpRight, ArrowDownLeft, Activity, ShieldAlert, Sparkles, Send, 
  CheckCircle, RefreshCw, Layers, Search, Filter, HelpCircle, 
  Settings, Terminal, Calendar, ArrowRight, Download, Sliders, DollarSign, Check
} from 'lucide-react';
import { INITIAL_TRANSACTIONS, PORTFOLIO_ASSETS } from '../data';
import { Transaction } from '../types';
import { motion } from 'motion/react';

export default function DashboardView() {
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Completed' | 'Pending' | 'Failed'>('All');
  
  // Interactive Transfer Form State
  const [amount, setAmount] = useState('1,250,000');
  const [recipient, setRecipient] = useState('Acme Corp Europe');
  const [corridor, setCorridor] = useState('USD_TO_EUR_SEPA');
  const [isProcessing, setIsProcessing] = useState(false);
  const [transferSuccess, setTransferSuccess] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // Interactive AI Co-Pilot State
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('Welcome back, Chief Treasurer. Select an optimization prompt below or query Apex Capital Co-Pilot directly.');
  const [aiIsTyping, setAiIsTyping] = useState(false);

  // Date selection state
  const [chartTimeframe, setChartTimeframe] = useState<'7D' | '30D' | '1Y'>('30D');

  // Scheduled Payments State
  const [scheduledPayments, setScheduledPayments] = useState([
    { id: "SCH-01", payee: "Sovereign Bond Fund", amount: "$15,000,000", date: "2026-07-05", autoSweep: true },
    { id: "SCH-02", payee: "Amazon Web Services", amount: "$450,000", date: "2026-07-10", autoSweep: false },
    { id: "SCH-03", payee: "Stripe Escrow Settler", amount: "$3,800,000", date: "2026-07-15", autoSweep: true }
  ]);

  // Handle Search & Filter
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = 
      tx.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (statusFilter === 'All') return matchesSearch;
    return matchesSearch && tx.status === statusFilter;
  });

  // Handle simulated transfer pipeline with real-time logs
  const executeTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || isProcessing) return;

    setIsProcessing(true);
    setTerminalLogs([]);
    
    const logs = [
      "Initializing secure ledger session key...",
      "Executing anti-money laundering (AML) verification...",
      "Routing candidate analysis against 4 optimal corridors...",
      "Selecting primary corridor SEPA-902 (Direct Match)...",
      "Drafting digital routing smart escrow...",
      "Broadcasting cryptographic ledger block #8842-B...",
      "Settlement confirmed in 1.24 seconds!"
    ];

    let currentLogIndex = 0;
    const interval = setInterval(() => {
      if (currentLogIndex < logs.length) {
        setTerminalLogs(prev => [...prev, logs[currentLogIndex]]);
        currentLogIndex++;
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        setTransferSuccess(true);
        
        // Add transaction to history
        const newTx: Transaction = {
          id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
          sender: "Apex Treasury (USD)",
          recipient: recipient,
          amount: parseFloat(amount.replace(/,/g, '')),
          status: 'Completed',
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          category: 'Cross-Border Settlement',
          reference: `REF-GEN-${Math.floor(100000 + Math.random() * 900000)}`
        };
        setTransactions(prev => [newTx, ...prev]);

        setTimeout(() => {
          setTransferSuccess(false);
          setTerminalLogs([]);
        }, 6000);
      }
    }, 600);
  };

  // Handle scheduled payments auto sweep toggle
  const toggleAutoSweep = (id: string) => {
    setScheduledPayments(prev => prev.map(pay => 
      pay.id === id ? { ...pay, autoSweep: !pay.autoSweep } : pay
    ));
  };

  // Handle AI Co-Pilot query presets
  const runAiPreset = (presetType: string) => {
    setAiIsTyping(true);
    setAiResponse('Interrogating global ledger trends...');
    
    setTimeout(() => {
      setAiIsTyping(false);
      switch(presetType) {
        case 'stress_test':
          setAiResponse('STRESS TEST RESULT: Under a simulated -40% liquidity reduction scenario across SEPA channels, Apex holding structures maintain a secure +$420M surplus. Secondary reserve sweeps automatically trigger, avoiding all settlement friction.');
          break;
        case 'fx_optimization':
          setAiResponse('FX ROUTING RECOMMENDATION: The optimal corridor for cross-border EUR settlement today is route #441-SEPA-CORE. Slippage is limited to <0.015%. We recommend initiating sweeps immediately to capture current sovereign yield trends.');
          break;
        case 'yield_summary':
          setAiResponse('YIELD MATRIX SUMMARY: Our automated USTB yield sweeps generated an incremental $314K today across multi-entity account vaults. Average aggregate liquid yield stands optimal at 5.14% APY, surpassing legacy commercial yields by +2.18%.');
          break;
        default:
          setAiResponse('Query completed. System parameters optimal.');
      }
    }, 1500);
  };

  const handleAiSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery) return;
    setAiIsTyping(true);
    setAiResponse('Synthesizing macro model metrics...');
    setTimeout(() => {
      setAiIsTyping(false);
      setAiResponse(`Apex Co-Pilot Response for "${aiQuery}": Our neural model maps current liquidity pools as highly optimal. All multi-currency pipelines are cleared, compliance queues are empty, and unallocated cash sweeps are operating at maximum yield efficiency.`);
      setAiQuery('');
    }, 1200);
  };

  return (
    <section id="dashboard-view-page" className="py-24 bg-[#09090B] px-6 md:px-8 relative min-h-screen">
      {/* Background visual glow layers */}
      <div className="absolute top-10 left-10 w-[500px] h-[500px] bg-[#00E676]/[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-[#3B82F6]/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Editorial Top Title & Live Indicators */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/6 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00E676] animate-pulse" />
              <span className="font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-bold">APEX CAPITAL CORE SYSTEMS</span>
            </div>
            <h1 className="font-sans font-bold text-3xl text-white tracking-tight">
              Enterprise Ledger Console
            </h1>
          </div>

          {/* Quick Stats Summary */}
          <div className="flex items-center gap-6 text-right">
            <div>
              <span className="font-mono text-[9px] text-[#B5B5B5]/50 uppercase block">AGGREGATE VALUE VAULTED</span>
              <strong className="font-sans text-xl text-white block mt-0.5">$18,420,150,000</strong>
            </div>
            <div className="h-8 w-[1px] bg-white/10 hidden sm:block" />
            <div className="hidden sm:block">
              <span className="font-mono text-[9px] text-[#B5B5B5]/50 uppercase block">COMPLIANCE RISK INDEX</span>
              <strong className="font-sans text-xl text-[#00E676] block mt-0.5">0.01% (SECURE)</strong>
            </div>
          </div>
        </div>

        {/* Top Indicators Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#111113] border border-white/6 rounded-2xl p-5 hover:border-white/12 transition-all">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">Total Available Reserves</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-sans font-bold text-2xl text-white tracking-tight">$4.85B</span>
              <span className="font-mono text-[10px] text-[#00E676] font-semibold flex items-center gap-0.5">
                <ArrowUpRight className="w-3.5 h-3.5" /> +14.2%
              </span>
            </div>
            <p className="font-sans text-[10px] text-[#B5B5B5]/60 mt-1 leading-relaxed">Instant deployment capability</p>
          </div>

          <div className="bg-[#111113] border border-white/6 rounded-2xl p-5 hover:border-white/12 transition-all">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">Overnight USTB Yield</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-sans font-bold text-2xl text-white tracking-tight">5.14%</span>
              <span className="font-mono text-[10px] text-[#00E676] font-semibold">Optimal</span>
            </div>
            <p className="font-sans text-[10px] text-[#B5B5B5]/60 mt-1 leading-relaxed">SWEPT CONTINUOUSLY TODAY</p>
          </div>

          <div className="bg-[#111113] border border-white/6 rounded-2xl p-5 hover:border-white/12 transition-all">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">Active Escrows</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-sans font-bold text-2xl text-white tracking-tight">$2.15B</span>
              <span className="font-mono text-[10px] text-[#3B82F6] font-semibold">Protected</span>
            </div>
            <p className="font-sans text-[10px] text-[#B5B5B5]/60 mt-1 leading-relaxed">Multi-sig vault isolation</p>
          </div>

          <div className="bg-[#111113] border border-white/6 rounded-2xl p-5 hover:border-white/12 transition-all">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">Avg Settlement Delay</span>
            <div className="flex items-baseline gap-2 mt-2">
              <span className="font-sans font-bold text-2xl text-white tracking-tight">1.24s</span>
              <span className="font-mono text-[10px] text-[#00E676] font-semibold">99.9% Inst.</span>
            </div>
            <p className="font-sans text-[10px] text-[#B5B5B5]/60 mt-1 leading-relaxed">Sub-second corridor routing</p>
          </div>
        </div>

        {/* Center Grid: Charts & Transfer Execution */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Chart Card (7 cols) */}
          <div className="lg:col-span-7 bg-[#111113] border border-white/6 rounded-2xl p-6 flex flex-col justify-between min-h-[360px] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-80 h-80 bg-[#00E676]/[0.015] rounded-full blur-[80px] pointer-events-none" />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4 mb-4 relative z-10">
              <div>
                <span className="font-sans font-bold text-sm tracking-tight text-white block">Cashflow Inflow vs Outflow Ledger</span>
                <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-wide">REAL-TIME LIQUIDITY INDEX</span>
              </div>

              {/* Timeframe selector */}
              <div className="flex items-center gap-1 bg-white/[0.02] border border-white/5 p-1 rounded-lg">
                {(['7D', '30D', '1Y'] as const).map(tf => (
                  <button
                    key={tf}
                    onClick={() => setChartTimeframe(tf)}
                    className={`px-3 py-1 rounded font-mono text-[9px] font-semibold transition-all cursor-pointer ${
                      chartTimeframe === tf ? 'bg-[#00E676] text-[#09090B]' : 'text-[#B5B5B5]/60 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom SVG Chart */}
            <div className="h-56 w-full relative my-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 500 180" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="emerald-glow-big" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E676" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#00E676" stopOpacity="0.0" />
                  </linearGradient>
                  <linearGradient id="blue-glow-big" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Grid Lines */}
                <line x1="0" y1="30" x2="500" y2="30" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="90" x2="500" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                <line x1="0" y1="150" x2="500" y2="150" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />

                {chartTimeframe === '7D' ? (
                  <g key="7d-chart">
                    <motion.path 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      d="M 0 150 Q 100 80, 200 110 T 400 40 T 500 50 L 500 180 L 0 180 Z" 
                      fill="url(#emerald-glow-big)" 
                    />
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      d="M 0 150 Q 100 80, 200 110 T 400 40 T 500 50" 
                      fill="none" 
                      stroke="#00E676" 
                      strokeWidth="3" 
                    />
                  </g>
                ) : chartTimeframe === '30D' ? (
                  <g key="30d-chart">
                    {/* Multi-layered curves */}
                    <motion.path 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      d="M 0 160 Q 120 70, 240 120 T 420 50 T 500 30 L 500 180 L 0 180 Z" 
                      fill="url(#emerald-glow-big)" 
                    />
                    <motion.path 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.15 }}
                      d="M 0 180 Q 100 120, 220 140 T 400 80 T 500 90 L 500 180 L 0 180 Z" 
                      fill="url(#blue-glow-big)" 
                    />

                    <motion.path 
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      d="M 0 160 Q 120 70, 240 120 T 420 50 T 500 30" 
                      fill="none" 
                      stroke="#00E676" 
                      strokeWidth="3" 
                      strokeLinecap="round" 
                    />
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
                      d="M 0 180 Q 100 120, 220 140 T 400 80 T 500 90" 
                      fill="none" 
                      stroke="#3B82F6" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                    />

                    <circle cx="420" cy="50" r="5" fill="#09090B" stroke="#00E676" strokeWidth="3" />
                    <circle cx="500" cy="30" r="5" fill="#09090B" stroke="#00E676" strokeWidth="3" />
                  </g>
                ) : (
                  <g key="1y-chart">
                    {/* Steady parabolic upgrowth */}
                    <motion.path 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.6 }}
                      d="M 0 170 Q 150 150, 300 100 T 500 20 L 500 180 L 0 180 Z" 
                      fill="url(#emerald-glow-big)" 
                    />
                    <motion.path 
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                      d="M 0 170 Q 150 150, 300 100 T 500 20" 
                      fill="none" 
                      stroke="#00E676" 
                      strokeWidth="3.5" 
                    />
                  </g>
                )}
              </svg>
            </div>

            {/* Timestamps row */}
            <div className="flex justify-between items-center font-mono text-[9px] text-[#B5B5B5]/40 border-t border-white/5 pt-4">
              <span>LEDGER SEQUENCE INITIATION</span>
              <span>12:00 PM</span>
              <span>04:00 PM</span>
              <span>LATEST SYNCED BLOCK</span>
            </div>
          </div>

          {/* Transfer Execution Form (5 cols) */}
          <div className="lg:col-span-5 bg-[#111113] border border-white/6 rounded-2xl p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#3B82F6]/[0.015] rounded-full blur-[80px] pointer-events-none" />
            
            <div>
              <h4 className="font-sans font-bold text-sm text-white tracking-tight flex items-center gap-2 mb-1.5">
                <Send className="w-4 h-4 text-[#00E676]" /> Execute Transfer corridor
              </h4>
              <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mb-4">
                Algorithmically select and clear institutional funds across global corridors instantly.
              </p>

              <form onSubmit={executeTransfer} className="space-y-4">
                <div>
                  <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">RECIPIENT CLEARING ENTITY</label>
                  <select
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all"
                  >
                    <option value="Acme Corp Europe">Acme Corp Europe (EUR SEPA-GATEWAY)</option>
                    <option value="Horizon Dynamics">Horizon Dynamics (USD ESCROW-GATEWAY)</option>
                    <option value="APAC Securities exchange">APAC Securities exchange (SGD ACC)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">TARGET CORRIDOR</label>
                  <select
                    value={corridor}
                    onChange={(e) => setCorridor(e.target.value)}
                    className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 px-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all"
                  >
                    <option value="USD_TO_EUR_SEPA">Optimal Corridor: SEPA-902 (Fee $0.00)</option>
                    <option value="USD_TO_USD_FED">Standard Corridor: FEDWIRE-101 (Fee $15.00)</option>
                    <option value="USD_TO_SGD_APAC">Corridor Routing: APAC-SWIFT (Fee $25.00)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-semibold mb-1">SETTLEMENT AMOUNT (USD)</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 font-sans font-bold text-xs text-[#B5B5B5]">$</span>
                    <input
                      type="text"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-[#18181B] border border-white/8 rounded-xl py-2.5 pl-7 pr-3 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all font-mono"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing || transferSuccess}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-[#00E676] to-[#3B82F6] text-[#09090B] font-sans text-xs font-bold tracking-wider transition-all duration-300 hover:opacity-95 flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_20px_rgba(0,230,118,0.2)]"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      UNDERWRITING ROUTE...
                    </>
                  ) : transferSuccess ? (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      SETTLED SUCCESSFULLY
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      SUBMIT SETTLEMENT
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Simulated Live Terminal Logs */}
            {terminalLogs.length > 0 && (
              <div className="mt-4 border border-white/8 bg-[#09090B] rounded-xl p-3 font-mono text-[9px] text-[#B5B5B5] space-y-1 max-h-24 overflow-y-auto">
                {terminalLogs.map((log, idx) => (
                  <div key={idx} className="flex gap-2">
                    <span className="text-[#00E676] shrink-0">&gt;</span>
                    <span>{log}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Lower Grid: AI Co-Pilot & Scheduled Payments */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* AI Co-Pilot Panel (7 cols) */}
          <div className="lg:col-span-7 bg-[#111113] border border-white/6 rounded-2xl p-6 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-sans font-bold text-sm text-white tracking-tight flex items-center gap-2">
                  <Sparkles className="w-4.5 h-4.5 text-purple-400 animate-pulse" /> Query Apex Co-Pilot
                </h4>
                <span className="font-mono text-[9px] bg-purple-500/10 text-purple-400 px-2 py-0.5 rounded-md border border-purple-500/15">Sovereign Model v4</span>
              </div>

              {/* Presets Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
                <button
                  onClick={() => runAiPreset('stress_test')}
                  className="bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-xl p-2.5 text-left transition-all cursor-pointer group"
                >
                  <span className="font-sans font-bold text-[10px] text-white block group-hover:text-[#00E676] transition-colors">Stress Testing</span>
                  <span className="font-mono text-[8px] text-[#B5B5B5]/50 block uppercase mt-0.5">Liquidity Simulation</span>
                </button>
                <button
                  onClick={() => runAiPreset('fx_optimization')}
                  className="bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-xl p-2.5 text-left transition-all cursor-pointer group"
                >
                  <span className="font-sans font-bold text-[10px] text-white block group-hover:text-[#00E676] transition-colors">Route Sweep</span>
                  <span className="font-mono text-[8px] text-[#B5B5B5]/50 block uppercase mt-0.5">FX Optimization</span>
                </button>
                <button
                  onClick={() => runAiPreset('yield_summary')}
                  className="bg-white/[0.01] border border-white/5 hover:border-white/10 rounded-xl p-2.5 text-left transition-all cursor-pointer group"
                >
                  <span className="font-sans font-bold text-[10px] text-white block group-hover:text-[#00E676] transition-colors">Yield Matrix</span>
                  <span className="font-mono text-[8px] text-[#B5B5B5]/50 block uppercase mt-0.5">Treasury Summary</span>
                </button>
              </div>

              {/* Response Area */}
              <div className="bg-[#18181B] border border-white/5 rounded-xl p-4 min-h-[90px] flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center shrink-0 border border-purple-500/10">
                  <Sparkles className="w-4 h-4 text-purple-400" />
                </div>
                <div>
                  <span className="font-mono text-[8px] text-[#B5B5B5]/40 block uppercase">CO-PILOT CONTEXT SUMMARY</span>
                  {aiIsTyping ? (
                    <div className="flex items-center gap-1.5 mt-2">
                      <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full animate-bounce" />
                      <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 bg-[#00E676] rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  ) : (
                    <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mt-1">{aiResponse}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Custom Query Input */}
            <form onSubmit={handleAiSearchSubmit} className="relative mt-4">
              <input
                type="text"
                placeholder="Ask Co-Pilot (e.g. recommend FX sweep corridors)..."
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                className="w-full bg-[#18181B] border border-white/8 rounded-xl py-3 pl-4 pr-12 text-xs text-white focus:outline-none focus:border-purple-500 transition-all font-sans"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 flex items-center justify-center transition-all cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Scheduled Payments Widget (5 cols) */}
          <div className="lg:col-span-5 bg-[#111113] border border-white/6 rounded-2xl p-6 flex flex-col justify-between min-h-[300px]">
            <div>
              <h4 className="font-sans font-bold text-sm text-white tracking-tight flex items-center gap-2 mb-1.5">
                <Calendar className="w-4.5 h-4.5 text-[#3B82F6]" /> payment scheduler
              </h4>
              <p className="font-sans text-xs text-[#B5B5B5] leading-relaxed mb-4">
                Verify scheduled capital calls, Sweeps and automatic compliance sweeps below.
              </p>

              <div className="space-y-3">
                {scheduledPayments.map(pay => (
                  <div key={pay.id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.01] border border-white/5 hover:bg-white/[0.02] transition-all">
                    <div>
                      <span className="font-sans font-bold text-xs text-white block">{pay.payee}</span>
                      <span className="font-mono text-[9px] text-[#B5B5B5]/40 mt-0.5 block">{pay.date} • {pay.id}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-white font-bold">{pay.amount}</span>
                      <button
                        onClick={() => toggleAutoSweep(pay.id)}
                        className={`px-2 py-1 rounded font-mono text-[8px] font-semibold tracking-wider transition-all cursor-pointer uppercase ${
                          pay.autoSweep 
                            ? 'bg-[#00E676]/10 text-[#00E676] border border-[#00E676]/20' 
                            : 'bg-white/5 text-[#B5B5B5]/40 border border-white/5'
                        }`}
                      >
                        {pay.autoSweep ? 'Auto Sweep ON' : 'Sweep Manual'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-4 font-mono text-[8px] text-[#B5B5B5]/40 text-center uppercase">
              Schedule sweeps up to 12 months in advance
            </div>
          </div>

        </div>

        {/* Live Ledger Transaction History */}
        <div className="bg-[#111113] border border-white/6 rounded-2xl p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-5">
            <div>
              <h3 className="font-sans font-bold text-base text-white tracking-tight">Recent Ledger Settlements</h3>
              <p className="font-sans text-xs text-[#B5B5B5] mt-1 leading-relaxed">
                Direct cryptographic ledger transaction logging.
              </p>
            </div>

            {/* Filter controls */}
            <div className="flex items-center gap-1.5 bg-white/[0.02] border border-white/5 p-1 rounded-xl self-start">
              {(['All', 'Completed', 'Pending', 'Failed'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setStatusFilter(f)}
                  className={`px-3 py-1.5 rounded-lg font-sans text-[10px] font-semibold transition-all cursor-pointer ${
                    statusFilter === f ? 'bg-white/10 text-white' : 'text-[#B5B5B5]/50 hover:text-white'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B5B5B5]/40" />
            <input
              type="text"
              placeholder="Filter ledger transactions by ID, recipient, or corridor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#18181B] border border-white/8 rounded-xl py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-[#00E676] transition-all font-sans"
            />
          </div>

          {/* Mobile Ledger Cards Layout */}
          <div className="md:hidden space-y-4">
            {filteredTransactions.length > 0 ? (
              filteredTransactions.map(tx => (
                <div key={tx.id} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                  <div className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="font-mono text-[10px] font-bold text-[#B5B5B5]">{tx.id}</span>
                    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full font-mono text-[8px] font-semibold border ${
                      tx.status === 'Completed' ? 'bg-[#00E676]/10 text-[#00E676] border-[#00E676]/20' :
                      tx.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                      'bg-rose-500/10 text-rose-500 border-rose-500/20'
                    }`}>
                      <span className={`w-1 h-1 rounded-full ${
                        tx.status === 'Completed' ? 'bg-[#00E676]' :
                        tx.status === 'Pending' ? 'bg-amber-500' :
                        'bg-rose-500'
                      }`} />
                      {tx.status}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="block text-[9px] text-[#B5B5B5]/50 font-mono uppercase">Recipient / Source</span>
                      <span className="font-semibold text-white block mt-0.5">{tx.recipient}</span>
                      <span className="font-mono text-[9px] text-[#B5B5B5]/40 block">{tx.sender}</span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[9px] text-[#B5B5B5]/50 font-mono uppercase">Settled Amount</span>
                      <span className="font-mono font-bold text-[#00E676] block mt-0.5 text-sm">
                        ${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-white/5 font-mono text-[9px]">
                    <span className="text-[#B5B5B5]/60">Corridor: <strong className="text-white font-normal">{tx.category}</strong></span>
                    <span className="text-[#B5B5B5]/50">{tx.date}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-12 text-center font-mono text-[10px] text-[#B5B5B5]/40 uppercase tracking-widest border border-white/5 rounded-xl bg-white/[0.01]">
                Zero matching ledger transactions found
              </div>
            )}
          </div>

          {/* Desktop Ledger Table Layout */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-white/5 text-[#B5B5B5]/40 font-mono text-[9px] uppercase tracking-wider pb-3">
                  <th className="py-3 px-4">Transaction ID</th>
                  <th className="py-3 px-4">Source/Recipient</th>
                  <th className="py-3 px-4">Category Corridor</th>
                  <th className="py-3 px-4">Settled Amount</th>
                  <th className="py-3 px-4">Date Sequence</th>
                  <th className="py-3 px-4 text-right">Ledger Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white">
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map(tx => (
                    <tr key={tx.id} className="hover:bg-white/[0.01] transition-all">
                      <td className="py-4 px-4 font-mono text-[10px] font-bold text-[#B5B5B5]">{tx.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-white">{tx.recipient}</div>
                        <div className="font-mono text-[9px] text-[#B5B5B5]/40 mt-0.5">{tx.sender}</div>
                      </td>
                      <td className="py-4 px-4 font-mono text-[10px] text-[#B5B5B5]/70">{tx.category}</td>
                      <td className="py-4 px-4 font-mono font-bold text-[#00E676]">
                        ${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                      <td className="py-4 px-4 font-mono text-[10px] text-[#B5B5B5]/60">{tx.date}</td>
                      <td className="py-4 px-4 text-right">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-mono text-[9px] font-semibold border ${
                          tx.status === 'Completed' ? 'bg-[#00E676]/10 text-[#00E676] border-[#00E676]/20' :
                          tx.status === 'Pending' ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                          'bg-rose-500/10 text-rose-500 border-rose-500/20'
                        }`}>
                          <span className={`w-1 h-1 rounded-full ${
                            tx.status === 'Completed' ? 'bg-[#00E676]' :
                            tx.status === 'Pending' ? 'bg-amber-500' :
                            'bg-rose-500'
                          }`} />
                          {tx.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="py-12 text-center font-mono text-[10px] text-[#B5B5B5]/40 uppercase tracking-widest">
                      Zero matching ledger transactions found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
