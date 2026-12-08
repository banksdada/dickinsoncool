import { ArrowRight, Check } from "lucide-react";
import SkipGlyph from "./SkipGlyph";

export default function SkipCard({ skip, onSelect }) {
  const featured = skip.tag === "Most popular";
  return (
    <article className={`group flex h-full flex-col rounded-md border bg-card p-6 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] ${featured ? "border-primary" : "border-border"}`}>
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{skip.yards} cubic yard</span>
        <span className={`rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${featured ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/70"}`}>{skip.tag}</span>
      </div>
      <div className="my-6 h-28"><SkipGlyph yards={skip.yards} roro={skip.roro} lockable={skip.lockable} /></div>
      <h3 className="text-[21px] font-bold leading-tight">{skip.name}</h3>
      <p className="mt-2 text-[15px] text-muted-foreground">{skip.use}</p>
      <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
        {skip.points.map((p) => (
          <li key={p} className="flex gap-2.5 text-[14px]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />{p}</li>
        ))}
      </ul>
      <button onClick={() => onSelect(skip.name)} className={`mt-auto flex items-center justify-between rounded-sm px-4 py-3.5 pt-3.5 text-[13px] font-semibold uppercase tracking-wide transition ${featured ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-foreground text-background hover:bg-primary"}`} style={{ marginTop: "1.75rem" }}>
        Get a price for this skip <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </button>
    </article>
  );
}