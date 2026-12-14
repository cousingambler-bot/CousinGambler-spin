import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CousinGambler Spin",
  description: "Spin, collect points and join the CousinGambler community.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}