import React, { useEffect, useState } from 'react';
import { Shield, Globe, Award, Landmark } from 'lucide-react';
import { motion } from 'motion/react';

interface CounterProps {
  end: number;
  decimals?: number;
  suffix?: string;
  prefix?: string;
}

function Counter({ end, decimals = 0, suffix = '', prefix = '' }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // ms
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quad
      const easeProgress = progress * (2 - progress);
      
      const currentValue = start + easeProgress * (end - start);
      setCount(currentValue);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [end]);

  return (
    <span>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function TrustSection() {
  const metrics = [
    {
      id: "metric-transactions",
      value: <Counter end={18.42} decimals={2} prefix="$" suffix="B+" />,
      label: "Transactions Processed",
      desc: "Cumulative cross-border routing volume",
      icon: <Globe className="w-4 h-4 text-[#00E676]" />,
    },
    {
      id: "metric-availability",
      value: <Counter end={99.98} decimals={2} suffix="%" />,
      label: "Platform Availability",
      desc: "Guaranteed SLA ledger uptime",
      icon: <Shield className="w-4 h-4 text-[#3B82F6]" />,
    },
    {
      id: "metric-clients",
      value: <Counter end={150} suffix="+" />,
      label: "Enterprise Clients",
      desc: "Global conglomerates & funds",
      icon: <Landmark className="w-4 h-4 text-purple-400" />,
    },
    {
      id: "metric-conversion",
      value: <Counter end={34} suffix="%" />,
      label: "Liquidity Efficiency",
      desc: "Average reduction in settlement drag",
      icon: <Award className="w-4 h-4 text-amber-500" />,
    },
  ];

  const placeholderLogos = [
    { name: "FEDERAL CLEARING", sub: "FED-SYS" },
    { name: "SWIFT CONNECT", sub: "SW-GATE" },
    { name: "EURO CLEARING", sub: "EC-NODE" },
    { name: "APAC EXCHANGE", sub: "AP-SECS" },
    { name: "LONDON ASSOC.", sub: "LCH-CORP" }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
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
    <section id="trust-section" className="py-20 border-t border-b border-white/6 bg-[#09090B] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(0,230,118,0.015),transparent)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Animated Statistics Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {metrics.map((metric) => (
            <motion.div
              variants={itemVariants}
              key={metric.id}
              id={metric.id}
              className="bg-[#111113] border border-white/6 rounded-2xl p-6 hover:border-white/12 hover:bg-[#151518] transition-all duration-300 relative group overflow-hidden shadow-lg"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/[0.01] group-hover:bg-white/[0.02] rounded-full transition-all" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center border border-white/5">
                  {metric.icon}
                </div>
                <span className="font-mono text-[9px] text-[#B5B5B5]/30 uppercase tracking-widest font-semibold">VERIFIED</span>
              </div>

              <div className="font-sans font-bold text-3xl md:text-4xl text-white tracking-tight">
                {metric.value}
              </div>

              <h4 className="font-sans font-bold text-xs text-white mt-3 tracking-tight">
                {metric.label}
              </h4>
              
              <p className="font-sans text-[11px] text-[#B5B5B5]/60 mt-1 leading-relaxed">
                {metric.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Financial Trust Logos Grid */}
        <div className="mt-20 pt-10 border-t border-white/6">
          <div className="text-center mb-8">
            <span className="font-mono text-[9px] tracking-widest text-[#B5B5B5]/40 uppercase font-bold">
              TRUSTED ACROSS GLOBAL FINANCIAL CORRIDORS
            </span>
            <p className="font-sans text-xs text-[#B5B5B5]/60 mt-1 max-w-xl mx-auto">
              Our system operates as a premier sovereign node routing infrastructure. System structures are styled purely to reflect enterprise design compliance.
            </p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-5 gap-4"
          >
            {placeholderLogos.map((logo, idx) => (
              <motion.div
                variants={itemVariants}
                key={idx}
                whileHover={{ y: -2, borderColor: "rgba(255,255,255,0.12)" }}
                className="bg-white/[0.01] border border-white/5 hover:bg-white/[0.02] rounded-xl py-4 px-6 flex flex-col items-center justify-center group transition-all duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-80 transition-opacity duration-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00E676]" />
                  <span className="font-sans font-bold text-[10px] text-white tracking-wider uppercase">
                    {logo.name}
                  </span>
                </div>
                <span className="font-mono text-[8px] text-[#B5B5B5]/40 group-hover:text-[#B5B5B5]/70 transition-colors duration-300 mt-1 uppercase tracking-widest">
                  {logo.sub}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
