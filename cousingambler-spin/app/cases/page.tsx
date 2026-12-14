"use client";
import { useState } from "react";
import { usePoints } from "@/lib/points";
import { fmt, pickWeighted } from "@/lib/rng";

const CASES: { name: string; icon: string; price: number; items: [number, number][] }[] = [
  { name: "Bronze", icon: "🥉", price: 50, items: [[10, 45], [25, 30], [50, 15], [100, 8], [500, 2]] },
  { name: "Silver", icon: "🥈", price: 200, items: [[50, 45], [100, 30], [200, 15], [500, 8], [2000, 2]] },
  { name: "Gold", icon: "🥇", price: 1000, items: [[250, 45], [500, 30], [1000, 15], [2500, 8], [10000, 2]] },
];

export default function Cases() {
  const { spend, add } = usePoints();
  const [res, setRes] = useState<Record<string, string>>({});

  function open(name: string, price: number, items: [number, number][]) {
    if (!spend(price)) {
      setRes({ ...res, [name]: "Not enough points." });
      return;
    }
    const prize = items[pickWeighted(items.map((i) => i[1]))][0];
    add(prize);
    setRes({ ...res, [name]: `You got ${fmt(prize)} points!` });
  }

  return (
    <section>
      <h1>Cases</h1>
      <p className="mute">Open a case with points. Prizes are points only in this demo.</p>
      <div className="grid">
        {CASES.map((c) => (
          <div key={c.name} className="card">
            <div className="ico">{c.icon}</div>
            <h3>{c.name} case</h3>
            <p className="mute small">Prizes: {c.items.map((i) => fmt(i[0])).join(" · ")}</p>
            <button className="btn" onClick={() => open(c.name, c.price, c.items)}>Open for {fmt(c.price)} pts</button>
            <p className="msg" aria-live="polite">{res[c.name]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
