import Link from "next/link";

const more = [["vip", "VIP club"], ["clips", "Clipping program"], ["milestones", "Milestones"], ["raffle", "Raffle"], ["offers", "Partner offers"], ["news", "News"], ["providers", "Providers"], ["contact", "Contact us"], ["privacy", "Privacy"]];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div>
          <div className="brand">COUSIN<b>GAMBLER</b></div>
          <p className="mute">Watch, chat and play with points. Happy New Year 2027! 🎆</p>
        </div>
        <div>
          <h4>Explore</h4>
          <a href="https://kick.com/cousingambler" target="_blank" rel="noopener">Kick</a>
          <a href="https://discord.gg/cousingambler" target="_blank" rel="noopener">Discord</a>
          <a href="https://x.com/cousingambler" target="_blank" rel="noopener">X</a>
          {more.map(([s, l]) => (
            <Link key={s} href={`/${s}`}>{l}</Link>
          ))}
        </div>
        <div>
          <h4>Play responsibly</h4>
          <p className="mute">18+ only. Gambling is not a way to make money. If it stops being fun, stop.</p>
          <a href="https://www.gambleaware.org/" target="_blank" rel="noopener">GambleAware</a>
          <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener">Gambling Therapy</a>
          <a href="https://www.gamtalk.org/" target="_blank" rel="noopener">GamTalk</a>
        </div>
      </div>
      <div className="wrap mute small">© 2026 CousinGambler · cousingambler.com · Points have no cash value. Some links are affiliate links.</div>
    </footer>
  );
}
