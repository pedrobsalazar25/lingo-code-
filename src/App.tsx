/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { Services } from './components/Services';
import { Plans } from './components/Plans';
import { AddOn } from './components/AddOn';
import { Process } from './components/Process';
import { Benefits } from './components/Benefits';
import { CTA } from './components/CTA';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="font-sans antialiased text-slate-800 selection:bg-brand-orange/20 selection:text-brand-orange relative min-h-screen pb-20 md:pb-0">
      {/* Global Background Mesh for Glassmorphism */}
      <div className="fixed inset-0 z-[-1] bg-slate-50 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-lightblue/30 rounded-full blur-[120px] mix-blend-multiply opacity-70 animate-float" style={{ animationDuration: '15s' }}></div>
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] bg-brand-orange/20 rounded-full blur-[150px] mix-blend-multiply opacity-60 animate-float" style={{ animationDuration: '20s', animationDelay: '2s' }}></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[50%] bg-brand-darkblue/10 rounded-full blur-[140px] mix-blend-multiply opacity-70 animate-float" style={{ animationDuration: '18s', animationDelay: '1s' }}></div>
      </div>

      <Navbar />
      <BottomNav />
      
      <main className="relative z-10">
        <Hero />
        <Problem />
        <Services />
        <Plans />
        <AddOn />
        <Process />
        <Benefits />
        <CTA />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
