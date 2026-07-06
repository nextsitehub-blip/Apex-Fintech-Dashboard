import React, { useState } from 'react';
import { 
  ArrowUpRight, ArrowDownLeft, Activity, TrendingUp, Sliders, 
  HelpCircle, Sparkles, Filter, Download, ChevronRight, Calendar
} from 'lucide-react';

export default function AnalyticsView() {
  const [activeDateRange, setActiveDateRange] = useState<'7D' | '30D' | 'YTD' | 'MAX'>('30D');
  const [selectedKpi, setSelectedKpi] = useState<string>('revenue');

  // Heatmap hourly distribution (Money velocity index)
  const heatmapData = [
    { hour: "00:00 - 04:00", APAC: "Optimal", EMEA: "Stable", AMER: "Quiet" },
    { hour: "04:00 - 08:00", APAC: "Critical Mass", EMEA: "Optimal", AMER: "Stable" },
    { hour: "08:00 - 12:00", APAC: "Stable", EMEA: "Critical Mass", AMER: "Optimal" },
    { hour: "12:00 - 16:00", APAC: "Quiet", EMEA: "Stable", AMER: "Critical Mass" },
    { hour: "16:00 - 20:00", APAC: "Optimal", EMEA: "Quiet", AMER: "Stable" },
    { hour: "20:00 - 00:00", APAC: "Critical Mass", EMEA: "Optimal", AMER: "Quiet" }
  ];

  const getHeatmapColor = (status: string) => {
    switch(status) {
      case 'Critical Mass': return 'bg-[#00E676]/20 text-[#00E676] border border-[#00E676]/30 shadow-[inset_0_0_8px_rgba(0,230,118,0.1)]';
      case 'Optimal': return 'bg-[#3B82F6]/20 text-[#3B82F6] border border-[#3B82F6]/30';
      case 'Stable': return 'bg-white/[0.03] text-white/80 border border-white/5';
      default: return 'bg-white/[0.01] text-white/40 border border-white/5 opacity-50';
    }
  };

  return (
    <section id="analytics-view-page" className="py-24 bg-[#09090B] px-6 md:px-8 relative min-h-screen">
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-[#00E676]/[0.015] rounded-full blur-[140px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Block with controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/6 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#00E676]" />
              <span className="font-mono text-[9px] text-[#B5B5B5]/60 uppercase tracking-widest font-bold">EXECUTIVE ANALYTICS</span>
            </div>
            <h1 className="font-sans font-bold text-3xl text-white tracking-tight">
              Macro Treasury Forecasting
            </h1>
          </div>

          {/* Selector & Export controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 bg-white/[0.02] border border-white/5 p-1 rounded-xl">
              {(['7D', '30D', 'YTD', 'MAX'] as const).map(range => (
                <button
                  key={range}
                  onClick={() => setActiveDateRange(range)}
                  className={`px-3 py-1.5 rounded-lg font-mono text-[9px] font-bold tracking-wide transition-all cursor-pointer ${
                    activeDateRange === range ? 'bg-[#00E676] text-[#09090B]' : 'text-[#B5B5B5]/60 hover:text-white'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-1.5 px-4 py-2 bg-white/[0.03] border border-white/8 rounded-xl font-sans text-xs font-semibold text-white hover:bg-white/10 transition-all cursor-pointer">
              <Download className="w-3.5 h-3.5" /> Export CSV
            </button>
          </div>
        </div>

        {/* Dynamic Sparkline KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <div 
            onClick={() => setSelectedKpi('revenue')}
            className={`border rounded-2xl p-5 transition-all duration-300 cursor-pointer relative overflow-hidden ${
              selectedKpi === 'revenue' ? 'bg-[#111113] border-[#00E676]/30' : 'bg-white/[0.01] border-white/5 hover:border-white/12'
            }`}
          >
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">REVENUE GROWTH</span>
            <div className="flex items-baseline justify-between mt-2">
              <strong className="font-sans font-bold text-2xl text-white tracking-tight">$342.8M</strong>
              <span className="font-mono text-[10px] text-[#00E676] font-semibold flex items-center gap-0.5"><ArrowUpRight className="w-3.5 h-3.5" /> +8.3%</span>
            </div>
            
            {/* Sparkline vector */}
            <div className="h-8 w-full mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 18 Q 20 12, 40 15 T 80 4 T 100 8" fill="none" stroke={selectedKpi === 'revenue' ? '#00E676' : '#B5B5B5'} strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div 
            onClick={() => setSelectedKpi('velocity')}
            className={`border rounded-2xl p-5 transition-all duration-300 cursor-pointer relative overflow-hidden ${
              selectedKpi === 'velocity' ? 'bg-[#111113] border-[#00E676]/30' : 'bg-white/[0.01] border-white/5 hover:border-white/12'
            }`}
          >
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">MONEY VELOCITY ROUTING</span>
            <div className="flex items-baseline justify-between mt-2">
              <strong className="font-sans font-bold text-2xl text-white tracking-tight">1.24s</strong>
              <span className="font-mono text-[10px] text-[#00E676] font-semibold flex items-center gap-0.5"><ArrowUpRight className="w-3.5 h-3.5" /> -42.1%</span>
            </div>
            
            {/* Sparkline vector */}
            <div className="h-8 w-full mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 18 Q 30 14, 60 10 T 100 2" fill="none" stroke={selectedKpi === 'velocity' ? '#00E676' : '#B5B5B5'} strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div 
            onClick={() => setSelectedKpi('risk')}
            className={`border rounded-2xl p-5 transition-all duration-300 cursor-pointer relative overflow-hidden ${
              selectedKpi === 'risk' ? 'bg-[#111113] border-[#00E676]/30' : 'bg-white/[0.01] border-white/5 hover:border-white/12'
            }`}
          >
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-semibold">AGGREGATE SYSTEM RISK</span>
            <div className="flex items-baseline justify-between mt-2">
              <strong className="font-sans font-bold text-2xl text-white tracking-tight">0.82%</strong>
              <span className="font-mono text-[10px] text-[#3B82F6] font-semibold">Stable</span>
            </div>
            
            {/* Sparkline vector */}
            <div className="h-8 w-full mt-4">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 20" preserveAspectRatio="none">
                <path d="M 0 5 Q 40 5, 80 12 T 100 10" fill="none" stroke={selectedKpi === 'risk' ? '#3B82F6' : '#B5B5B5'} strokeWidth="1.5" />
              </svg>
            </div>
          </div>

        </div>

        {/* Custom Predictive Yield Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Detailed Forecast Trend Graph (8 cols) */}
          <div className="lg:col-span-8 bg-[#111113] border border-white/6 rounded-2xl p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-80 h-80 bg-[#3B82F6]/[0.01] rounded-full blur-[80px]" />
            
            <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4 relative z-10">
              <div>
                <h4 className="font-sans font-bold text-sm text-white">Continuous Treasury Liquidity Forecasting</h4>
                <p className="font-mono text-[9px] text-[#B5B5B5]/50 uppercase mt-0.5">ALGORITHMIC MONTE CARLO SIMULATION PATHS</p>
              </div>
              <span className="font-sans text-xs font-bold text-[#00E676]">98.42% Confidence</span>
            </div>

            {/* Forecaster chart */}
            <div className="h-56 w-full mt-4 relative z-10">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 450 160" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="glow-forecaster" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00E676" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#00E676" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Gridlines */}
                <line x1="0" y1="20" x2="450" y2="20" stroke="rgba(255,255,255,0.03)" />
                <line x1="0" y1="80" x2="450" y2="80" stroke="rgba(255,255,255,0.03)" />
                <line x1="0" y1="140" x2="450" y2="140" stroke="rgba(255,255,255,0.03)" />

                {/* Main Curve */}
                <path d="M 0 140 Q 112.5 110, 225 90 T 337.5 40 T 450 20 L 450 160 L 0 160 Z" fill="url(#glow-forecaster)" />
                <path d="M 0 140 Q 112.5 110, 225 90 T 337.5 40 T 450 20" fill="none" stroke="#00E676" strokeWidth="3" />
                
                {/* Secondary predictive bounds (Upper / Lower error limits) */}
                <path d="M 0 140 Q 112.5 105, 225 85 T 337.5 30 T 450 10" fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4,4" opacity="0.6" />
                <path d="M 0 140 Q 112.5 115, 225 95 T 337.5 50 T 450 35" fill="none" stroke="#3B82F6" strokeWidth="1" strokeDasharray="4,4" opacity="0.6" />
              </svg>
            </div>

            <div className="flex justify-between items-center font-mono text-[9px] text-[#B5B5B5]/40 mt-4 border-t border-white/5 pt-4">
              <span>HISTORICAL TIMELINE</span>
              <span>PREDICTIVE SHADOW REGION (MONTE CARLO v4)</span>
            </div>
          </div>

          {/* Regional Liquidity distribution (4 cols) */}
          <div className="lg:col-span-4 bg-[#111113] border border-white/6 rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div>
              <h4 className="font-sans font-bold text-sm text-white mb-1.5">Regional Volume Split</h4>
              <p className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase">ACTIVE TRADING CORRIDOR VOLUME</p>

              <div className="space-y-4 mt-6">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>AMER Corridors (USD)</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-[#00E676] h-full rounded-full" style={{ width: '45%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>EMEA Corridors (EUR/GBP)</span>
                    <span>35%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-[#3B82F6] h-full rounded-full" style={{ width: '35%' }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-semibold mb-1">
                    <span>APAC Corridors (SGD/JPY)</span>
                    <span>20%</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div className="bg-purple-500 h-full rounded-full" style={{ width: '20%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 mt-6 font-mono text-[8px] text-[#B5B5B5]/40 uppercase text-center">
              Global clearing corridor verification: ok
            </div>
          </div>

        </div>

        {/* Heatmap Section: Real-time money velocity matrix */}
        <div className="bg-[#111113] border border-white/6 rounded-2xl p-6">
          <div className="flex justify-between items-start mb-6 border-b border-white/5 pb-4">
            <div>
              <h4 className="font-sans font-bold text-sm text-white">Systemic Money Velocity Heatmap</h4>
              <p className="font-sans text-xs text-[#B5B5B5] mt-1">
                Monitors global ledger demand across different hours of the day. Optimize your sweep timings dynamically.
              </p>
            </div>
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest font-semibold">VELOCITY INDEX</span>
          </div>

          {/* Mobile-friendly Grid version of Heatmap (shown on small screens) */}
          <div className="md:hidden space-y-4">
            {heatmapData.map((row, idx) => (
              <div key={idx} className="bg-white/[0.02] border border-white/5 rounded-xl p-4 space-y-3">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-mono text-[10px] font-bold text-white">{row.hour}</span>
                  <span className="font-mono text-[8px] text-[#B5B5B5]/40 uppercase">VELOCITY INDEX</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <span className="block font-sans text-[8px] text-[#B5B5B5]/50 uppercase mb-1">APAC</span>
                    <span className={`block w-full py-1.5 rounded-md text-[9px] font-bold uppercase text-center ${getHeatmapColor(row.APAC)}`}>
                      {row.APAC.split(' ')[0]}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="block font-sans text-[8px] text-[#B5B5B5]/50 uppercase mb-1">EMEA</span>
                    <span className={`block w-full py-1.5 rounded-md text-[9px] font-bold uppercase text-center ${getHeatmapColor(row.EMEA)}`}>
                      {row.EMEA.split(' ')[0]}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="block font-sans text-[8px] text-[#B5B5B5]/50 uppercase mb-1">AMER</span>
                    <span className={`block w-full py-1.5 rounded-md text-[9px] font-bold uppercase text-center ${getHeatmapColor(row.AMER)}`}>
                      {row.AMER.split(' ')[0]}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Table version of Heatmap (shown on md and up) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/5 text-[#B5B5B5]/40 font-mono text-[9px] uppercase tracking-wider pb-3">
                  <th className="py-3 px-4">Hour Window</th>
                  <th className="py-3 px-4 text-center">APAC Markets</th>
                  <th className="py-3 px-4 text-center">EMEA Markets</th>
                  <th className="py-3 px-4 text-center">AMER Markets</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-white font-mono">
                {heatmapData.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.01] transition-all">
                    <td className="py-4 px-4 text-[#B5B5B5] font-bold text-[10px]">{row.hour}</td>
                    <td className="py-2 px-4 text-center">
                      <span className={`inline-block w-40 py-2.5 rounded-lg text-[9px] font-bold uppercase ${getHeatmapColor(row.APAC)}`}>
                        {row.APAC}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`inline-block w-40 py-2.5 rounded-lg text-[9px] font-bold uppercase ${getHeatmapColor(row.EMEA)}`}>
                        {row.EMEA}
                      </span>
                    </td>
                    <td className="py-2 px-4 text-center">
                      <span className={`inline-block w-40 py-2.5 rounded-lg text-[9px] font-bold uppercase ${getHeatmapColor(row.AMER)}`}>
                        {row.AMER}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </section>
  );
}
