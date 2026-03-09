/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ParallaxHero from "./components/ParallaxHero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import { useEffect } from "react";
import Lenis from "lenis";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-[#020617] min-h-screen text-slate-50 font-sans selection:bg-indigo-500/30">
      <CustomCursor />
      <Navbar />
      <main>
        <ParallaxHero />
        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
