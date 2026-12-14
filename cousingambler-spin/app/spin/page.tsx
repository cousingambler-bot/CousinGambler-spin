"use client";
import { useEffect, useState } from "react";
import { usePoints } from "@/lib/points";
import { fmt, pickWeighted } from "@/lib/rng";

const P: [number, number][] = [[25, 30], [50, 26], [100, 18], [150, 10], [250, 8], [500, 5], [1000, 2.5], [5000, 0.5]];
const A = 360 / P.length;
const COL = ["#ff5a67", "#ffcf5c", "#7fd6ff", "#eef4ff"];
const COOLDOWN = 864e5;
const pt = (a: number, r: number) => {
  const t = ((a - 90) * Math.PI) / 180;
  return [r * Math.cos(t), r * Math.sin(t)];
};
const segs = P.map(([v], i) => {
  const s = pt(i * A, 100);
  const e = pt((i + 1) * A, 100);
  const m = pt(i * A + A / 2, 68);
  return { v, i, d: `M0 0L${s[0]} ${s[1]}A100 100 0 0 1 ${e[0]} ${e[1]}Z`, m };
});
const clock = (ms: number) => {
  const s = Math.ceil(ms / 1000);
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x) => String(x).padStart(2, "0")).join(":");
};

export default function Spin() {
  const { add, lastSpin, markSpin, ready } = usePoints();
  const [rot, setRot] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [now, setNow] = useState(0);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = lastSpin ? Math.max(0, COOLDOWN - (now - lastSpin)) : 0;
  const can = ready && now > 0 && !busy && left <= 0;

  function spin() {
    if (!can) return;
    setBusy(true);
    setMsg("Spinning…");
    const i = pickWeighted(P.map((p) => p[1]));
    const c = i * A + A / 2;
    setRot(rot + 360 * 6 + ((360 - c - (rot % 360) + 360) % 360));
    setTimeout(() => {
      add(P[i][0]);
      markSpin();
      setNow(Date.now());
      setMsg(`You won ${fmt(P[i][0])} points!`);
      setBusy(false);
    }, 5200);
  }

  return (
    <section className="center">
      <span className="chip">Free every day</span>
      <h1>The CousinGambler Wheel</h1>
      <p className="mute">One free spin every 24 hours. Win up to 5,000 points for the store and cases.</p>
      <div className="stage">
        <div className="ptr" />
        <div className="wheel-rot" style={{ transform: `rotate(${rot}deg)` }}>
          <svg viewBox="-104 -104 208 208" role="img" aria-label="Prize wheel">
            {segs.map((s) => (
              <g key={s.i}>
                <path d={s.d} fill={COL[s.i % 4]} stroke="#060a18" strokeWidth="2" />
                <text x={s.m[0]} y={s.m[1]} transform={`rotate(${s.i * A + A / 2} ${s.m[0]} ${s.m[1]})`} textAnchor="middle" dominantBaseline="middle" fontWeight="700" fontSize="12" fill="#060a18">
                  {fmt(s.v)}
                </text>
              </g>
            ))}
            <circle r="12" fill="#060a18" stroke="#ffcf5c" strokeWidth="3" />
          </svg>
        </div>
      </div>
      <button className="btn" onClick={spin} disabled={!can}>
        {busy ? "Spinning…" : left > 0 ? `Next spin in ${clock(left)}` : "Spin now"}
      </button>
      <p className="msg" role="status" aria-live="polite">{msg}</p>
      <h2>Odds</h2>
      <div className="grid small-grid">
        {P.map(([v, w]) => (
          <div key={v} className="card mini"><b>{fmt(v)} pts</b><span className="mute">{w}%</span></div>
        ))}
      </div>
    </section>
  );
}
