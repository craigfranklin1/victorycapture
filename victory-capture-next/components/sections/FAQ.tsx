import { FAQS } from "@/components/types";

export default function FAQ() {
  return (
    <section id="faq" className="py-16 sm:py-24">
      <div className="container">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">FAQ</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {FAQS.map((f, i) => (
            <div key={i} className="card">
              <div className="text-base font-semibold">{f.q}</div>
              <div className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
