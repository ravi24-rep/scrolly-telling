import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface TextSection {
  text: string;
  sub: string;
  align: "center" | "left" | "right";
  rangeIn: [number, number];
  rangeOut: [number, number];
}

const sections: TextSection[] = [
  {
    text: "Ravi Kumar",
    sub: "Creative Developer",
    align: "center",
    rangeIn: [0.0, 0.08],
    rangeOut: [0.15, 0.22],
  },
  {
    text: "I build digital",
    sub: "experiences.",
    align: "left",
    rangeIn: [0.25, 0.33],
    rangeOut: [0.40, 0.48],
  },
  {
    text: "Bridging design",
    sub: "and engineering.",
    align: "right",
    rangeIn: [0.52, 0.60],
    rangeOut: [0.67, 0.75],
  },
];

function OverlaySection({
  section,
  scrollYProgress,
}: {
  key?: number | string;
  section: TextSection;
  scrollYProgress: any;
}) {
  const opacity = useTransform(
    scrollYProgress,
    [
      section.rangeIn[0],
      section.rangeIn[1],
      section.rangeOut[0],
      section.rangeOut[1],
    ],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [
      section.rangeIn[0],
      section.rangeIn[1],
      section.rangeOut[0],
      section.rangeOut[1],
    ],
    [80, 0, 0, -80]
  );

  const scale = useTransform(
    scrollYProgress,
    [
      section.rangeIn[0],
      section.rangeIn[1],
      section.rangeOut[0],
      section.rangeOut[1],
    ],
    [0.9, 1, 1, 0.95]
  );

  const alignmentClass =
    section.align === "center"
      ? "overlay-center"
      : section.align === "left"
      ? "overlay-left"
      : "overlay-right";

  return (
    <motion.div
      style={{ opacity, y, scale }}
      className={`overlay-section ${alignmentClass}`}
    >
      <h2 className="overlay-title">{section.text}</h2>
      <p className="overlay-subtitle">{section.sub}</p>
    </motion.div>
  );
}

export default function Overlay({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <div className="overlay-container">
      {sections.map((section, i) => (
        <OverlaySection
          key={i}
          section={section}
          scrollYProgress={scrollYProgress}
        />
      ))}

      {/* Scroll indicator at the very top */}
      <motion.div
        className="scroll-indicator"
        style={{
          opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]),
        }}
      >
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
        <span className="scroll-text">Scroll to explore</span>
      </motion.div>
    </div>
  );
}
