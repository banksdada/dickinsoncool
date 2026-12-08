import { Image } from "@/components/ui/image";
import Reveal from "./Reveal";
import { ENV_STATS, IMAGES } from "@/lib/site-data";

export default function Environment() {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Image src={IMAGES.materials} alt="Sorted recycled timber, aggregate and metal" className="aspect-[4/5] w-full rounded-md" />
        </Reveal>
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-muted-foreground"><span className="text-primary">05</span><span className="h-px w-8 bg-foreground/25" />Sustainability</p>
            <h2 className="mt-5 text-[34px] font-bold leading-[1.05] sm:text-[46px]">Bolton skip hire that <span className="serif-accent text-primary">helps the environment</span></h2>
          </Reveal>
          <div className="mt-12 divide-y divide-border border-y border-border">
            {ENV_STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08} className="grid gap-3 py-8 sm:grid-cols-[180px_1fr] sm:gap-8">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Up to</span>
                  <p className="font-heading text-[56px] font-extrabold leading-none tracking-tight">{s.value}</p>
                </div>
                <div>
                  <h3 className="text-[19px] font-bold">{s.label}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}