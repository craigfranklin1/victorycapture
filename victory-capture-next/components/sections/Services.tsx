import { PRICING_BLOCKS } from "@/components/types";

export default function Services() {
  return (
    <section id="services" className="py-16 sm:py-24">
      <div className="container">
        <div className="mb-8">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Services & Packages</h2>
          <p className="mt-2 max-w-2xl text-neutral-600 dark:text-neutral-300">Transparent, flexible options. Ask about teams, tournaments, and custom commercial work.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PRICING_BLOCKS.map((p, idx) => (
            <div key={idx} className={`card relative overflow-hidden ${p["popular"] ? "border-2 border-indigo-500" : ""}`}>
              {p["popular"] && (
                <div className="absolute right-3 top-3 rounded-full bg-indigo-600 px-2 py-1 text-xs font-bold uppercase tracking-wide text-white">Most Popular</div>
              )}
              <div className="mb-2">
                <div className="text-xl font-semibold">{p.title}</div>
                <div className="text-sm text-neutral-500 dark:text-neutral-400">{p.tagline}</div>
              </div>
              <div className="mb-4 text-3xl font-extrabold">{p.price}<span className="text-base font-medium text-neutral-500">/session</span></div>
              <ul className="mb-6 space-y-2 text-sm text-neutral-700 dark:text-neutral-300">
                {p.features.map((f, i) => (
                  <li key={i} className="flex gap-2"><span>•</span><span>{f}</span></li>
                ))}
              </ul>
              <a className="btn btn-primary w-full text-center" href={`#contact`} >{p.cta}</a>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center text-sm text-neutral-500 dark:text-neutral-400">
          Need all‑day tournament coverage or team banners? <a href="#contact" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Request a custom quote</a>.
        </div>
      </div>
    </section>
  );
}
