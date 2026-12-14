"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Ctx = {
  points: number;
  ready: boolean;
  lastSpin: number;
  add: (n: number) => void;
  spend: (n: number) => boolean;
  markSpin: () => void;
};
const C = createContext<Ctx | null>(null);

export function usePoints() {
  const c = useContext(C);
  if (!c) throw new Error("PointsProvider is missing");
  return c;
}

export function PointsProvider({ children }: { children: ReactNode }) {
  const [points, setPoints] = useState(0);
  const [lastSpin, setLastSpin] = useState(0);
  const [ready, setReady] = useState(false);
  const ref = useRef(0);

  const set = useCallback((n: number) => {
    ref.current = n;
    setPoints(n);
    try {
      localStorage.setItem("cg_points", String(n));
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("cg_points");
      set(raw === null ? 200 : Number(raw) || 0);
      setLastSpin(Number(localStorage.getItem("cg_last_spin") || "0"));
    } catch {
      /* storage unavailable */
    }
    setReady(true);
  }, [set]);

  const add = useCallback((n: number) => set(ref.current + n), [set]);
  const spend = useCallback(
    (n: number) => {
      if (ref.current < n) return false;
      set(ref.current - n);
      return true;
    },
    [set],
  );
  const markSpin = useCallback(() => {
    const t = Date.now();
    setLastSpin(t);
    try {
      localStorage.setItem("cg_last_spin", String(t));
    } catch {
      /* storage unavailable */
    }
  }, []);

  return <C.Provider value={{ points, ready, lastSpin, add, spend, markSpin }}>{children}</C.Provider>;
}
