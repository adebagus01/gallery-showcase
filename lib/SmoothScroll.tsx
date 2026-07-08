"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import Lenis from "lenis";

interface SmoothScrollContext {
  lenis: Lenis | null;
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | number) => void;
}

const Ctx = createContext<SmoothScrollContext>({
  lenis: null,
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
});

export const useSmoothScroll = () => useContext(Ctx);

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const instance = new Lenis({ lerp: 0.1 });
    let raf = requestAnimationFrame(function loop(time: number) {
      instance.raf(time);
      raf = requestAnimationFrame(loop);
    });
    setLenis(instance);

    return () => {
      cancelAnimationFrame(raf);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  const stop = useCallback(() => {
    lenis?.stop();
    document.documentElement.classList.add("overflow-hidden");
  }, [lenis]);

  const start = useCallback(() => {
    lenis?.start();
    document.documentElement.classList.remove("overflow-hidden");
  }, [lenis]);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (lenis) {
        lenis.scrollTo(target, { duration: 1.4 });
      } else if (typeof target === "number") {
        window.scrollTo(0, target);
      } else {
        document.querySelector(target)?.scrollIntoView();
      }
    },
    [lenis],
  );

  const value = useMemo(
    () => ({ lenis, stop, start, scrollTo }),
    [lenis, stop, start, scrollTo],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
