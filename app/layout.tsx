import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atharva Sonawane — Full Stack Developer",
  description:
    "Full Stack Developer building scalable web applications with React, Node.js, FastAPI, and PostgreSQL. Based in Boston, MA.",
  openGraph: {
    title: "Atharva Sonawane — Full Stack Developer",
    description:
      "Full Stack Developer building scalable web applications with React, Node.js, FastAPI, and PostgreSQL.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${mono.variable}`}>
      <body className="font-sans grain">{children}</body>
    </html>
  );
}
