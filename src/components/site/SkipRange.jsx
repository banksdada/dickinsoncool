import SectionHeading from "./SectionHeading";
import SkipCard from "./SkipCard";
import Reveal from "./Reveal";
import { SKIPS, PHONE, PHONE_HREF } from "@/lib/site-data";

export default function SkipRange({ onSelect }) {
  return (
    <section id="skips" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="01" eyebrow="Skip sizes" title="Our most popular skips" accent="in Bolton"
          intro="Our range of skip sizes covers everything from small home clear-outs to large-scale construction waste.">
          <p className="mt-4">Choose the right size below for fast, affordable skip hire in Bolton and Greater Manchester – with straightforward pricing and quick delivery across the region.</p>
        </SectionHeading>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SKIPS.map((s, i) => (
            <Reveal key={s.id} delay={(i % 4) * 0.06}><SkipCard skip={s} onSelect={onSelect} /></Reveal>
          ))}
          <Reveal delay={0.18}>
            <div className="flex h-full flex-col justify-between rounded-md bg-ink p-6 text-white">
              <div>
                <p className="eyebrow text-accent">Not sure which size?</p>
                <p className="mt-4 text-[24px] font-bold leading-tight">Our local team will help you choose <span className="serif-accent text-accent">the right skip.</span></p>
              </div>
              <a href={PHONE_HREF} className="mt-8 block border-t border-white/15 pt-5">
                <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">Call for honest advice</span>
                <span className="mt-1 block font-heading text-2xl font-bold">{PHONE}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}