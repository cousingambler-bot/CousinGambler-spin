"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { usePoints } from "@/lib/points";
import { fmt } from "@/lib/rng";

const links = [
  { href: "/play", label: "Play" },
  { href: "/slap", label: "Slap" },
  { href: "/spin", label: "Wheel" },
  { href: "/cases", label: "Cases" },
  { href: "/hunt", label: "Bonus Hunt" },
  { href: "/leaderboards/stake", label: "Races" },
  { href: "/shop", label: "Store" },
  { href: "/clips", label: "Clips" },
  { href: "/vip", label: "VIP" },
];
const seg = (h: string) => h.split("/")[1];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const { points, ready } = usePoints();
  return (
    <header className="nav">
      <Link href="/" className="brand" onClick={() => setOpen(false)}>
        COUSIN<b>GAMBLER</b>
      </Link>
      <nav className={open ? "links open" : "links"}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className={seg(path) === seg(l.href) ? "on" : ""} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="pts">{ready ? fmt(points) : "–"} pts</div>
      <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        ☰
      </button>
    </header>
  );
}
