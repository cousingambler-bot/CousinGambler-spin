"use client";
import { useState } from "react";
import { usePoints } from "@/lib/points";
import { fmt } from "@/lib/rng";

const ITEMS: [string, string, number][] = [
  ["🎤", "Stream shoutout", 1000],
  ["🎭", "Custom emote vote", 2500],
  ["🎁", "Mystery gift", 3000],
  ["👑", "VIP role for a month", 5000],
];

export default function Shop() {
  const { spend } = usePoints();
  const [msg, setMsg] = useState("");
  return (
    <section>
      <h1>Store</h1>
      <p className="mute">Spend your points. Purchases are not saved in this demo.</p>
      <div className="grid">
        {ITEMS.map(([i, n, p]) => (
          <div key={n} className="card">
            <div className="ico">{i}</div>
            <h3>{n}</h3>
            <button className="btn" onClick={() => setMsg(spend(p) ? `Bought: ${n}` : "Not enough points.")}>{fmt(p)} pts</button>
          </div>
        ))}
      </div>
      <p className="msg" aria-live="polite">{msg}</p>
    </section>
  );
}
