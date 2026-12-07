"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** Lenis default-style expo-out — explicit for consistent anchor + wheel feel */
const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

/**
 * In-page jumps (nav, CTAs). Lower lerp + slightly longer duration than raw 0.1
 * reads smoother next to the global wheel smoothing.
 */
export const lenisAnchorScrollOpts = {
  lerp: 0.05,
  duration: 1.2,
  easing: easeOutExpo,
} as const;

function LenisGsapBridge() {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis) return;
    const onScroll = () => ScrollTrigger.update();
    lenis.on("scroll", onScroll);
    const onRefresh = () => lenis.resize();
    ScrollTrigger.addEventListener("refresh", onRefresh);
    ScrollTrigger.refresh();
    return () => {
      lenis.off("scroll", onScroll);
      ScrollTrigger.removeEventListener("refresh", onRefresh);
    };
  }, [lenis]);

  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.055,
        duration: 1.25,
        easing: easeOutExpo,
        wheelMultiplier: 0.92,
        touchMultiplier: 1.12,
        syncTouch: true,
        syncTouchLerp: 0.058,
        smoothWheel: true,
        stopInertiaOnNavigate: true,
      }}
    >
      <LenisGsapBridge />
      {children}
    </ReactLenis>
  );
}
