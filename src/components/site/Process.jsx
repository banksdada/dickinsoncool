import { ArrowRight, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { STEPS, PHONE, PHONE_HREF } from "@/lib/site-data";

export default function Process() {
  return (
    <section id="process" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="03" eyebrow="How it works" title="How to hire a skip in Bolton –" accent="our simple 3-step process" />
        <ol className="mt-16 grid gap-5 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <li className="relative h-full overflow-hidden rounded-md border border-border bg-card p-8">
                <span className="absolute -right-2 -top-6 font-heading text-[140px] font-extrabold leading-none text-foreground/[0.04]">{i + 1}</span>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">Step {i + 1}</p>
                <h3 className="mt-4 text-[22px] font-bold leading-tight">{s.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="#quote" className="group inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-7 py-4 text-[13px] font-semibold uppercase tracking-wide text-primary-foreground hover:bg-primary/90">
            Start with step 1 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-2 rounded-sm border border-foreground px-7 py-4 text-[13px] font-semibold uppercase tracking-wide hover:bg-foreground hover:text-background">
            <Phone className="h-4 w-4" /> Commercial quote: {PHONE}
          </a>
        </Reveal>
      </div>
    </section>
  );
}