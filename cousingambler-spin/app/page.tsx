"use client";

import { useEffect, useState } from "react";

const prizes = [
  { label: "5 POINTS", color: "#7047ff", points: 5 },
  { label: "10 POINTS", color: "#25233a", points: 10 },
  { label: "TRY AGAIN", color: "#a34bff", points: 0 },
  { label: "25 POINTS", color: "#25233a", points: 25 },
  { label: "2 POINTS", color: "#7047ff", points: 2 },
  { label: "50 POINTS", color: "#25233a", points: 50 },
  { label: "5 POINTS", color: "#a34bff", points: 5 },
  { label: "100 POINTS", color: "#25233a", points: 100 },
];

const COOLDOWN = 24 * 60 * 60 * 1000;
const SEGMENT = 360 / prizes.length;
const wheelBackground = `conic-gradient(${prizes
  .map((prize, i) => `${prize.color} ${i * SEGMENT}deg ${(i + 1) * SEGMENT}deg`)
  .join(", ")})`;

export default function Home() {
  const [points, setPoints] = useState(0);
  const [lastSpin, setLastSpin] = useState<number | null>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [message, setMessage] = useState("Your next reward is one spin away.");
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const savedPoints = Number(localStorage.getItem("cg_demo_points") || "0");
    const savedSpin = Number(localStorage.getItem("cg_demo_last_spin") || "0");
    setPoints(savedPoints);
    setLastSpin(savedSpin || null);
    setNow(Date.now());
    setReady(true);
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = lastSpin ? Math.max(0, COOLDOWN - (now - lastSpin)) : 0;

  const canSpin = ready && !spinning && remaining <= 0;

  function formatRemaining(ms: number) {
    const total = Math.ceil(ms / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function spin() {
    if (!canSpin) return;
    setSpinning(true);
    setMessage("The wheel is spinning...");
    const index = Math.floor(Math.random() * prizes.length);
    const center = index * SEGMENT + SEGMENT / 2;
    const current = rotation % 360;
    const target = 360 * 6 + ((360 - center - current + 360) % 360);
    setRotation(rotation + target);
    window.setTimeout(() => {
      const prize = prizes[index];
      const newPoints = points + prize.points;
      const spunAt = Date.now();
      setPoints(newPoints);
      setLastSpin(spunAt);
      setNow(spunAt);
      localStorage.setItem("cg_demo_points", String(newPoints));
      localStorage.setItem("cg_demo_last_spin", String(spunAt));
      setMessage(prize.points > 0
        ? `You won ${prize.points} points!`
        : "No points this time. Come back tomorrow!");
      setSpinning(false);
    }, 4300);
  }

  return (
    <main className="site-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="CousinGambler home">
          <span className="brand-mark">C</span>
          <span>COUSIN<span className="purple">GAMBLER</span></span>
        </a>
        <nav>
          <a className="active" href="#spin">Daily Spin</a>
          <a href="#rewards">Rewards</a>
          <a href="#leaderboard">Leaderboard</a>
        </nav>
        <div className="account-pill"><span className="status-dot" /> DEMO PROFILE</div>
      </header>

      <section className="hero">
        <div className="eyebrow"><span className="spark">✦</span> THE COUSIN COMMUNITY</div>
        <h1>YOUR LUCK.<br /><span>YOUR REWARDS.</span></h1>
        <p>Spin daily, collect points and be part of the fam.</p>
      </section>

      <section className="dashboard" id="spin">
        <div className="wheel-card">
          <div className="section-heading">
            <div>
              <div className="eyebrow">DAILY REWARD</div>
              <h2>Daily Spin</h2>
            </div>
            <div className="daily-tag">✦ 24H REWARD</div>
          </div>
          <div className="wheel-wrap">
            <div className="pointer" />
            <div
              className="wheel"
              style={{ transform: `rotate(${rotation}deg)`, background: wheelBackground }}
            >
              {prizes.map((prize, index) => (
                <div
                  className="wheel-label"
                  key={index}
                  style={{ transform: `rotate(${index * SEGMENT + SEGMENT / 2}deg)` }}
                >
                  <span>{prize.label}</span>
                </div>
              ))}
              <div className="wheel-center"><b>CG</b><small>SPIN</small></div>
            </div>
          </div>
          <div className="spin-action">
            <button className="spin-button" onClick={spin} disabled={!canSpin}>
              {spinning ? "SPINNING..." : remaining > 0 ? "SPIN USED" : "SPIN NOW"}
            </button>
            <div className="timer-label">
              {remaining > 0 ? `NEXT SPIN IN ${formatRemaining(remaining)}` : "YOUR DAILY SPIN IS READY"}
            </div>
            <p className="result-message" aria-live="polite">{message}</p>
          </div>
        </div>

        <aside className="side-column">
          <div className="stat-card points-card">
            <div className="stat-top"><span>YOUR POINTS</span><span className="stat-icon">✧</span></div>
            <div className="stat-number">{points.toLocaleString()} <small>PTS</small></div>
            <div className="stat-foot">Keep spinning to build your balance</div>
          </div>
          <div className="stat-card">
            <div className="stat-top"><span>YOUR STATUS</span><span className="live-chip">● ACTIVE</span></div>
            <div className="profile-line"><div className="avatar">CG</div><div><b>Cousin</b><small>Community Member</small></div></div>
            <div className="stat-foot">Connect your Kick account in a future setup step.</div>
          </div>
          <div className="notice-card">
            <div className="notice-icon">ⓘ</div>
            <div><b>Demo version</b><p>This is a visual prototype. Points are stored only in this browser and have no cash value. Login, secure points and admin controls will be connected after setup.</p></div>
          </div>
        </aside>
      </section>

      <section className="lower-grid">
        <div className="feature-card" id="rewards">
          <div className="feature-icon">♢</div><div><span className="eyebrow">COMING NEXT</span><h3>Rewards Store</h3><p>Use your points for community rewards and special perks.</p></div>
          <span className="coming">COMING SOON</span>
        </div>
        <div className="feature-card" id="leaderboard">
          <div className="feature-icon">♜</div><div><span className="eyebrow">COMING NEXT</span><h3>Leaderboard</h3><p>Climb the rankings and compete with the fam.</p></div>
          <span className="coming">COMING SOON</span>
        </div>
      </section>
      <footer><span>© 2026 COUSINGAMBLER</span><span>BUILT FOR THE FAM <b>✦</b></span></footer>
    </main>
  );
}