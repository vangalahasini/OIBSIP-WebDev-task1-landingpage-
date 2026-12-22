/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { DesignSection } from './components/DesignSection';
import { SpecsSection } from './components/SpecsSection';
import { AboutTestimonialsSection } from './components/AboutTestimonialsSection';
import { ReserveSection } from './components/ReserveSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#111827]">
      <Navbar />
      <main className="flex-1 w-full">
        <HeroSection />
        <DesignSection />
        <SpecsSection />
        <AboutTestimonialsSection />
        <ReserveSection />
      </main>
      <Footer />
    </div>
  );
}
