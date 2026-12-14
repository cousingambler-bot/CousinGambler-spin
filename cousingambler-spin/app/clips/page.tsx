import { getClips } from "@/lib/clips";
import { INFO } from "@/lib/info";

export const revalidate = 600;

export default async function Clips() {
  const { clips } = await getClips();
  const info = INFO.clips;
  return (
    <section>
      <h1>{info.title}</h1>
      <p className="mute">{info.intro}</p>
      <h2>Latest clips</h2>
      {clips.length > 0 ? (
        <div className="grid">
          {clips.map((c) => (
            <a key={c.id} className="card hov" href={c.url} target="_blank" rel="noopener">
              {c.thumb && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.thumb} alt="" loading="lazy" style={{ width: "100%", borderRadius: 10, aspectRatio: "16/9", objectFit: "cover" }} />
              )}
              <h3 style={{ marginTop: 10 }}>{c.title}</h3>
              <span className="mute small">{c.views.toLocaleString("en-US")} views</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="card">
          <p className="mute">Clips could not be loaded right now.</p>
          <a className="btn" href="https://kick.com/cousingambler/clips" target="_blank" rel="noopener">Open clips on Kick</a>
        </div>
      )}
      <h2>How the program works</h2>
      <div className="grid">
        {info.items.map(([h, t]) => (
          <div key={h} className="card"><h3>{h}</h3><p className="mute">{t}</p></div>
        ))}
      </div>
    </section>
  );
}
