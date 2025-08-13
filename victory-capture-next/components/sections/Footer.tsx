import Logo from "@/components/Logo";
import { NAV_ITEMS } from "@/components/types";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 py-10 text-sm dark:border-white/10">
      <div className="container flex flex-col items-center justify-between gap-4 md:flex-row">
        <Logo />
        <div className="text-neutral-500 dark:text-neutral-400">© {new Date().getFullYear()} Victory Capture. All rights reserved.</div>
        <div className="flex gap-4 text-neutral-600 dark:text-neutral-300">
          {NAV_ITEMS.map((n) => (
            <a key={n.href} href={n.href} className="hover:underline">{n.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
