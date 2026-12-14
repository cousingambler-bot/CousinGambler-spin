"use client";
import { useState } from "react";
import { usePoints } from "@/lib/points";
import { fmt, sample } from "@/lib/rng";

const HE = 0.96;

function useStake() {
  const { spend, add } = usePoints();
  const [bet, setBet] = useState(10);
  const [msg, setMsg] = useState("");
  const take = () => {
    if (!(bet > 0) || !spend(bet)) {
      setMsg("Not enough points.");
      return false;
    }
    return true;
  };
  return { bet, setBet, msg, setMsg, take, add };
}

function Bet({ bet, setBet, disabled }: { bet: number; setBet: (n: number) => void; disabled?: boolean }) {
  const { points } = usePoints();
  return (
    <label className="field">Bet (points) · balance {fmt(points)}
      <input type="number" min={1} value={bet} disabled={disabled} onChange={(e) => setBet(Math.floor(Number(e.target.value)) || 0)} />
    </label>
  );
}

const Msg = ({ t }: { t: string }) => <p className="msg" aria-live="polite">{t}</p>;

/* Coin Flip + Dice */
export function Roll({ fixed }: { fixed?: number }) {
  const s = useStake();
  const [chance, setChance] = useState(fixed ?? 50);
  const mult = 96 / chance;
  function go() {
    if (!s.take()) return;
    const roll = Math.random() * 100;
    const win = roll < chance;
    const pay = Math.floor(s.bet * mult);
    if (win) s.add(pay);
    s.setMsg(`Roll ${roll.toFixed(2)} (needed under ${chance}). ${win ? `You won ${fmt(pay)}!` : "You lost."}`);
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} />
      {fixed === undefined ? (
        <label className="field">Win chance: {chance}% · pays x{mult.toFixed(2)}
          <input type="range" min={5} max={95} value={chance} onChange={(e) => setChance(Number(e.target.value))} />
        </label>
      ) : (
        <p className="mute small">50% chance · pays x{mult.toFixed(2)}</p>
      )}
      <button className="btn" onClick={go}>Play</button>
      <Msg t={s.msg} />
    </div>
  );
}

/* Limbo */
export function Limbo() {
  const s = useStake();
  const [target, setTarget] = useState(2);
  function go() {
    if (!(target >= 1.01) || !s.take()) return;
    const r = Math.max(Math.random(), 1e-9);
    const result = Math.min(1e6, Math.floor((HE / r) * 100) / 100);
    const win = result >= target;
    const pay = Math.floor(s.bet * target);
    if (win) s.add(pay);
    s.setMsg(`Result x${result.toFixed(2)}. ${win ? `You won ${fmt(pay)}!` : "You lost."}`);
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} />
      <label className="field">Target multiplier · win chance {target >= 1.01 ? (96 / target).toFixed(2) : "–"}%
        <input type="number" min={1.01} step={0.01} value={target} onChange={(e) => setTarget(Number(e.target.value))} />
      </label>
      <button className="btn" onClick={go}>Play</button>
      <Msg t={s.msg} />
    </div>
  );
}

/* Keno */
const comb = (n: number, k: number) => {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return r;
};
const kenoMult = (n: number, k: number) => {
  const need = Math.max(1, Math.floor(n / 2));
  if (k < need) return 0;
  const p = (comb(10, k) * comb(30, n - k)) / comb(40, n);
  return Math.min(10000, Math.floor((HE / ((n - need + 1) * p)) * 100) / 100);
};

export function Keno() {
  const s = useStake();
  const [picks, setPicks] = useState<number[]>([]);
  const [drawn, setDrawn] = useState<number[]>([]);
  const n = picks.length;
  const need = Math.max(1, Math.floor(n / 2));
  const toggle = (i: number) => {
    setDrawn([]);
    setPicks((p) => (p.includes(i) ? p.filter((x) => x !== i) : p.length < 8 ? [...p, i] : p));
  };
  function go() {
    if (n < 1) {
      s.setMsg("Pick 1 to 8 numbers.");
      return;
    }
    if (!s.take()) return;
    const d = sample(40, 10);
    setDrawn(d);
    const hits = picks.filter((p) => d.includes(p)).length;
    const m = kenoMult(n, hits);
    const pay = Math.floor(s.bet * m);
    if (m > 0) s.add(pay);
    s.setMsg(`${hits} hits${m > 0 ? ` · x${m} · won ${fmt(pay)}` : " · no win"}`);
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} />
      <div className="board keno">
        {Array.from({ length: 40 }, (_, i) => {
          const pick = picks.includes(i);
          const hit = pick && drawn.includes(i);
          return (
            <button key={i} className={`cell ${pick ? "pick" : ""} ${hit ? "hit" : drawn.includes(i) ? "miss" : ""}`} onClick={() => toggle(i)} aria-pressed={pick}>
              {i + 1}
            </button>
          );
        })}
      </div>
      {n > 0 && (
        <p className="mute small">Pays: {Array.from({ length: n - need + 1 }, (_, j) => `${need + j} hits x${kenoMult(n, need + j)}`).join(" · ")}</p>
      )}
      <button className="btn" onClick={go}>Draw 10</button>
      <Msg t={s.msg} />
    </div>
  );
}

/* Mines */
type MinesRound = { bombs: number[]; shown: number[]; over: boolean; mines: number; bet: number };
const minesMult = (k: number, mines: number) => {
  let m = HE;
  for (let i = 0; i < k; i++) m *= (25 - i) / (25 - mines - i);
  return m;
};

export function Mines() {
  const s = useStake();
  const [mines, setMines] = useState(3);
  const [r, setR] = useState<MinesRound | null>(null);
  const live = r !== null && !r.over;
  const cur = r ? minesMult(r.shown.length, r.mines) : 1;

  function start() {
    if (!s.take()) return;
    setR({ bombs: sample(25, mines), shown: [], over: false, mines, bet: s.bet });
    s.setMsg("");
  }
  function cash(round: MinesRound, shown: number[]) {
    const pay = Math.floor(round.bet * minesMult(shown.length, round.mines));
    s.add(pay);
    setR({ ...round, shown, over: true });
    s.setMsg(`Cashed out ${fmt(pay)} (x${minesMult(shown.length, round.mines).toFixed(2)})`);
  }
  function click(i: number) {
    if (!r || r.over || r.shown.includes(i)) return;
    if (r.bombs.includes(i)) {
      setR({ ...r, shown: [...r.shown, i], over: true });
      s.setMsg("Boom! You lost.");
      return;
    }
    const shown = [...r.shown, i];
    if (shown.length === 25 - r.mines) cash(r, shown);
    else setR({ ...r, shown });
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} disabled={live} />
      <label className="field">Mines: {mines}
        <input type="range" min={1} max={10} value={mines} disabled={live} onChange={(e) => setMines(Number(e.target.value))} />
      </label>
      <div className="board mines">
        {Array.from({ length: 25 }, (_, i) => {
          const bomb = r?.bombs.includes(i);
          const open = r?.shown.includes(i);
          const reveal = r?.over && bomb;
          return (
            <button key={i} className={`cell ${open && !bomb ? "hit" : ""} ${reveal ? "miss" : ""}`} onClick={() => click(i)} disabled={!live}>
              {reveal ? "💣" : open ? "💎" : "?"}
            </button>
          );
        })}
      </div>
      {live ? (
        <button className="btn" disabled={!r || r.shown.length === 0} onClick={() => r && cash(r, r.shown)}>
          Cash out {r ? fmt(Math.floor(r.bet * cur)) : 0} (x{cur.toFixed(2)})
        </button>
      ) : (
        <button className="btn" onClick={start}>Start</button>
      )}
      <Msg t={s.msg} />
    </div>
  );
}

/* Plinko */
const PL = [16, 5.6, 2.8, 1.4, 1.1, 0.8, 0.5, 0.8, 1.1, 1.4, 2.8, 5.6, 16];

export function Plinko() {
  const s = useStake();
  const [slot, setSlot] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  function go() {
    if (busy || !s.take()) return;
    setBusy(true);
    setSlot(null);
    s.setMsg("Dropping…");
    let k = 0;
    for (let i = 0; i < 12; i++) if (Math.random() < 0.5) k++;
    const pay = Math.floor(s.bet * PL[k]);
    setTimeout(() => {
      setSlot(k);
      s.add(pay);
      s.setMsg(`x${PL[k]} · ${pay >= s.bet ? "won" : "returned"} ${fmt(pay)}`);
      setBusy(false);
    }, 900);
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} disabled={busy} />
      <div className="plinko">
        {PL.map((m, i) => (
          <span key={i} className={i === slot ? "on" : ""}>x{m}</span>
        ))}
      </div>
      <button className="btn" onClick={go} disabled={busy}>Drop ball</button>
      <Msg t={s.msg} />
    </div>
  );
}

/* Blackjack */
const draw = () => 1 + Math.floor(Math.random() * 13);
const val = (h: number[]) => {
  let t = 0;
  let aces = 0;
  for (const c of h) {
    if (c === 1) {
      aces++;
      t += 11;
    } else t += Math.min(c, 10);
  }
  while (t > 21 && aces > 0) {
    t -= 10;
    aces--;
  }
  return t;
};
const nm = (c: number) => (c === 1 ? "A" : c === 11 ? "J" : c === 12 ? "Q" : c === 13 ? "K" : String(c));

export function Blackjack() {
  const s = useStake();
  const [g, setG] = useState<{ p: number[]; d: number[]; bet: number; live: boolean } | null>(null);

  function deal() {
    if (!s.take()) return;
    const p = [draw(), draw()];
    const d = [draw(), draw()];
    if (val(p) === 21) {
      if (val(d) === 21) {
        s.add(s.bet);
        s.setMsg("Both have blackjack. Push.");
      } else {
        s.add(Math.floor(s.bet * 2.5));
        s.setMsg("Blackjack! Pays 3:2.");
      }
      setG({ p, d, bet: s.bet, live: false });
      return;
    }
    s.setMsg("");
    setG({ p, d, bet: s.bet, live: true });
  }
  function hit() {
    if (!g?.live) return;
    const p = [...g.p, draw()];
    if (val(p) > 21) {
      setG({ ...g, p, live: false });
      s.setMsg("Bust. You lost.");
    } else setG({ ...g, p });
  }
  function stand() {
    if (!g?.live) return;
    const d = [...g.d];
    while (val(d) < 17) d.push(draw());
    const pv = val(g.p);
    const dv = val(d);
    if (dv > 21 || pv > dv) {
      s.add(g.bet * 2);
      s.setMsg(`You win ${fmt(g.bet * 2)}!`);
    } else if (pv === dv) {
      s.add(g.bet);
      s.setMsg("Push. Bet returned.");
    } else s.setMsg("Dealer wins.");
    setG({ ...g, d, live: false });
  }
  const show = (h: number[], hide: boolean) => h.map((c, i) => (hide && i === 1 ? "?" : nm(c))).join(" ");
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} disabled={g?.live} />
      {g && (
        <div className="hands">
          <p>Dealer: <b>{show(g.d, g.live)}</b> {!g.live && `(${val(g.d)})`}</p>
          <p>You: <b>{show(g.p, false)}</b> ({val(g.p)})</p>
        </div>
      )}
      {g?.live ? (
        <div className="row">
          <button className="btn" onClick={hit}>Hit</button>
          <button className="btn ghost" onClick={stand}>Stand</button>
        </div>
      ) : (
        <button className="btn" onClick={deal}>Deal</button>
      )}
      <Msg t={s.msg} />
    </div>
  );
}

/* Slots */
const SYM: [string, number][] = [["🍒", 30], ["🍋", 25], ["🔔", 20], ["⭐", 15], ["7️⃣", 8], ["💎", 2]];
const TRIPLE: Record<string, number> = { "🍒": 6, "🍋": 10, "🔔": 20, "⭐": 40, "7️⃣": 150, "💎": 2000 };
const spinSym = () => {
  let r = Math.random() * 100;
  for (const [x, w] of SYM) {
    r -= w;
    if (r < 0) return x;
  }
  return "🍒";
};

export function Slots() {
  const s = useStake();
  const [reels, setReels] = useState(["🎰", "🎰", "🎰"]);
  function go() {
    if (!s.take()) return;
    const r = [spinSym(), spinSym(), spinSym()];
    setReels(r);
    let m = 0;
    if (r[0] === r[1] && r[1] === r[2]) m = TRIPLE[r[0]];
    else if (r.filter((x) => x === "🍒").length === 2) m = 1.4;
    const pay = Math.floor(s.bet * m);
    if (pay > 0) s.add(pay);
    s.setMsg(m > 0 ? `x${m} · won ${fmt(pay)}!` : "No win.");
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} />
      <div className="reels">{reels.map((x, i) => <span key={i}>{x}</span>)}</div>
      <p className="mute small">3 of a kind: 🍒 x6 · 🍋 x10 · 🔔 x20 · ⭐ x40 · 7️⃣ x150 · 💎 x2000. Two 🍒: x1.4</p>
      <button className="btn" onClick={go}>Spin</button>
      <Msg t={s.msg} />
    </div>
  );
}

/* Chicken */
const LEVELS = { Easy: 0.9, Medium: 0.8, Hard: 0.65 } as const;
type Level = keyof typeof LEVELS;

export function Chicken() {
  const s = useStake();
  const [lvl, setLvl] = useState<Level>("Medium");
  const [r, setR] = useState<{ steps: number; bet: number; lvl: Level; live: boolean } | null>(null);
  const live = r?.live === true;
  const mult = (steps: number, l: Level) => HE * Math.pow(1 / LEVELS[l], steps);

  function start() {
    if (!s.take()) return;
    setR({ steps: 0, bet: s.bet, lvl, live: true });
    s.setMsg("");
  }
  function out(steps: number, round: NonNullable<typeof r>) {
    const pay = Math.floor(round.bet * mult(steps, round.lvl));
    s.add(pay);
    setR({ ...round, steps, live: false });
    s.setMsg(`Cashed out ${fmt(pay)} (x${mult(steps, round.lvl).toFixed(2)})`);
  }
  function cross() {
    if (!r || !r.live) return;
    if (Math.random() < LEVELS[r.lvl]) {
      const steps = r.steps + 1;
      if (steps >= 25) out(steps, r);
      else setR({ ...r, steps });
    } else {
      setR({ ...r, live: false });
      s.setMsg("The chicken didn't make it. You lost.");
    }
  }
  return (
    <div>
      <Bet bet={s.bet} setBet={s.setBet} disabled={live} />
      <label className="field">Difficulty
        <select value={lvl} disabled={live} onChange={(e) => setLvl(e.target.value as Level)}>
          {(Object.keys(LEVELS) as Level[]).map((l) => <option key={l}>{l}</option>)}
        </select>
      </label>
      {r && <div className="reels"><span>🐔</span><span className="small">Step {r.steps} · x{mult(r.steps, r.lvl).toFixed(2)}</span></div>}
      {live && r ? (
        <div className="row">
          <button className="btn" onClick={cross}>Cross the road</button>
          <button className="btn ghost" disabled={r.steps === 0} onClick={() => out(r.steps, r)}>Cash out</button>
        </div>
      ) : (
        <button className="btn" onClick={start}>Start</button>
      )}
      <Msg t={s.msg} />
    </div>
  );
}
