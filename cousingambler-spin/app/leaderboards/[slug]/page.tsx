import Link from "next/link";
import { notFound } from "next/navigation";
import Countdown from "@/components/Countdown";
import { BOARDS } from "@/lib/info";

export function generateStaticParams() {
  return Object.keys(BOARDS).map((slug) => ({ slug }));
}

export default async function Board({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const b = BOARDS[slug];
  if (!b) notFound();
  return (
    <section>
      <h1>{b.title}</h1>
      <div className="row">
        {Object.entries(BOARDS).map(([s, x]) => (
          <Link key={s} href={`/leaderboards/${s}`} className={s === slug ? "btn" : "btn ghost"}>{x.title}</Link>
        ))}
      </div>
      <p className="mute">Resets in</p>
      <Countdown to="2027-01-01T00:00:00" />
      <table className="tbl">
        <thead><tr><th>#</th><th>Player</th><th>{b.unit}</th></tr></thead>
        <tbody>
          {b.rows.map(([n, v], i) => (
            <tr key={n}><td>{i + 1}</td><td>{n}</td><td>{v.toLocaleString("en-US")}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="mute small">Demo data. Connect your real race source to show live results.</p>
    </section>
  );
}
