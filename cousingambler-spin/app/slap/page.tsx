"use client";
import { useEffect, useRef, useState } from "react";
import { usePoints } from "@/lib/points";

const BOTS = ["fr****on", "mo****gz", "Re****ck", "cl****is"];
const START = 30;

export default function Slap() {
  const { spend, add } = usePoints();
  const [view, setView] = useState({ pot: 100, time: START, last: "nobody yet" });
  const [msg, setMsg] = useState("");
  const st = useRef({ pot: 100, time: START, last: "" });

  const sync = () => setView({ pot: st.current.pot, time: st.current.time, last: st.current.last || "nobody yet" });

  useEffect(() => {
    const id = setInterval(() => {
      const s = st.current;
      if (Math.random() < 0.2) {
        s.pot += 10;
        s.time = START;
        s.last = BOTS[Math.floor(Math.random() * BOTS.length)];
      } else {
        s.time -= 1;
      }
      if (s.time <= 0) {
        if (s.last === "You") {
          add(s.pot);
          setMsg(`You won the pot: ${s.pot} points!`);
        } else {
          setMsg(`${s.last || "Nobody"} won the pot (${s.pot} points).`);
        }
        s.pot = 100;
        s.time = START;
        s.last = "";
      }
      setView({ pot: s.pot, time: s.time, last: s.last || "nobody yet" });
    }, 1000);
    return () => clearInterval(id);
  }, [add]);

  function slap() {
    if (!spend(10)) {
      setMsg("Not enough points.");
      return;
    }
    const s = st.current;
    s.pot += 10;
    s.time = START;
    s.last = "You";
    setMsg("");
    sync();
  }

  return (
    <section className="center">
      <h1>Slap</h1>
      <p className="mute">Each slap costs 10 points, adds to the pot and resets the clock. Last slap wins. Other players are simulated in this demo.</p>
      <div className="card big">
        <div className="mute">Pot</div>
        <b>{view.pot} pts</b>
        <div className="mute">Clock: {view.time}s · last slap: {view.last}</div>
      </div>
      <button className="btn" onClick={slap}>🖐️ Slap (10 pts)</button>
      <p className="msg" aria-live="polite">{msg}</p>
    </section>
  );
}
