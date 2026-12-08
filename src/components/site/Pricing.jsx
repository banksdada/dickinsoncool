import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

const FACTORS = [
  { k: "Skip size", v: "Smaller 2- or 4-yard skips, made for small household jobs, cost less than 8-, 14-, or 20-yard skips used for building or commercial waste." },
  { k: "Hire duration", v: "Prices increase with longer hire periods." },
  { k: "Waste type", v: "Heavier or restricted materials can affect pricing." },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-y border-border bg-secondary/60 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading index="06" eyebrow="Pricing & permits" title="Skip hire pricing and" accent="permits in Bolton"
          intro="Skip hire prices and permit requirements in Bolton vary depending on the size of the skip, where it’s placed, and how long it’s needed. Understanding these details helps you plan your project costs accurately and stay compliant with local regulations." />
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-md border border-border bg-card p-8 sm:p-10">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-[24px] font-bold">How much does skip hire cost in Bolton?</h3>
            </div>
            <p className="mt-3 text-[15px] text-muted-foreground">The cost of skip hire in Bolton typically depends on three main factors:</p>
            <dl className="mt-6 divide-y divide-border border-y border-border">
              {FACTORS.map((f) => (
                <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-6">
                  <dt className="font-mono text-[12px] uppercase tracking-wider text-primary">{f.k}</dt>
                  <dd className="text-[15px] leading-relaxed">{f.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[15px] leading-relaxed text-muted-foreground">All our skip hire prices include delivery, collection, and responsible waste disposal. For the most accurate rate, it’s best to request a quote based on the size and duration you need.</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col rounded-md bg-ink p-8 text-white sm:p-10">
            <h3 className="text-[24px] font-bold">Do I need a permit for my skip?</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">A skip permit is required if the skip will be placed on a public road or highway, like a pavement. These permits are issued by your local council and are usually valid for one to two weeks, with the option to extend if necessary.</p>
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">No permit is needed when the skip is placed on private land, such as a driveway or construction site. Permit costs vary slightly depending on your council’s current rates, but will be included in your skip hire quote if needed.</p>
            <div className="mt-auto pt-10">
              <a href="#quote" className="group inline-flex w-full items-center justify-between rounded-sm bg-accent px-6 py-4 text-[13px] font-semibold uppercase tracking-wide text-ink hover:bg-accent/90">
                Get your free quote now <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}