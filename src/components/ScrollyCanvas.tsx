import React, { useRef, useEffect, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "motion/react";

const FRAME_COUNT = 120;
const BASE_URL = (import.meta as any).env.BASE_URL || "/";

function getFramePath(index: number): string {
  const padded = String(index).padStart(3, "0");
  return `${BASE_URL}sequence/frame_${padded}_delay-0.066s.png`;
}

export default function ScrollyCanvas({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const currentFrameRef = useRef(0);

  // Cover-fit draw logic
  const renderFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const img = imagesRef.current[index];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // object-fit: cover
    const scale = Math.max(cw / iw, ch / ih);
    const sw = cw / scale;
    const sh = ch / scale;
    const sx = (iw - sw) / 2;
    const sy = (ih - sh) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, cw, ch);
  }, []);

  // Preload all frames
  useEffect(() => {
    let loaded = 0;
    const images: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / FRAME_COUNT) * 100));
        if (loaded === FRAME_COUNT) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loaded++;
        setLoadProgress(Math.round((loaded / FRAME_COUNT) * 100));
      };
      images[i] = img;
    }
  }, []);

  // Draw first frame when loaded
  useEffect(() => {
    if (isLoaded) {
      renderFrame(0);
    }
  }, [isLoaded, renderFrame]);

  // Handle canvas resize
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (isLoaded) renderFrame(currentFrameRef.current);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [isLoaded, renderFrame]);

  // Scroll → frame mapping
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(
    scrollYProgress,
    [0, 1],
    [0, FRAME_COUNT - 1]
  );

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const idx = Math.min(Math.max(Math.round(latest), 0), FRAME_COUNT - 1);
    if (idx !== currentFrameRef.current) {
      currentFrameRef.current = idx;
      renderFrame(idx);
    }
  });

  return (
    <>
      {/* Loading overlay */}
      {!isLoaded && (
        <div className="scrolly-loader">
          <div className="scrolly-loader-inner">
            <div className="scrolly-loader-bar">
              <div
                className="scrolly-loader-fill"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <span className="scrolly-loader-text">
              Loading experience… {loadProgress}%
            </span>
          </div>
        </div>
      )}

      {/* Sticky canvas wrapper */}
      <div className="scrolly-sticky">
        <canvas ref={canvasRef} className="scrolly-canvas" />
        <div className="scrolly-vignette" />
      </div>
    </>
  );
}
