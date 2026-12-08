export default function Logo({ light = false }) {
  return (
    <a href="#top" className="group flex items-center gap-3" aria-label="J Dickinson & Sons home">
      <span className="grid h-10 w-10 place-items-center rounded-sm bg-primary font-heading text-[15px] font-extrabold tracking-tight text-primary-foreground">
        JD
      </span>
      <span className="leading-none">
        <span className={`block whitespace-nowrap font-heading text-[15px] font-extrabold sm:text-[17px] uppercase tracking-[-0.01em] ${light ? "text-white" : "text-foreground"}`}>
          J Dickinson <span className="serif-accent normal-case text-primary">&amp;</span> Sons
        </span>
        <span className={`mt-1 hidden whitespace-nowrap font-mono sm:block text-[9.5px] uppercase tracking-[0.2em] ${light ? "text-white/60" : "text-muted-foreground"}`}>
          Est. 1939 · Recycling your future
        </span>
      </span>
    </a>
  );
}