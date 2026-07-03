/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import TrustSection from './components/TrustSection';
import PlatformView from './components/PlatformView';
import Solutions from './components/Solutions';
import DashboardView from './components/DashboardView';
import AnalyticsView from './components/AnalyticsView';
import AboutView from './components/AboutView';
import PricingView from './components/PricingView';
import ResourcesView from './components/ResourcesView';
import ContactView from './components/ContactView';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');

  // Smooth scroll to top when changing views
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [activePage]);

  // Page switcher
  const renderActiveView = () => {
    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero setActivePage={setActivePage} />
            <TrustSection />
            <PlatformView />
            <Solutions />
          </>
        );
      case 'solutions':
        return <Solutions />;
      case 'platform':
        return <PlatformView />;
      case 'dashboard':
        return <DashboardView />;
      case 'analytics':
        return <AnalyticsView />;
      case 'pricing':
        return <PricingView />;
      case 'resources':
        return <ResourcesView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      default:
        return <Hero setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-white selection:bg-[#00E676]/20 selection:text-[#00E676] overflow-x-hidden relative flex flex-col justify-between">
      {/* Absolute background effects */}
      <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-[#111113]/30 to-transparent pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#00E676]/[0.01] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-[50%] right-[-10%] w-[500px] h-[500px] bg-[#3B82F6]/[0.01] rounded-full blur-[140px] pointer-events-none" />
      
      {/* Noise Texture layer */}
      <div className="absolute inset-0 bg-repeat opacity-[0.015] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />

      {/* Header Navigation */}
      <Navigation activePage={activePage} setActivePage={setActivePage} />

      {/* Main View Area */}
      <main className="flex-1 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer setActivePage={setActivePage} />
    </div>
  );
}
