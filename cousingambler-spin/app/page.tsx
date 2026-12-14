import Link from "next/link";
import Countdown from "@/components/Countdown";
import { BOARDS } from "@/lib/info";

const games = [
  ["🔻", "Play", "/play", "Coin Flip and Dice with points. More games soon."],
  ["🖐️", "Slap", "/slap", "Every slap adds to the pot. Last slap wins it all."],
  ["🎡", "Wheel", "/spin", "One free spin a day. Up to 5,000 points."],
  ["🎁", "Cases", "/cases", "Open cases with points and see what drops."],
  ["🎯", "Bonus Hunt", "/hunt", "Guess the final balance. Closest guess wins."],
];

const faq = [
  ["How do I get points?", "You start with 200, then spin the wheel every day. Chat rewards and milestones come with the Kick login."],
  ["Is it free?", "Yes. Everything here uses points that have no cash value."],
  ["How do prizes work?", "In this demo prizes are points only. Real prizes need a backend and clear terms."],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="chip">🎄 New Year Edition</span>
        <h1>Watch. Chat. <em>Win every day.</em></h1>
        <p className="mute">Free daily spins, cases, bonus hunts and community races. Everything runs on points.</p>
        <div className="row">
          <Link className="btn" href="/spin">Spin the wheel free</Link>
          <Link className="btn ghost" href="/leaderboards/stake">See the race</Link>
          <a className="btn ghost" href="https://kick.com/cousingambler" target="_blank" rel="noopener">Watch on Kick</a>
        </div>
        <div className="stats">
          {[["8", "wheel prizes"], ["5,000", "top wheel prize"], ["3", "case tiers"], ["24h", "between spins"]].map(([n, l]) => (
            <div key={l}><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
      </section>

      <h2>Play now · all free with points</h2>
      <div className="grid">
        {games.map(([i, t, h, d]) => (
          <Link key={h} href={h} className="card hov">
            <div className="ico">{i}</div>
            <h3>{t}</h3>
            <p className="mute">{d}</p>
          </Link>
        ))}
      </div>

      <h2>Live races</h2>
      <div className="card row between">
        <div>
          <h3>Races reset in</h3>
          <Countdown to="2027-01-01T00:00:00" />
        </div>
        <div className="row">
          {Object.entries(BOARDS).map(([slug, b]) => (
            <Link key={slug} href={`/leaderboards/${slug}`} className="card hov mini">
              <b>{b.title}</b>
              <span className="mute">#1 {b.rows[0][0]} · {b.rows[0][1].toLocaleString("en-US")} {b.unit}</span>
            </Link>
          ))}
        </div>
      </div>
      <p className="mute small">Race numbers are demo data.</p>

      <h2>Our partner</h2>
      <div className="card row between">
        <div>
          <h3>Castle.com</h3>
          <p className="mute">Paid partnership, 18+ only. Check the terms and your local rules first, and play responsibly.</p>
        </div>
        <Link className="btn" href="/offers">See offer</Link>
      </div>

      <h2>Monthly raffle</h2>
      <div className="card row between">
        <div>
          <h3>New Year Raffle</h3>
          <p className="mute">Stay active in the community and get tickets automatically.</p>
          <Link className="btn ghost" href="/raffle">How to enter</Link>
        </div>
        <div>
          <p className="mute small">Next draw in</p>
          <Countdown to="2027-01-01T00:00:00" />
        </div>
      </div>

      <h2>Join the community</h2>
      <div className="grid">
        {[["Kick", "Watch live and chat.", "https://kick.com/cousingambler"], ["Discord", "Giveaways and the community.", "https://discord.gg/cousingambler"], ["X", "Big wins and announcements.", "https://x.com/cousingambler"]].map(([n, d, h]) => (
          <a key={n} href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className="card hov"><h3>{n}</h3><p className="mute">{d}</p></a>
        ))}
      </div>

      <h2>FAQ</h2>
      <div className="faq">
        {faq.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p className="mute">{a}</p></details>
        ))}
      </div>
    </>
  );
}
