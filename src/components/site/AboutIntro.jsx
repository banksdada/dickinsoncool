import { Image } from "@/components/ui/image";
import Reveal from "./Reveal";
import { IMAGES } from "@/lib/site-data";

const STATS = [
  { value: "100+", label: "Employees at our 17-acre state of the art recycling centre" },
  { value: "86", label: "Years of experience in waste management" },
];

export default function AboutIntro() {
  return (
    <section id="about" className="bg-ink pb-24 text-white">
      <div className="container-x">
        <div className="grid gap-12 border-t border-white/10 pt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-white/60">Who are we?</p>
            <p className="mt-6 text-[22px] leading-snug sm:text-[26px]">
              J Dickinson &amp; Sons has been proudly serving Bolton and the surrounding areas since 1939.{" "}
              <span className="serif-accent text-accent">Founded by John Dickinson, we started out offering haulage services by horse and cart.</span>
            </p>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
            {STATS.map((s, i) => (
              <Reveal key={s.value} delay={i * 0.1} className="border-l border-white/15 pl-6">
                <p className="font-heading text-[72px] font-extrabold leading-none tracking-tight sm:text-[88px]">{s.value}</p>
                <p className="mt-4 max-w-[240px] text-[15px] leading-relaxed text-white/65">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-24">
          <h2 className="max-w-3xl text-[34px] font-bold leading-[1.05] sm:text-[46px]">
            The people, processes &amp; promise <span className="serif-accent text-accent">behind J Dickinson &amp; Sons</span>
          </h2>
          <div className="group relative mt-10 overflow-hidden rounded-md">
            <Image src={IMAGES.team} alt="The J Dickinson team beside their fleet of skip lorries" className="aspect-[16/9] w-full transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03] sm:aspect-[21/9]" />
            <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 bg-gradient-to-t from-ink/90 to-transparent p-6 sm:p-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">Family-run · Fourth generation · Own managed fleet</p>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">Blackrod, Bolton · BL6 5BN</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}