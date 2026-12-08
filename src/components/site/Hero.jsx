import { motion } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Image } from "@/components/ui/image";
import QuoteWidget from "./QuoteWidget";
import { HERO_USPS, IMAGES } from "@/lib/site-data";

export default function Hero({ onQuote }) {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink text-white">
      <Image src={IMAGES.hero} alt="J Dickinson skip lorry delivering a skip on a Bolton street" className="absolute inset-0 -z-10 h-full w-full opacity-70" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container-x grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:py-28">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <p className="eyebrow flex items-center gap-3 text-white/70">
            <span className="h-px w-8 bg-accent" />Recycling and waste removal throughout Bolton and the Northwest
          </p>
          <h1 className="mt-7 text-[44px] font-extrabold leading-[0.98] sm:text-6xl lg:text-[76px]">
            Skip Hire Bolton
            <span className="serif-accent mt-2 block text-[40px] leading-[1.02] text-accent sm:text-[56px] lg:text-[72px]">Fast, affordable local skip hire</span>
          </h1>
          <p className="mt-7 max-w-xl text-[18px] leading-relaxed text-white/75">
            Reliable, affordable skip hire in Bolton and Greater Manchester – with fast delivery, fair prices, and expert advice from a local team you can trust.
          </p>
          <ul className="mt-9 grid max-w-xl grid-cols-2 gap-x-6 gap-y-3">
            {HERO_USPS.map((u) => (
              <li key={u} className="flex items-center gap-2.5 text-[15px] font-medium">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-ink"><Check className="h-3 w-3" strokeWidth={3} /></span>{u}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-4 border-t border-white/15 pt-6">
            <span className="font-heading text-3xl font-bold">4.6</span>
            <div>
              <span className="flex text-accent">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/60">Highly rated by our clients on Google</span>
            </div>
          </div>
        </motion.div>
        <motion.div id="hero-quote" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
          <QuoteWidget onQuote={onQuote} />
        </motion.div>
      </div>
    </section>
  );
}