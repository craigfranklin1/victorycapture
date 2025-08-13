export default function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/25 dark:shadow-indigo-800/30">
        VC
      </div>
      <div className="leading-tight">
        <div className="text-lg">Victory</div>
        <div className="-mt-1 text-xs uppercase tracking-[0.25em] opacity-80">Capture</div>
      </div>
    </div>
  );
}
