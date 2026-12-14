"use client";
import { useEffect, useState } from "react";
import Countdown from "@/components/Countdown";
import { fmt } from "@/lib/rng";

export default function Hunt() {
  const [guess, setGuess] = useState("");
  const [saved, setSaved] = useState<number | null>(null);

  useEffect(() => {
    try {
      const g = localStorage.getItem("cg_hunt_guess");
      if (g) setSaved(Number(g));
    } catch {
      /* storage unavailable */
    }
  }, []);

  function submit() {
    const n = Math.floor(Number(guess));
    if (!(n > 0)) return;
    setSaved(n);
    try {
      localStorage.setItem("cg_hunt_guess", String(n));
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <section>
      <h1>Bonus Hunt</h1>
      <p className="mute">Guess the final balance of the hunt. The closest guess wins 5,000 points (demo prize).</p>
      <div className="card">
        <h3>Guesses close in</h3>
        <Countdown to="2026-12-20T20:00:00" />
        <label className="field">Your guess
          <input type="number" min={1} value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="e.g. 12500" />
        </label>
        <button className="btn" onClick={submit}>Save guess</button>
        {saved !== null && <p className="msg">Your guess: {fmt(saved)}</p>}
      </div>
    </section>
  );
}
