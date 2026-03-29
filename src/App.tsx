/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useRef, useEffect } from "react";
import ScrollyCanvas from "./components/ScrollyCanvas";
import Overlay from "./components/Overlay";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Lenis from "lenis";

export default function App() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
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
    <div className="bg-[#020617] min-h-screen text-slate-50 font-sans selection:bg-orange-500/30">
      <CustomCursor />
      <Navbar />
      <main>
        {/* Scrollytelling Hero Zone */}
        <div ref={scrollContainerRef} className="scrolly-container">
          <ScrollyCanvas containerRef={scrollContainerRef} />
          <Overlay containerRef={scrollContainerRef} />
        </div>

        <About />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
