export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 sm:py-24">
      <div className="container">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Kind Words</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1,2,3].map((i) => (
            <div key={i} className="card">
              <div className="pt-2 text-sm text-neutral-700 dark:text-neutral-300">
                “Craig captured my son like a pro athlete. The lighting and intensity were insane — we ordered a huge metal print!”
                <div className="mt-4 font-semibold">— Jamie R.</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
