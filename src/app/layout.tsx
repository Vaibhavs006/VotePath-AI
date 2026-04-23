import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { PrimaryNav } from "@/components/layout/PrimaryNav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VotePath AI",
  description:
    "A role-based election journey assistant with personalized timelines, walkthroughs, scenarios, and myth-vs-fact cards.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 rounded-md bg-background px-3 py-2 text-sm font-medium ring-1 ring-black/10"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-black/[0.06] bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex w-full max-w-3xl items-center justify-between gap-3 px-4 py-3">
            <Link
              href="/"
              className="text-sm font-semibold tracking-tight text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground/20 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:text-base"
            >
              VotePath AI
            </Link>
            <PrimaryNav />
          </div>
        </header>
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-black/10">
          <div className="mx-auto w-full max-w-3xl px-4 py-8 text-sm leading-6 text-foreground/70">
            Neutral, educational content. Not official election guidance.
          </div>
        </footer>
      </body>
    </html>
  );
}
