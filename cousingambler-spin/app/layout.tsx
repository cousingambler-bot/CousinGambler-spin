import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { PointsProvider } from "@/lib/points";
import Nav from "@/components/Nav";
import Snow from "@/components/Snow";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://cousingambler.com"),
  title: "CousinGambler",
  description: "Watch, chat and win with points. Daily wheel, cases, hunts and races.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <PointsProvider>
          <Snow />
          <div className="bar">
            🎆 New Year Race 2027 starts at midnight <Link href="/leaderboards/stake">View race</Link>
          </div>
          <Nav />
          <main className="wrap">{children}</main>
          <Footer />
        </PointsProvider>
      </body>
    </html>
  );
}
