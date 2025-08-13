"use client";
import { useEffect, useState } from "react";

export default function BookingForm({ preset, compact }: { preset?: string; compact?: boolean }) {
  const [status, setStatus] = useState<string | null>(null);

  // Read ?service= from URL to prefill
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get("service");
    if (svc) {
      const select = (document.querySelector('select[name="service"]') as HTMLSelectElement | null);
      if (select) select.value = svc;
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("Sending…");
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service: preset ?? "General Inquiry", ...data }),
      });
      const json = await res.json();
      if (json.ok) setStatus("Thanks! We’ll be in touch within 24 hours.");
      else setStatus(json.error || "Something went wrong.");
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      setStatus(err.message || "Network error.");
    }
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-3 ${compact ? "" : "pt-2"}`}>
      <input type="hidden" name="service" defaultValue={preset ?? "General Inquiry"} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input className="rounded-xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-neutral-900" name="name" placeholder="Your name" required />
        <input className="rounded-xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-neutral-900" name="email" type="email" placeholder="Email" required />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input className="rounded-xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-neutral-900" name="phone" placeholder="Phone" />
        <input className="rounded-xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-neutral-900" name="date" type="date" placeholder="Preferred date" />
      </div>
      <input className="rounded-xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-neutral-900" name="location" placeholder="Location (city/venue)" />
      <textarea className="rounded-xl border border-black/10 bg-white px-3 py-2 dark:border-white/10 dark:bg-neutral-900" name="message" placeholder={`Tell us about your ${(preset ?? "session").toLowerCase()}…`} />
      <button type="submit" className="btn btn-primary">Submit</button>
      {status && <div className="text-sm text-neutral-600 dark:text-neutral-300">{status}</div>}
    </form>
  );
}
