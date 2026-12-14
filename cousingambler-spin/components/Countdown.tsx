"use client";
import { useEffect, useState } from "react";

export default function Countdown({ to }: { to: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const t = new Date(to).getTime();
    const tick = () => setLeft(Math.max(0, t - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);
  const v = left ?? 0;
  const parts = [["days", Math.floor(v / 864e5)], ["hrs", Math.floor((v % 864e5) / 36e5)], ["min", Math.floor((v % 36e5) / 6e4)], ["sec", Math.floor((v % 6e4) / 1e3)]] as const;
  return (
    <div className="cd">
      {parts.map(([l, n]) => (
        <div key={l}>
          <b>{left === null ? "--" : String(n).padStart(2, "0")}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}
