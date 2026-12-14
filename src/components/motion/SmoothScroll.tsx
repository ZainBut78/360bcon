"use client";

import { useEffect } from "react";
import type LenisInstance from "lenis";

/**
 * Smooth scrolling is loaded on demand, after the first wheel/keyboard scroll.
 * Keeping Lenis out of the initial bundle removes a ~30 KB script (and its
 * layout measurement work) from the critical path, while desktop users still
 * get smooth scrolling as soon as they start scrolling.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let lenis: LenisInstance | null = null;
    let frame = 0;
    let loading = false;
    let destroyed = false;
    let idleTimer: ReturnType<typeof setTimeout> | undefined;

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const resetIdle = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(stop, 1600);
    };

    const loop = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(loop);
    };

    const start = async () => {
      if (destroyed || loading) return;
      if (!lenis) {
        loading = true;
        const { default: Lenis } = await import("lenis");
        if (destroyed) return;
        lenis = new Lenis({
          duration: 1.1,
          smoothWheel: true,
          wheelMultiplier: 1,
        });
        lenis.on("scroll", resetIdle);
        loading = false;
      }
      if (!frame) frame = requestAnimationFrame(loop);
      resetIdle();
    };

    const onWheel = () => {
      void start();
    };

    const scrollKeys = new Set([
      "ArrowDown",
      "ArrowUp",
      "PageDown",
      "PageUp",
      "Home",
      "End",
      " ",
    ]);

    const onKey = (event: KeyboardEvent) => {
      if (scrollKeys.has(event.key)) void start();
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);

    return () => {
      destroyed = true;
      stop();
      clearTimeout(idleTimer);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      lenis?.destroy();
    };
  }, []);

  return null;
}
