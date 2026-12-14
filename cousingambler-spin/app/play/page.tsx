"use client";
import { useState } from "react";
import { Blackjack, Chicken, Keno, Limbo, Mines, Plinko, Roll, Slots } from "@/components/games";

const GAMES = [
  { id: "slots", name: "Slots", ui: <Slots /> },
  { id: "chicken", name: "Chicken", ui: <Chicken /> },
  { id: "plinko", name: "Plinko", ui: <Plinko /> },
  { id: "mines", name: "Mines", ui: <Mines /> },
  { id: "blackjack", name: "Blackjack", ui: <Blackjack /> },
  { id: "dice", name: "Dice", ui: <Roll /> },
  { id: "limbo", name: "Limbo", ui: <Limbo /> },
  { id: "coin", name: "Coin Flip", ui: <Roll fixed={50} /> },
  { id: "keno", name: "Keno", ui: <Keno /> },
];

export default function Play() {
  const [id, setId] = useState("slots");
  const game = GAMES.find((g) => g.id === id) ?? GAMES[0];
  return (
    <section>
      <h1>CousinGambler Play</h1>
      <p className="mute">9 free games with points only. No real money, no cash value.</p>
      <div className="tabs" role="tablist">
        {GAMES.map((g) => (
          <button key={g.id} role="tab" aria-selected={g.id === id} className={g.id === id ? "btn" : "btn ghost"} onClick={() => setId(g.id)}>
            {g.name}
          </button>
        ))}
      </div>
      <div className="card game" key={game.id}>
        <h3>{game.name}</h3>
        {game.ui}
      </div>
    </section>
  );
}
