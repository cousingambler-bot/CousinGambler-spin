import { notFound } from "next/navigation";
import { INFO } from "@/lib/info";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(INFO).map((slug) => ({ slug }));
}

export default async function InfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = INFO[slug];
  if (!p) notFound();
  return (
    <section>
      <h1>{p.title}</h1>
      <p className="mute">{p.intro}</p>
      <div className="grid">
        {p.items.map(([h, t, link]) => (
          <div key={h} className="card"><h3>{h}</h3><p className="mute">{t}</p>{link && <a className="btn" href={link} target="_blank" rel="sponsored noopener">Visit {h}</a>}</div>
        ))}
      </div>
    </section>
  );
}
