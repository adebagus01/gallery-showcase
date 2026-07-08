"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { MotionConfig } from "framer-motion";

interface StageContext {
  /** True once the preloader has lifted — page-load choreography may begin. */
  ready: boolean;
  setReady: (v: boolean) => void;
}

const Ctx = createContext<StageContext>({ ready: true, setReady: () => {} });

export const useStage = () => useContext(Ctx);

export function StageProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const value = useMemo(() => ({ ready, setReady }), [ready]);
  return (
    <Ctx.Provider value={value}>
      {/* reducedMotion="user" downgrades transform animations to fades globally */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </Ctx.Provider>
  );
}
