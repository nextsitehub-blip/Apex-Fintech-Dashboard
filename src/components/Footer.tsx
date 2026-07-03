import React from 'react';
import { Shield, ArrowRight } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: string) => void;
}

export default function Footer({ setActivePage }: FooterProps) {
  
  const companyLinks = [
    { label: "About Vision", value: "about" },
    { label: "Platform Tech", value: "platform" },
    { label: "Bento Solutions", value: "solutions" },
    { label: "Contact Desk", value: "contact" }
  ];

  const resourceLinks = [
    { label: "Case Studies", value: "resources" },
    { label: "Whitepapers", value: "resources" },
    { label: "Insights Blog", value: "resources" },
    { label: "Pricing plans", value: "pricing" }
  ];

  const legalLinks = [
    { label: "Terms of Ledger" },
    { label: "Custodial Policy" },
    { label: "OFAC Compliance" },
    { label: "SLA Guarantee" }
  ];

  const handleLinkClick = (pageVal: string) => {
    setActivePage(pageVal);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="main-footer" className="bg-[#09090B] border-t border-white/6 pt-16 pb-12 relative overflow-hidden px-6 md:px-8">
      {/* Visual background ambient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#00E676]/[0.01] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/5">
          
          {/* Logo & Corporate Statement (4 cols) */}
          <div className="md:col-span-4 text-left space-y-4">
            <button
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
            >
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-[#3B82F6] to-[#00E676] p-[1.5px] transition-transform duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-[#09090B] rounded-[7px] flex items-center justify-center">
                  <Shield className="w-3.5 h-3.5 text-[#00E676]" />
                </div>
              </div>
              <div>
                <span className="font-sans font-bold text-base tracking-tight text-white block leading-none">APEX</span>
                <span className="font-mono text-[8px] tracking-widest text-[#B5B5B5]/60 block uppercase mt-0.5">CAPITAL</span>
              </div>
            </button>
            
            <p className="font-sans text-xs text-[#B5B5B5]/60 leading-relaxed max-w-sm">
              Apex Capital operates as a premier sovereign node routing architecture, empowering global enterprises, multi-nationals, and sovereign funds to manage liquidity securely and sweep yields dynamically with zero settlement drag.
            </p>
          </div>

          {/* Links Grid columns (6 cols) */}
          <div className="md:col-span-6 grid grid-cols-3 gap-6 text-left">
            {/* Company Links */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-bold">Company</span>
              <ul className="space-y-2.5">
                {companyLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.value)}
                      className="font-sans text-xs text-[#B5B5B5] hover:text-[#00E676] transition-colors cursor-pointer block"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Links */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-bold">Resources</span>
              <ul className="space-y-2.5">
                {resourceLinks.map((link, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleLinkClick(link.value)}
                      className="font-sans text-xs text-[#B5B5B5] hover:text-[#00E676] transition-colors cursor-pointer block"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div className="space-y-4">
              <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-bold">Legal Specifications</span>
              <ul className="space-y-2.5">
                {legalLinks.map((link, idx) => (
                  <li key={idx}>
                    <span className="font-sans text-xs text-[#B5B5B5]/60 block">
                      {link.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Institutional Newsletter (2 cols) */}
          <div className="md:col-span-2 text-left space-y-4">
            <span className="font-mono text-[9px] text-[#B5B5B5]/40 uppercase tracking-widest block font-bold">SYSTEM TELEMETRY</span>
            <div className="space-y-1 bg-white/[0.01] border border-white/5 rounded-xl p-3 font-mono text-[8px] text-[#B5B5B5]/60 uppercase">
              <div>LEDGER STATUS: <strong className="text-[#00E676]">ONLINE</strong></div>
              <div className="mt-1">BLOCK ROUTE: <strong className="text-white">OPTIMAL</strong></div>
              <div className="mt-1">ISO 20022: <strong className="text-white">COMPLIANT</strong></div>
            </div>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 font-mono text-[9px] text-[#B5B5B5]/30">
          <div>
            &copy; 2026 APEX CAPITAL GROUP INC. ALL SOVEREIGN RIGHTS RESERVED.
          </div>
          <div className="flex gap-4">
            <span>SECURED WITH MPC SYSTEMS</span>
            <span>SOC2 TYPE II COMPLIANT</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
