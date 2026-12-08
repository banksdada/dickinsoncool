// Minimal line drawing of a skip, scaled by yardage so sizes compare at a glance.
export default function SkipGlyph({ yards, roro, lockable }) {
  const scale = Math.min(1, 0.42 + Math.sqrt(yards) * 0.09);
  const w = 200 * scale;
  const h = (roro ? 70 : 82) * scale;
  const x = (220 - w) / 2;
  const y = 110 - h;
  const slant = roro ? 4 : 22 * scale;
  return (
    <svg viewBox="0 0 220 120" className="h-full w-full" aria-hidden="true">
      <line x1="10" y1="111" x2="210" y2="111" className="stroke-foreground/15" strokeWidth="1" />
      <path
        d={`M${x} ${y} L${x + w} ${y} L${x + w - slant} ${y + h} L${x + slant} ${y + h} Z`}
        className={`${lockable ? "fill-foreground/85" : "fill-accent"} stroke-foreground transition-all duration-500 group-hover:fill-primary`}
        strokeWidth="1.5"
      />
      <line x1={x + 4} y1={y + 8} x2={x + w - 4} y2={y + 8} className="stroke-foreground/40" strokeWidth="1" />
      {lockable && <rect x={x + 6} y={y - 6} width={w - 12} height="6" className="fill-foreground" />}
      {roro && <circle cx={x + w - 14} cy={y + h + 2} r="5" className="fill-background stroke-foreground" strokeWidth="1.5" />}
    </svg>
  );
}