import { Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { REVIEWS } from "@/lib/site-data";

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="07" eyebrow="Reviews" title="Why Bolton customers" accent="choose us">
          <div className="flex items-center gap-4">
            <span className="font-heading text-5xl font-extrabold text-foreground">4.6</span>
            <div>
              <span className="flex text-accent">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider">Highly rated by our clients on Google</span>
            </div>
          </div>
        </SectionHeading>
        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <Reveal key={r.name} delay={(i % 2) * 0.08}>
              <figure className="flex h-full flex-col rounded-md border border-border bg-card p-8">
                <span className="flex text-accent">{[0, 1, 2, 3, 4].map((s) => <Star key={s} className="h-3.5 w-3.5 fill-current" />)}</span>
                <blockquote className="mt-5 flex-1 text-[18px] leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">{r.name[0]}</span>
                  <span className="font-semibold">{r.name}</span>
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Google review</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}