import { PHOTOS } from "@/components/types";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <div className="container grid items-center gap-10 md:grid-cols-2">
        <div className="order-2 md:order-1">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">About Victory Capture</h2>
          <p className="mt-3 text-neutral-600 dark:text-neutral-300">
            I’m Craig — photographer, coach, and dad. I create high‑energy sports portraits and honest family stories. Expect relaxed direction, pro lighting, and quick delivery so you can share the win fast.
          </p>
          <ul className="mt-4 grid gap-2 text-sm text-neutral-700 dark:text-neutral-300">
            <li>• Insured • On‑location or studio</li>
            <li>• Fast turnarounds • Online galleries • Pro lab prints</li>
            <li>• Tournament & team packages available</li>
          </ul>
        </div>
        <div className="order-1 md:order-2">
          <div className="grid grid-cols-2 gap-4">
            {PHOTOS.slice(3, 7).map((p, i) => (
              <div key={i} className="overflow-hidden rounded-2xl ring-1 ring-black/5 dark:ring-white/10">
                <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
