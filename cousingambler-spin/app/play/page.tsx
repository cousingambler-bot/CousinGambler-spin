"use client";
import { useState } from "react";
import { usePoints } from "@/lib/points";
import { fmt } from "@/lib/rng";

function Roll({ title, fixed }: { title: string; fixed?: number }) {
  const { spend, add } = usePoints();
  const [bet, setBet] = useState(10);
  const [chance, setChance] = useState(fixed ?? 50);
  const [out, setOut] = useState("");
  const mult = 96 / chance;

  function go() {
    const b = Math.floor(bet);
    if (!(b > 0) || !spend(b)) {
      setOut("Not enough points.");
      return;
    }
    const roll = Math.random() * 100;
    const win = roll < chance;
    if (win) add(Math.floor(b * mult));
    setOut(`Roll ${roll.toFixed(2)} (needed under ${chance}). ${win ? `You won ${fmt(Math.floor(b * mult))} points!` : "You lost."}`);
  }

  return (
    <div className="card">
      <h3>{title}</h3>
      <label className="field">Bet (points)
        <input type="number" min={1} value={bet} onChange={(e) => setBet(Number(e.target.value))} />
      </label>
      {fixed === undefined && (
        <label className="field">Win chance: {chance}% · pays x{mult.toFixed(2)}
          <input type="range" min={5} max={95} value={chance} onChange={(e) => setChance(Number(e.target.value))} />
        </label>
      )}
      {fixed !== undefined && <p className="mute small">50% chance · pays x{mult.toFixed(2)}</p>}
      <button className="btn" onClick={go}>Play</button>
      <p className="msg" aria-live="polite">{out}</p>
    </div>
  );
}

export default function Play() {
  return (
    <section>
      <h1>CousinGambler Play</h1>
      <p className="mute">Free games with points only. More games are coming.</p>
      <div className="grid">
        <Roll title="Coin Flip" fixed={50} />
        <Roll title="Dice" />
      </div>
    </section>
  );
}
