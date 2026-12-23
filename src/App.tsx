/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MotionConfig } from 'motion/react';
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
import { TawkToChat } from './components/TawkToChat';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="font-sans antialiased bg-[#FFF5E5] text-[#071C2C] relative min-h-screen pb-24 md:pb-0 overflow-x-clip">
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
        <TawkToChat />
      </div>
    </MotionConfig>
  );
}
