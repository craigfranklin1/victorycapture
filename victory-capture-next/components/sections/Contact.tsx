import BookingForm from "@/components/forms/BookingForm";

export default function Contact() {
  return (
    <section id="contact" className="py-16 sm:py-24">
      <div className="container grid grid-cols-1 gap-8 md:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Let’s Create Something Epic</h2>
          <p className="mt-2 max-w-prose text-neutral-600 dark:text-neutral-300">Reach out for availability, tournament coverage, or custom projects. We reply fast.</p>
          <div className="mt-6 grid gap-3 text-sm">
            <a href="mailto:hello@victorycapture.com" className="inline-flex items-center gap-2">hello@victorycapture.com</a>
            <a href="tel:+15555555555" className="inline-flex items-center gap-2">(555) 555‑5555</a>
            <div className="inline-flex items-center gap-2">@scrollingtovictory</div>
          </div>
        </div>
        <div className="card">
          <div className="text-lg font-semibold mb-2">Quick Inquiry</div>
          <BookingForm />
        </div>
      </div>
    </section>
  );
}
