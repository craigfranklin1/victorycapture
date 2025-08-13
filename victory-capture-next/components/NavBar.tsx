"use client";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { NAV_ITEMS } from "@/components/types";

export default function NavBar() {
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const root = document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-white/70 backdrop-blur-md dark:border-white/10 dark:bg-neutral-950/60">
      <div className="container flex h-16 items-center justify-between">
        <a href="#home"><Logo /></a>
        <nav className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-neutral-700 transition hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white">
              {n.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary">Book Now</a>
          <button onClick={()=>setDark(!dark)} className="btn">{dark ? "🌙" : "🌞"}</button>
        </nav>
        <a href="#contact" className="btn md:hidden">Book</a>
      </div>
    </header>
  );
}
