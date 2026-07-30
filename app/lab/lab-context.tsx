"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type LabContextValue = {
  reducedMotion: boolean;
  setReducedMotion: (value: boolean) => void;
  replayToken: number;
  replayAll: () => void;
};

const LabContext = createContext<LabContextValue | null>(null);

export function LabProvider({ children }: { children: ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [replayToken, setReplayToken] = useState(0);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }, []);

  const value = useMemo(
    () => ({
      reducedMotion,
      setReducedMotion,
      replayToken,
      replayAll: () => setReplayToken((token) => token + 1),
    }),
    [reducedMotion, replayToken],
  );

  return <LabContext.Provider value={value}>{children}</LabContext.Provider>;
}

export function useLab() {
  const context = useContext(LabContext);

  if (!context) {
    throw new Error("useLab must be used inside LabProvider");
  }

  return context;
}
