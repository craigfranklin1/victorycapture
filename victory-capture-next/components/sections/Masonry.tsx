import { PHOTOS } from "@/components/types";

export default function Masonry() {
  const cols: typeof PHOTOS[] = [[], [], []] as any;
  PHOTOS.forEach((p, i) => cols[i % 3].push(p));
  return (
    <section id="portfolio" className="py-16 sm:py-24">
      <div className="container">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Portfolio</h2>
            <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-300">A quick peek at signature looks — dramatic sports, seniors, families, and tournament action.</p>
          </div>
          <a href="#contact" className="hidden btn md:inline-flex">Request Full Gallery</a>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {cols.map((col, ci) => (
            <div key={ci} className="grid gap-4">
              {col.map((p, i) => (
                <div key={i} className="overflow-hidden rounded-2xl ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl dark:ring-white/10">
                  <img src={p.src} alt={p.alt} className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
