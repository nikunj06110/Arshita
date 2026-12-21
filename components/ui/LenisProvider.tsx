"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { ReactLenis, useLenis } from "lenis/react";

interface LenisState {
  reducedMotion: boolean;
}

const ReducedMotionContext = createContext<LenisState>({ reducedMotion: false });

export function useReducedMotionPref(): boolean {
  return useContext(ReducedMotionContext).reducedMotion;
}

/**
 * Invokes `onScroll` with the active Lenis virtual scroll position (or native
 * window.scrollY when reduced motion disables Lenis).
 */
export function useSyncedScroll(
  onScroll: (scrollY: number) => void,
  deps: React.DependencyList = []
) {
  const reducedMotion = useReducedMotionPref();

  useLenis(
    (lenis) => {
      if (!reducedMotion) {
        onScroll(lenis.scroll);
      }
    },
    [reducedMotion, ...deps]
  );

  useEffect(() => {
    if (!reducedMotion) return;
    const handleScroll = () => onScroll(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion, ...deps]);
}

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Same tree for both cases, so the page never remounts when the
  // reduced-motion preference resolves after hydration. Lenis smoothing is
  // switched off (lerp 1, no smooth wheel) rather than unmounted.
  return (
    <ReducedMotionContext.Provider value={{ reducedMotion }}>
      <ReactLenis
        root
        options={{
          lerp: reducedMotion ? 1 : 0.1,
          duration: 1.2,
          smoothWheel: !reducedMotion,
          anchors: true,
        }}
      >
        {children}
      </ReactLenis>
    </ReducedMotionContext.Provider>
  );
}
