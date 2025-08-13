"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden hero-gradient">
      <div className="container grid grid-cols-1 items-center gap-10 py-20 md:grid-cols-2 md:py-28">
        <div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-extrabold tracking-tight sm:text-5xl">
            Cinematic Photos that Feel like <span className="bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent dark:from-sky-400 dark:to-indigo-400">Victory</span>
          </motion.h1>
          <p className="mt-5 max-w-xl text-base text-neutral-600 dark:text-neutral-300">
            Victory Capture specializes in dramatic sports portraits, senior sessions, and family storytelling across Arizona and beyond.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn btn-primary">Book a Session</a>
            <a href="#portfolio" className="btn">View Portfolio</a>
          </div>
          <div className="mt-6 flex items-center gap-3 text-sm text-neutral-500 dark:text-neutral-400">
            <span>★★★★★</span><span>100+ happy clients • fast delivery</span>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10">
            <div className="h-full w-full bg-gradient-to-br from-sky-400/30 via-indigo-400/20 to-cyan-300/20" />
            <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2 py-1 text-xs text-neutral-800 backdrop-blur dark:bg-neutral-900/80 dark:text-neutral-200">Arizona • On‑Location</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
