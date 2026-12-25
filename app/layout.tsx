import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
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
  title: "ESTE Attire",
  description: "Premium tees and graphic sweatshirts. Layer smart. Look effortlessly aesthetic.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-zinc-950">
        <div className="bg-zinc-950 px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.25em] text-white">
          New winter drop live
        </div>

        <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <Link href="/" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-zinc-950 text-sm font-black tracking-tighter text-white">
                EE
              </span>
              <span className="text-lg font-black uppercase tracking-[0.3em]">
                Este
              </span>
            </Link>

            <nav className="hidden items-center gap-8 text-sm font-medium uppercase tracking-widest md:flex">
              <Link href="/" className="hover:text-zinc-500">
                Home
              </Link>
              <Link href="/shop" className="hover:text-zinc-500">
                Shop
              </Link>
              <Link href="#" className="hover:text-zinc-500">
                Collections
              </Link>
              <Link href="#" className="hover:text-zinc-500">
                About
              </Link>
            </nav>

            <Link
              href="#"
              className="border border-zinc-950 px-4 py-2 text-sm font-semibold uppercase tracking-widest hover:bg-zinc-950 hover:text-white"
            >
              Cart (0)
            </Link>
          </div>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="bg-zinc-950 px-4 py-10 text-white">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-4 text-center">
            <p className="text-xl font-black uppercase tracking-[0.3em]">Este Attire</p>
            <p className="text-sm text-zinc-400">
              Layer smart. Look effortlessly aesthetic.
            </p>
            <a
              href="https://www.facebook.com/ESTE.attire"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium uppercase tracking-widest underline underline-offset-4 hover:text-zinc-300"
            >
              Facebook
            </a>
            <p className="text-xs text-zinc-500">© 2026 ESTE Attire. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}